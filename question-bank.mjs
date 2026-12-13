import { randomUUID, timingSafeEqual } from 'node:crypto';
import base from './questions.js';

const catalogKey = 'catalog-v1';
const tiers = new Set([10, 15, 30, 60, 85, 100]);
const keyOf = (text) => text.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
  .replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]/gu, '');

function acceptsToken(request, secret) {
  if (typeof secret !== 'string' || secret.length < 32) return false;
  const actual = Buffer.from(request.headers.get('Authorization') || '');
  const expected = Buffer.from('Bearer ' + secret);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function cleanText(value, limit, optional = false) {
  if (typeof value !== 'string' || value.trim().length > limit || (!optional && !value.trim())) {
    throw new Error('Check the length of the question and answer fields.');
  }
  return value.trim();
}

function validateQuestion(input) {
  const prompt = cleanText(input?.prompt, 180);
  const scope = cleanText(input?.scope ?? '', 240, true);
  if (!Array.isArray(input.answers) || input.answers.length < 1 || input.answers.length > 100) {
    throw new Error('Add between 1 and 100 accepted answers.');
  }
  const used = new Set();
  const answers = input.answers.map(({ answer, points, aliases }) => {
    const name = cleanText(answer, 160);
    if (!tiers.has(points) || !Array.isArray(aliases) || aliases.length > 20) {
      throw new Error('Select a rarity tier and use at most 20 aliases per answer.');
    }
    const alternatives = [...new Set(aliases.map((alias) => cleanText(alias, 160)))];
    const keys = new Set([name, ...alternatives].map(keyOf));
    if (keys.has('') || [...keys].some((key) => used.has(key))) {
      throw new Error('An answer or alias is empty or matches another answer.');
    }
    for (const key of keys) used.add(key);
    return [name, points, alternatives];
  });
  const sourceUrl = cleanText(input.sourceUrl ?? '', 500, true);
  let source = null;
  if (sourceUrl) {
    let url;
    try { url = new URL(sourceUrl); } catch { throw new Error('Enter a valid HTTPS source link.'); }
    if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Enter an HTTPS source link.');
    source = { url: url.href, label: cleanText(input.sourceLabel || 'Question source', 100) };
  }
  return { id: 'owner-' + randomUUID(), prompt, scope, source, answers };
}

export function eligibleDate(date, now = Date.now()) {
  const time = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? Date.parse(date + 'T00:00:00Z') : NaN;
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date &&
    Math.abs(time - Math.floor(now / 86400000) * 86400000) <= 86400000;
}

export async function loadDailyBank(store, date) {
  const snapshotKey = 'daily-v1/' + date;
  const saved = await store.get(snapshotKey, { type: 'json', consistency: 'strong' });
  if (saved) return saved;
  const additions = await store.get(catalogKey, { type: 'json', consistency: 'strong' }) ?? [];
  const questions = [...base, ...additions];
  const written = await store.setJSON(snapshotKey, questions, { onlyIfNew: true });
  if (written.modified) return questions;
  const winningSnapshot = await store.get(snapshotKey, { type: 'json', consistency: 'strong' });
  if (!winningSnapshot) throw new Error('Daily bank could not be loaded.');
  return winningSnapshot;
}

export function createQuestionHandler(store, secret, now = Date.now) {
  return async (request) => {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const sameOrigin = !origin || origin === url.origin;
    const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' };
    if (origin === 'https://morrowlucas.github.io' || origin === url.origin) headers['Access-Control-Allow-Origin'] = origin;
    const respond = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === 'GET' && (sameOrigin || headers['Access-Control-Allow-Origin'])) {
      const date = url.searchParams.get('date');
      if (!eligibleDate(date, now())) return respond({ error: 'The requested day is unavailable.' }, 400);
      try {
        return respond({ questions: await loadDailyBank(store, date) });
      } catch {
        return respond({ error: 'Could not load the daily question set.' }, 503);
      }
    }
    if (!sameOrigin || !acceptsToken(request, secret)) return respond({ error: 'Owner access required.' }, 401);
    if (request.method !== 'POST') return respond({ error: 'Use POST.' }, 405);
    let question;
    try {
      const raw = await request.text();
      if (raw.length > 150_000) return respond({ error: 'Question is too large.' }, 413);
      question = validateQuestion(JSON.parse(raw));
    } catch (error) {
      return respond({ error: error instanceof SyntaxError ? 'Enter a valid question.' : error.message }, 400);
    }
    try {
      for (let attempt = 0; attempt < 6; attempt += 1) {
        const current = await store.getWithMetadata(catalogKey, { type: 'json', consistency: 'strong' });
        const questions = current?.data ?? [];
        if ([...base, ...questions].some((existing) => keyOf(existing.prompt) === keyOf(question.prompt))) {
          return respond({ error: 'A question with this prompt already exists.' }, 409);
        }
        const condition = current ? { onlyIfMatch: current.etag } : { onlyIfNew: true };
        const written = await store.setJSON(catalogKey, [...questions, question], condition);
        if (written.modified) return respond({ prompt: question.prompt, id: question.id }, 201);
      }
    } catch {
      // Failed writes can be retried without making duplicates.
    }
    return respond({ error: 'Could not save the question. Try again.' }, 503);
  };
}
