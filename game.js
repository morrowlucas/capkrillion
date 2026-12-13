(() => {
  'use strict';

  const ROUND_COUNT = 7;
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
  const STORAGE_PREFIX = 'rare-air.daily.v2.';
  const PRACTICE_PREFIX = 'rare-air.practice.v1.';
  const BROWSER_ID_KEY = 'capillion.standings.browser.v1';
  const { shuffle, dailyQuestions, bankRevision } = CAPillionRules;
  const NO_TAKEOFF = 'Flight Did Not Takeoff';
  const oneDay = 24 * 60 * 60 * 1000;
  const byId = (id) => document.getElementById(id);
  const views = ['briefing', 'round', 'results'];
  const questionById = new Map(QUESTIONS.map((question) => [question.id, question]));
  const dailyCache = new Map();
  const practiceCache = new Map();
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
  let starting = false;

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

  function practiceQuestions(bank) {
    const deck = shuffle(bank).slice(0, ROUND_COUNT);
    if (deck.map((question) => question.id).join(',') === previousPractice) {
      deck.push(deck.shift());
    }
    previousPractice = deck.map((question) => question.id).join(',');
    return deck;
  }

  function normalize(value) {
    return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
      .replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]/gu, '');
  }

  function typoDistance(input, expected) {
    const rows = [Array.from({ length: expected.length + 1 }, (_, index) => index)];
    for (let i = 1; i <= input.length; i += 1) {
      const row = [i];
      for (let j = 1; j <= expected.length; j += 1) {
        row[j] = Math.min(rows[i - 1][j] + 1, row[j - 1] + 1,
          rows[i - 1][j - 1] + Number(input[i - 1] !== expected[j - 1]));
        if (i > 1 && j > 1 && input[i - 1] === expected[j - 2] &&
            input[i - 2] === expected[j - 1]) {
          row[j] = Math.min(row[j], rows[i - 2][j - 2] + 1);
        }
      }
      rows.push(row);
    }
    return rows[input.length][expected.length];
  }

  function matchAnswer(question, value) {
    const key = normalize(value);
    if (!key) return;
    const candidates = question.answers.map((answer) => ({
      answer,
      keys: [answer[0], ...answer[2]].map(normalize),
    }));
    const exact = candidates.find(({ keys }) => keys.includes(key));
    if (exact) return { answer: exact.answer, corrected: false };
    if (key.length < 5 || /\d/.test(key)) return;

    const limit = key.length >= 12 ? 2 : 1;
    const matches = candidates.map(({ answer, keys }) => ({
      answer,
      distance: Math.min(...keys.filter((candidate) => candidate.length >= 5 &&
        !/\d/.test(candidate) && Math.abs(candidate.length - key.length) <= limit)
        .map((candidate) => typoDistance(key, candidate))),
    })).filter(({ distance }) => distance <= limit).sort((a, b) => a.distance - b.distance);
    if (matches.length && matches[0].distance !== matches[1]?.distance) {
      return { answer: matches[0].answer, corrected: true };
    }
  }

  function readDaily(key) {
    if (dailyCache.has(key)) return dailyCache.get(key);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PREFIX + key));
      const savedQuestions = Array.isArray(saved?.questions) ? saved.questions : [];
      if (saved?.date !== key || typeof saved.timed !== 'boolean' ||
          !Array.isArray(saved.entries) || saved.entries.length !== ROUND_COUNT ||
          saved.entries.some(({ id, kind, text, points }) => (!questionById.has(id) && !savedQuestions.some((question) =>
            question?.id === id && typeof question.prompt === 'string')) ||
            !['correct', 'unknown', 'skipped', 'timeout'].includes(kind) ||
            typeof text !== 'string' || (kind === 'correct' ? !TIERS.has(points) : points !== 0))) {
        return null;
      }
      const questions = saved.entries.map(({ id }) =>
        savedQuestions.find((question) => question?.id === id) ?? questionById.get(id));
      return { ...saved, mode: 'daily', questions };
    } catch {
      return null;
    }
  }

  function saveDaily(completed) {
    if (readDaily(completed.date)) return;
    dailyCache.set(completed.date, completed);
    try {
      const { date, timed, entries, finishedAt, questionRevision } = completed;
      const questions = completed.questions.map(({ id, prompt, source }) => ({ id, prompt, source }));
      localStorage.setItem(STORAGE_PREFIX + date, JSON.stringify({ date, timed, entries, finishedAt, questions, questionRevision }));
    } catch {
      // Keep the result available for this page session when storage is restricted.
    }
  }

  function score(entries) {
    return entries.reduce((total, entry) => total + entry.points, 0);
  }

  function savePractice(completed) {
    const { date, finishedAt, timed, entries } = completed;
    const key = PRACTICE_PREFIX + finishedAt + '-' + Math.random().toString(36).slice(2);
    const record = { date, finishedAt, timed, points: entries.map((entry) => entry.points) };
    practiceCache.set(key, record);
    try {
      localStorage.setItem(key, JSON.stringify(record));
    } catch {
      // The in-memory copy is available until this page closes.
    }
  }

  function flightHistory() {
    const days = new Set(dailyCache.keys());
    const practice = new Map(practiceCache);
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (key?.startsWith(STORAGE_PREFIX)) days.add(key.slice(STORAGE_PREFIX.length));
        if (!key?.startsWith(PRACTICE_PREFIX) || practice.has(key)) continue;
        try {
          const record = JSON.parse(localStorage.getItem(key));
          if (record?.points?.length === ROUND_COUNT && Array.isArray(record.points) &&
              record.points.every((points) => points === 0 || TIERS.has(points)) &&
              typeof record.timed === 'boolean' && Number.isFinite(record.finishedAt) &&
              Number.isFinite(Date.parse(record.date + 'T00:00:00Z'))) practice.set(key, record);
        } catch {
          // A damaged record does not prevent reading the rest of the log.
        }
      }
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
    const daily = [...days].filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day) &&
      Number.isFinite(Date.parse(day + 'T00:00:00Z'))).map(readDaily).filter(Boolean);
    return [
      ...daily.map(({ date, finishedAt, timed, entries }) => ({
        date, finishedAt, timed, mode: 'Daily', points: entries.map((entry) => entry.points),
      })),
      ...Array.from(practice.values(), (record) => ({ ...record, mode: 'Practice' })),
    ].sort((a, b) => (b.finishedAt || Date.parse(b.date)) - (a.finishedAt || Date.parse(a.date)));
  }

  function updatePersonalLog() {
    const history = flightHistory();
    const dailyDates = new Set(history.filter(({ mode }) => mode === 'Daily').map(({ date }) => date));
    let day = localDay().getTime();
    if (!dailyDates.has(dayKey(new Date(day)))) day -= oneDay;
    let streak = 0;
    while (dailyDates.has(dayKey(new Date(day)))) {
      streak += 1;
      day -= oneDay;
    }
    const totals = history.map(({ points }) => points.reduce((total, value) => total + value, 0));
    byId('personal-best').textContent = totals.length ? Math.max(...totals) : '—';
    byId('personal-total').textContent = history.length;
    byId('personal-streak').textContent = streak;
    byId('personal-empty').hidden = history.length > 0;
    byId('personal-recent').replaceChildren(...history.slice(0, 5).map((record, index) => {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const points = document.createElement('strong');
      label.textContent = `${displayDate(record.date)} · ${record.mode} · ${record.timed ? 'Timed' : 'Untimed'}`;
      points.textContent = `${totals[index]} / ${MAX_SCORE}`;
      row.append(label, points);
      return row;
    }));
    const counts = new Map([...TIERS.keys()].map((points) => [points, 0]));
    for (const { points } of history) {
      for (const value of points) if (TIERS.has(value)) counts.set(value, counts.get(value) + 1);
    }
    byId('personal-tiers').replaceChildren(...Array.from(TIERS, ([points, { name }]) => {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const count = document.createElement('strong');
      label.textContent = name;
      count.textContent = counts.get(points);
      row.append(label, count);
      return row;
    }));
  }

  function changeView(view) {
    activeView = view;
    for (const id of views) byId(id).hidden = id !== view;
    byId('quit-game').hidden = view !== 'round';
  }

  function updateLog(entries = [], current = -1) {
    byId('log-mode').textContent = selectedMode === 'daily' ? 'Daily flight' : 'Practice flight';
    const total = score(entries);
    byId('log-score').textContent = total;
    byId('flight-plane').style.bottom = `${total / MAX_SCORE * 100}%`;
    byId('flight-track').dataset.spaatz = String(entries.at(-1)?.points === 100);
    const rows = Array.from({ length: ROUND_COUNT }, (_, index) => {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const points = document.createElement('strong');
      const entry = entries[index];
      row.className = 'log-slot';
      row.classList.toggle('is-current', index === current && !entry);
      row.classList.toggle('is-complete', Boolean(entry));
      if (index === current && !entry) row.setAttribute('aria-current', 'step');
      label.textContent = `Round ${String(index + 1).padStart(2, '0')}`;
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
    updateLog(saved?.entries);
    updatePersonalLog();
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

  async function startFlight() {
    if (starting) return;
    const date = dayKey(localDay());
    const mode = selectedMode;
    const timed = !byId('untimed').checked;
    const saved = mode === 'daily' ? readDaily(date) : null;
    if (saved) {
      flight = saved;
      showResults();
      return;
    }

    const endpoint = byId('standings-endpoint').getAttribute('content');
    const startButton = byId('start-game');
    let bank = QUESTIONS;
    if (endpoint) {
      starting = true;
      startButton.disabled = true;
      try {
        const url = new URL('questions', new URL(endpoint, document.baseURI));
        url.searchParams.set('date', date);
        const response = await fetch(url, { signal: AbortSignal.timeout(3500) });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data.questions) && data.questions.length >= ROUND_COUNT) bank = data.questions;
        }
      } catch {
        // The bundled question bank keeps the game playable offline.
      } finally {
        starting = false;
        startButton.disabled = false;
      }
    }
    if (activeView !== 'briefing' || selectedMode !== mode) return;
    const questions = mode === 'daily' ? dailyQuestions(bank, date) : practiceQuestions(bank);
    flight = { mode, date, timed, questions, questionRevision: bankRevision(questions), entries: [] };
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
    byId('round-prompt').textContent = question.prompt;
    byId('round-scope').textContent = question.scope;
    byId('round-scope').hidden = !question.scope;
    form.reset();
    delete byId('flight-track').dataset.launch;
    byId('answer-flag').textContent = '';
    answer.removeAttribute('aria-invalid');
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
    updateLog(flight.entries, position);
    const focusTarget = matchMedia('(pointer: coarse)').matches ? byId('round-prompt') : answer;
    focusTarget.focus();
  }

  function lockAnswer(kind, input = '') {
    if (activeView !== 'round' || form.hidden) return;
    if (kind !== 'timeout' && deadline !== undefined && Date.now() >= deadline) {
      lockAnswer('timeout');
      return;
    }
    const question = flight.questions[flight.entries.length];
    const match = kind === 'submit' ? matchAnswer(question, input) : undefined;
    if (kind === 'submit' && !match) {
      byId('answer-flag').textContent = NO_TAKEOFF;
      answer.setAttribute('aria-invalid', 'true');
      answer.focus();
      answer.select();
      return;
    }
    stopTimer();
    if (kind === 'timeout') writeTime(0);
    form.hidden = true;
    const entry = {
      id: question.id,
      kind: match ? 'correct' : kind,
      text: match?.answer[0] || '',
      points: match?.answer[1] || 0,
    };
    flight.entries.push(entry);
    renderFeedback(question, entry, match?.corrected);
    if (flight.entries.length === ROUND_COUNT) {
      flight.finishedAt = Date.now();
      if (flight.mode === 'daily') saveDaily(flight);
      else savePractice(flight);
      updatePersonalLog();
    }
  }

  function renderFeedback(question, entry, corrected) {
    const feedback = byId('feedback');
    const title = byId('feedback-title');
    const detail = byId('feedback-detail');
    const source = byId('feedback-source');
    const correct = entry.kind === 'correct';
    const titles = { unknown: NO_TAKEOFF, skipped: 'Round skipped', timeout: 'Time’s up' };
    feedback.dataset.outcome = entry.kind;
    byId('spaatz-diamonds').hidden = entry.points !== 100;
    if (correct) byId('flight-track').dataset.launch = entry.points === 100 ? 'spaatz' : 'climb';
    title.textContent = correct ? `${TIERS.get(entry.points).name} · +${entry.points} points` : titles[entry.kind];
    detail.textContent = corrected ? `Corrected to ${entry.text}` : entry.text;
    detail.hidden = !correct;
    source.href = question.source?.url || '';
    source.textContent = question.source?.label || '';
    source.hidden = !correct || !question.source;
    const lastRound = flight.entries.length === ROUND_COUNT;
    byId('next-round-label').textContent = lastRound ? 'View results' : 'Next round';
    feedback.hidden = false;
    updateLog(flight.entries);
    title.focus();
  }

  async function showStandings(result) {
    const panel = byId('standings');
    const message = byId('standings-message');
    const detail = byId('standings-detail');
    const retry = byId('standings-retry');
    panel.hidden = result.mode !== 'daily';
    detail.textContent = '';
    retry.hidden = true;
    if (panel.hidden) return;

    const endpoint = byId('standings-endpoint').getAttribute('content');
    if (!endpoint) {
      message.textContent = 'Shared standings are unavailable in this copy.';
      return;
    }
    let browserId;
    try {
      browserId = localStorage.getItem(BROWSER_ID_KEY);
      if (!browserId) {
        browserId = crypto.randomUUID();
        localStorage.setItem(BROWSER_ID_KEY, browserId);
      }
    } catch {
      message.textContent = 'Browser storage is needed to count one result per browser.';
      return;
    }

    message.textContent = 'Loading daily standings…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          date: result.date,
          timed: result.timed,
          browserId,
          questionRevision: result.questionRevision || bankRevision(result.questions),
          answers: result.entries.map(({ id, kind, text }) => ({ id, text: kind === 'correct' ? text : null })),
        }),
      });
      const standings = await response.json();
      if (activeView !== 'results' || flight !== result) return;
      if (!response.ok) {
        message.textContent = standings.error || 'Shared standings are unavailable.';
        retry.hidden = response.status < 500;
        return;
      }
      const mode = standings.timed ? 'timed' : 'untimed';
      message.textContent = standings.count === 1
        ? `Yours is the first ${mode} flight in this group.`
        : `You scored higher than ${standings.percentile}% of the other ${mode} flights.`;
      const countLabel = standings.count === 1 ? '1 completed flight' : `${standings.count} completed flights`;
      detail.textContent = `Median ${standings.median} · ${countLabel}`;
      if (standings.score !== score(result.entries) || standings.timed !== result.timed) {
        detail.textContent += ` · This browser’s first result was ${standings.score} (${mode}).`;
      }
    } catch {
      if (activeView !== 'results' || flight !== result) return;
      message.textContent = 'Couldn’t load shared standings.';
      retry.hidden = false;
    }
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
    const rows = flight.entries.map((entry, index) => {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const answerText = document.createElement('small');
      const points = document.createElement('strong');
      const question = flight.questions[index];
      const correct = entry.kind === 'correct';
      const hasSource = correct && question.source?.url?.startsWith('https://');
      const prompt = document.createElement(hasSource ? 'a' : 'strong');
      row.className = 'result-item';
      prompt.textContent = question.prompt;
      if (hasSource) {
        prompt.href = question.source.url;
        prompt.target = '_blank';
        prompt.rel = 'noopener noreferrer';
        prompt.title = question.source.label;
      }
      const descriptions = { unknown: NO_TAKEOFF, skipped: 'Skipped', timeout: 'Time’s up' };
      answerText.textContent = correct ? `${entry.text} · ${TIERS.get(entry.points).name}` : descriptions[entry.kind];
      points.textContent = `+${entry.points}`;
      label.append(prompt, answerText);
      row.append(label, points);
      return row;
    });
    byId('result-list').replaceChildren(...rows);
    updateLog(flight.entries);
    byId('result-title').focus();
    void showStandings(flight);
  }

  function resultShareText() {
    const title = flight.mode === 'daily' ? `Daily flight · ${displayDate(flight.date)}` : 'Practice flight';
    const track = flight.entries.map(({ points }) =>
      TIERS.get(points)?.symbol || '◻️').join('');
    return `CAPillion · ${title}\n${track} ${score(flight.entries)}/${MAX_SCORE} (${flight.timed ? 'timed' : 'untimed'})`;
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
  answer.addEventListener('input', () => {
    answer.setCustomValidity('');
    answer.removeAttribute('aria-invalid');
    byId('answer-flag').textContent = '';
  });
  byId('skip-answer').addEventListener('click', () => lockAnswer('skipped'));
  byId('next-round').addEventListener('click', () => {
    if (byId('feedback').hidden) return;
    if (flight.entries.length === ROUND_COUNT) showResults();
    else showRound();
  });
  byId('standings-retry').addEventListener('click', () => { void showStandings(flight); });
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
