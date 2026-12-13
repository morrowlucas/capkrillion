(() => {
  'use strict';

  const ROUND_COUNT = 5;
  const ROUND_SECONDS = 30;
  const TIERS = new Map([
    [10, { name: 'Curry', symbol: '⬜' }],
    [15, { name: 'Lindbergh', symbol: '⬛' }],
    [30, { name: 'Mitchell', symbol: '🟦' }],
    [60, { name: 'Earhart', symbol: '🟪' }],
    [85, { name: 'Eaker', symbol: '🟥' }],
    [100, { name: 'Spaatz', symbol: '🟨' }],
  ]);
  const MAX_SCORE = ROUND_COUNT * Math.max(...TIERS.keys());
  const STORAGE_PREFIX = 'rare-air.daily.v1.';
  const oneDay = 24 * 60 * 60 * 1000;
  const byId = (id) => document.getElementById(id);
  const views = ['briefing', 'round', 'results'];
  const questionById = new Map(QUESTIONS.map((question) => [question.id, question]));
  const categories = [...new Set(QUESTIONS.map((question) => question.category))];
  const dailyCache = new Map();
  const clock = byId('round-clock');
  const timer = byId('round-timer');
  const answer = byId('answer');
  const form = byId('answer-form');
  const dateFormat = new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });

  let selectedMode = 'daily';
  let activeView = 'briefing';
  let flight;
  let previousPractice = '';
  let timerHandle;
  let deadline;

  function localDay() {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }

  function dayKey(day) {
    return day.toISOString().slice(0, 10);
  }

  function displayDate(key) {
    return dateFormat.format(new Date(`${key}T00:00:00Z`));
  }

  function shuffle(items, random = Math.random) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function seededRandom(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 2 ** 32;
    };
  }

  function dailyQuestions(day) {
    const dayNumber = Math.floor(day.getTime() / oneDay);
    const first = dayNumber % categories.length;
    const scheduled = [...categories.slice(first), ...categories.slice(0, first)].slice(0, ROUND_COUNT);
    const daily = scheduled.map((category) => {
      const index = categories.indexOf(category);
      const pool = QUESTIONS.filter((question) => question.category === category);
      // Rotate through a fixed deck per category so the primary picks vary each day.
      const deck = shuffle(pool, seededRandom(9643 + index * 119));
      return deck[(dayNumber + index) % deck.length];
    });
    return shuffle(daily, seededRandom(dayNumber));
  }

  function practiceQuestions(today) {
    const daily = new Set(dailyQuestions(today));
    const pool = QUESTIONS.filter((question) => !daily.has(question));
    const deck = shuffle(pool);
    let questions = deck.slice(0, ROUND_COUNT);
    if (questions.map((question) => question.id).join(',') === previousPractice) {
      questions = deck.slice(1, ROUND_COUNT + 1);
    }
    previousPractice = questions.map((question) => question.id).join(',');
    return questions;
  }

  function normalize(value) {
    return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
      .replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]/gu, '');
  }

  function answerIndex(question, value) {
    const key = normalize(value);
    if (!key) return -1;
    return question.answers.findIndex(([name, , aliases]) =>
      [name, ...aliases].some((alias) => normalize(alias) === key));
  }

  function readDaily(key) {
    if (dailyCache.has(key)) return dailyCache.get(key);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PREFIX + key));
      if (saved?.date !== key || typeof saved.timed !== 'boolean' ||
          !Array.isArray(saved.entries) || saved.entries.length !== ROUND_COUNT ||
          saved.entries.some(({ id, kind, text, points }) => !questionById.has(id) ||
            !['correct', 'unknown', 'skipped', 'timeout'].includes(kind) ||
            typeof text !== 'string' || !Number.isInteger(points) || points < 0 || points > 100)) {
        return null;
      }
      return { ...saved, mode: 'daily', questions: saved.entries.map(({ id }) => questionById.get(id)) };
    } catch {
      return null;
    }
  }

  function saveDaily(completed) {
    if (readDaily(completed.date)) return;
    dailyCache.set(completed.date, completed);
    try {
      const { date, timed, tiered, entries } = completed;
      localStorage.setItem(STORAGE_PREFIX + date, JSON.stringify({ date, timed, tiered, entries }));
    } catch {
      // Keep the result available for this page session when storage is restricted.
    }
  }

  function score(entries) {
    return entries.reduce((total, entry) => total + entry.points, 0);
  }

  function changeView(view) {
    activeView = view;
    for (const id of views) byId(id).hidden = id !== view;
    byId('quit-game').hidden = view !== 'round';
  }

  function updateLog(entries = [], current = -1, questions = []) {
    byId('log-mode').textContent = selectedMode === 'daily' ? 'Daily flight' : 'Practice flight';
    byId('log-score').textContent = score(entries);
    const rows = Array.from({ length: ROUND_COUNT }, (_, index) => {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const points = document.createElement('strong');
      const entry = entries[index];
      row.className = 'log-slot';
      row.classList.toggle('is-current', index === current && !entry);
      row.classList.toggle('is-complete', Boolean(entry));
      if (index === current && !entry) row.setAttribute('aria-current', 'step');
      label.textContent = questions[index]?.category || `Round ${String(index + 1).padStart(2, '0')}`;
      points.textContent = entry ? `+${entry.points}` : '—';
      row.append(label, points);
      return row;
    });
    byId('log-list').replaceChildren(...rows);
  }

  function updateBriefing() {
    const key = dayKey(localDay());
    const isDaily = selectedMode === 'daily';
    const saved = isDaily ? readDaily(key) : null;
    const status = byId('briefing-status');
    const dateStamp = byId('date-stamp');
    dateStamp.dateTime = key;
    dateStamp.textContent = displayDate(key);
    byId('briefing-date').textContent = isDaily ? `Daily flight · ${displayDate(key)}` : 'Practice flight';
    byId('daily-mode').setAttribute('aria-pressed', String(isDaily));
    byId('practice-mode').setAttribute('aria-pressed', String(!isDaily));
    byId('start-game-label').textContent = saved ? 'View daily results' : isDaily ? 'Start daily flight' : 'Start practice';
    byId('untimed').disabled = Boolean(saved);
    status.textContent = saved ? `Daily flight complete · ${score(saved.entries)} / ${MAX_SCORE} points` : '';
    status.hidden = !saved;
    updateLog(saved?.entries, -1, saved?.questions);
  }

  function setMode(mode) {
    selectedMode = mode;
    updateBriefing();
  }

  function openBriefing() {
    stopTimer();
    flight = undefined;
    changeView('briefing');
    updateBriefing();
    byId('briefing-title').focus();
  }

  function startFlight() {
    const day = localDay();
    const date = dayKey(day);
    const saved = selectedMode === 'daily' ? readDaily(date) : null;
    if (saved) {
      flight = saved;
      showResults();
      return;
    }
    flight = {
      mode: selectedMode,
      date,
      timed: !byId('untimed').checked,
      tiered: true,
      questions: selectedMode === 'daily' ? dailyQuestions(day) : practiceQuestions(day),
      entries: [],
    };
    showRound();
  }

  function stopTimer() {
    clearInterval(timerHandle);
    timerHandle = undefined;
    deadline = undefined;
  }

  function writeTime(seconds) {
    timer.value = seconds;
    clock.textContent = `0:${String(seconds).padStart(2, '0')}`;
    clock.closest('.clock-readout')?.classList.toggle('is-low', seconds <= 10);
  }

  function tickTimer() {
    if (deadline === undefined) return;
    const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (timer.value !== seconds) writeTime(seconds);
    if (seconds === 0) lockAnswer('timeout');
  }

  function showRound() {
    const position = flight.entries.length;
    const question = flight.questions[position];
    changeView('round');
    byId('round-position').textContent = `Round ${String(position + 1).padStart(2, '0')} / ${String(ROUND_COUNT).padStart(2, '0')}`;
    byId('round-category').textContent = question.category;
    byId('round-prompt').textContent = question.prompt;
    byId('round-scope').textContent = question.scope;
    byId('round-scope').hidden = !question.scope;
    form.reset();
    answer.setCustomValidity('');
    form.hidden = false;
    byId('feedback').hidden = true;
    timer.hidden = !flight.timed;
    writeTime(ROUND_SECONDS);
    if (flight.timed) {
      deadline = Date.now() + ROUND_SECONDS * 1000;
      timerHandle = setInterval(tickTimer, 100);
    } else {
      clock.textContent = 'Untimed';
    }
    updateLog(flight.entries, position, flight.questions);
    const focusTarget = matchMedia('(pointer: coarse)').matches ? byId('round-prompt') : answer;
    focusTarget.focus();
  }

  function lockAnswer(kind, input = '') {
    if (activeView !== 'round' || form.hidden) return;
    if (kind !== 'timeout' && deadline !== undefined && Date.now() >= deadline) {
      lockAnswer('timeout');
      return;
    }
    stopTimer();
    if (kind === 'timeout') writeTime(0);
    form.hidden = true;
    const question = flight.questions[flight.entries.length];
    const match = kind === 'submit' ? question.answers[answerIndex(question, input)] : undefined;
    const entry = {
      id: question.id,
      kind: kind === 'submit' ? (match ? 'correct' : 'unknown') : kind,
      text: match?.[0] || input,
      points: match?.[1] || 0,
    };
    flight.entries.push(entry);
    renderFeedback(question, entry);
    if (flight.mode === 'daily' && flight.entries.length === ROUND_COUNT) saveDaily(flight);
  }

  function renderFeedback(question, entry) {
    const feedback = byId('feedback');
    const title = byId('feedback-title');
    const detail = byId('feedback-detail');
    const example = byId('feedback-example');
    const source = byId('feedback-source');
    feedback.dataset.outcome = entry.kind;
    if (entry.kind === 'correct') {
      title.textContent = `${TIERS.get(entry.points).name} · +${entry.points} points`;
      detail.textContent = entry.text;
    } else {
      const titles = { unknown: 'Outside the answer key', skipped: 'Round skipped', timeout: 'Time’s up' };
      title.textContent = titles[entry.kind];
      detail.textContent = entry.text ? `You entered “${entry.text}”.` : '0 points';
    }
    const best = [...question.answers].filter(([label]) => label !== entry.text || entry.kind !== 'correct')
      .sort((a, b) => b[1] - a[1])[0];
    const exampleLabel = entry.kind === 'correct' ? 'Another answer' : 'Example answer';
    example.textContent = best ? `${exampleLabel} · ${best[0]} · ${TIERS.get(best[1]).name} (+${best[1]})` : '';
    example.hidden = !best;
    source.href = question.source.url;
    source.textContent = question.source.label;
    source.hidden = false;
    const lastRound = flight.entries.length === ROUND_COUNT;
    byId('next-round-label').textContent = lastRound ? 'View results' : 'Next round';
    feedback.hidden = false;
    updateLog(flight.entries, -1, flight.questions);
    title.focus();
  }

  function showResults() {
    changeView('results');
    const summary = byId('result-summary');
    const shareStatus = byId('share-status');
    const correct = flight.entries.filter((entry) => entry.kind === 'correct').length;
    const total = score(flight.entries);
    const modeName = flight.mode === 'daily' ? `Daily flight · ${displayDate(flight.date)}` : 'Practice flight';
    byId('result-kicker').textContent = `${modeName} · ${flight.timed ? 'Timed' : 'Untimed'}`;
    byId('result-title').textContent = 'Flight debrief';
    byId('result-score').textContent = total;
    summary.textContent = `${correct} of ${ROUND_COUNT} answers scored.`;
    shareStatus.hidden = true;
    shareStatus.textContent = '';
    const rows = flight.entries.map((entry) => {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const source = document.createElement('a');
      const answerText = document.createElement('small');
      const points = document.createElement('strong');
      const question = questionById.get(entry.id);
      row.className = 'result-item';
      source.textContent = question.category;
      source.href = question.source.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.title = question.source.label;
      const descriptions = { unknown: 'Outside the answer key', skipped: 'Skipped', timeout: 'Time’s up' };
      const tier = flight.tiered ? TIERS.get(entry.points)?.name : '';
      answerText.textContent = entry.kind === 'correct' ? [entry.text, tier].filter(Boolean).join(' · ') :
        (entry.text ? `${entry.text} · ${descriptions[entry.kind]}` : descriptions[entry.kind]);
      points.textContent = `+${entry.points}`;
      label.append(source, answerText);
      row.append(label, points);
      return row;
    });
    byId('result-list').replaceChildren(...rows);
    updateLog(flight.entries, -1, flight.questions);
    byId('result-title').focus();
  }

  function resultShareText() {
    const title = flight.mode === 'daily' ? `Daily flight · ${displayDate(flight.date)}` : 'Practice flight';
    const track = flight.entries.map(({ points }) =>
      (flight.tiered ? TIERS.get(points)?.symbol : undefined) || (points ? '🟦' : '◻️')).join('');
    return `Rare Air · ${title}\n${track} ${score(flight.entries)}/${MAX_SCORE} (${flight.timed ? 'timed' : 'untimed'})`;
  }

  function copyUsingSelection(text) {
    const draft = document.createElement('textarea');
    const previousFocus = document.activeElement;
    draft.value = text;
    draft.readOnly = true;
    draft.style.position = 'fixed';
    draft.style.insetInlineStart = '-9999px';
    document.body.append(draft);
    draft.select();
    draft.setSelectionRange(0, draft.value.length);
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      draft.remove();
      previousFocus?.focus();
    }
  }

  async function shareResult() {
    const sharedFlight = flight;
    const text = resultShareText();
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      if (flight === sharedFlight) copied = copyUsingSelection(text);
    }
    if (activeView !== 'results' || flight !== sharedFlight) return;
    const status = byId('share-status');
    status.hidden = false;
    status.textContent = copied ? 'Score copied.' : `Select and copy your score.\n${text}`;
    status.style.whiteSpace = 'pre-line';
  }

  byId('daily-mode').addEventListener('click', () => setMode('daily'));
  byId('practice-mode').addEventListener('click', () => setMode('practice'));
  byId('start-game').addEventListener('click', startFlight);
  byId('back-to-briefing').addEventListener('click', openBriefing);
  byId('quit-game').addEventListener('click', () => {
    if (flight?.entries.length === ROUND_COUNT) {
      showResults();
    } else if (window.confirm('End this flight and return to the briefing? Your current score will be cleared.')) {
      openBriefing();
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = answer.value.trim();
    if (!input) {
      answer.setCustomValidity('Enter an answer or skip this round.');
      answer.reportValidity();
      return;
    }
    lockAnswer('submit', input);
  });
  answer.addEventListener('input', () => answer.setCustomValidity(''));
  byId('skip-answer').addEventListener('click', () => lockAnswer('skipped'));
  byId('next-round').addEventListener('click', () => {
    if (byId('feedback').hidden) return;
    if (flight.entries.length === ROUND_COUNT) showResults();
    else showRound();
  });
  byId('share-result').addEventListener('click', shareResult);
  window.addEventListener('focus', () => { if (activeView === 'briefing') updateBriefing(); });
  window.addEventListener('storage', (event) => {
    if (activeView === 'briefing' && event.key?.startsWith(STORAGE_PREFIX)) updateBriefing();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && activeView === 'briefing') updateBriefing();
    if (!document.hidden && activeView === 'round') tickTimer();
  });

  const legend = Array.from(TIERS, ([points, { name }]) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    const value = document.createElement('strong');
    label.textContent = name;
    value.textContent = `${points} pts`;
    row.append(label, value);
    return row;
  });
  byId('rarity-list').replaceChildren(...legend);

  changeView('briefing');
  updateBriefing();
})();
