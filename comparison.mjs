import { createHash } from 'node:crypto';
import questions from './questions.js';
import rules from './flight-rules.js';

const revision = rules.bankRevision(questions);
const dayLength = 86400000;
const latestDateOffset = dayLength;
const saveAttempts = 6;
const maximumBodyLength = 48_000;

function resultFor(entries, score) {
  const sorted = [...entries].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  const otherFlights = sorted.length - 1;
  const beaten = sorted.filter((value) => value < score).length;
  return {
    score,
    count: sorted.length,
    median,
    percentile: otherFlights ? Math.round(beaten * 100 / otherFlights) : null,
  };
}

export function createComparisonHandler(store, now = Date.now) {
  return async (request) => {
    const origin = request.headers.get('Origin');
    const allowed = origin === 'https://morrowlucas.github.io' ||
      origin === new URL(request.url).origin;
    const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' };
    if (origin && allowed) headers['Access-Control-Allow-Origin'] = origin;
    const respond = (data, status = 200) => Response.json(data, { status, headers });

    if (origin && !allowed) return respond({ error: 'Origin is unavailable.' }, 403);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type',
      } });
    }
    if (request.method !== 'POST') return respond({ error: 'Use POST.' }, 405);

    let submission;
    try {
      if (Number(request.headers.get('Content-Length')) > maximumBodyLength) {
        return respond({ error: 'Submission is too large.' }, 413);
      }
      const raw = await request.text();
      if (raw.length > maximumBodyLength) return respond({ error: 'Submission is too large.' }, 413);
      submission = JSON.parse(raw);
    } catch {
      return respond({ error: 'Submit a completed Daily Flight.' }, 400);
    }
    const { date, timed, browserId, questionRevision, answers } = submission ?? {};
    const parsedDate = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
      ? Date.parse(date + 'T00:00:00Z') : NaN;
    const utcToday = Math.floor(now() / dayLength) * dayLength;
    if (!Number.isFinite(parsedDate) || new Date(parsedDate).toISOString().slice(0, 10) !== date ||
        Math.abs(parsedDate - utcToday) > latestDateOffset || typeof timed !== 'boolean' ||
        typeof browserId !== 'string' || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(browserId) ||
        !Array.isArray(answers) || answers.length !== questions.length) {
      return respond({ error: 'This Daily Flight is ineligible for standings.' }, 400);
    }
    if (questionRevision !== revision) return respond({ error: 'Update to the latest game before comparing scores.' }, 409);

    const ordered = rules.dailyQuestions(questions, date);
    let points = 0;
    for (const [index, answer] of answers.entries()) {
      const question = ordered[index];
      if (answer?.id !== question.id) return respond({ error: 'The question set has changed.' }, 409);
      if (answer.text === null) continue;
      const accepted = question.answers.find(([label]) => label === answer.text);
      if (!accepted) return respond({ error: 'An answer did not match the answer bank.' }, 400);
      points += accepted[1];
    }

    const key = `daily-v1/${revision}/${date}`;
    const entryId = createHash('sha256').update(`${date}/${browserId.toLowerCase()}`).digest('hex');
    try {
      for (let attempt = 0; attempt < saveAttempts; attempt += 1) {
        const current = await store.getWithMetadata(key, { type: 'json', consistency: 'strong' });
        const records = current?.data ?? {};
        const existing = records[entryId];
        if (existing) {
          const cohort = Object.values(records).filter((record) => record.timed === existing.timed);
          return respond({ ...resultFor(cohort.map((record) => record.score), existing.score), timed: existing.timed });
        }
        records[entryId] = { timed, score: points };
        const condition = current ? { onlyIfMatch: current.etag } : { onlyIfNew: true };
        const written = await store.setJSON(key, records, condition);
        if (written.modified) {
          const cohort = Object.values(records).filter((record) => record.timed === timed);
          return respond({ ...resultFor(cohort.map((record) => record.score), points), timed });
        }
      }
    } catch {
      // The browser keeps its local result and can retry this idempotent submission.
    }
    return respond({ error: 'Standings are temporarily unavailable.' }, 503);
  };
}
