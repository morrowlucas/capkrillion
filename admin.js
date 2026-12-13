(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const answerList = byId('admin-answer-list');
  const form = byId('question-editor');
  const token = byId('admin-token');
  const save = byId('save-question');
  const status = byId('question-status');
  const add = byId('add-answer');

  function labelAnswers() {
    [...answerList.children].forEach((row, index) => {
      row.querySelector('.answer-number').textContent = `Answer ${index + 1}`;
      row.querySelector('.remove-answer').disabled = answerList.children.length === 1;
    });
    add.disabled = answerList.children.length >= 100;
  }

  function addAnswer(focus = false) {
    const row = byId('answer-row').content.firstElementChild.cloneNode(true);
    row.querySelector('.remove-answer').addEventListener('click', () => {
      row.remove();
      labelAnswers();
      add.focus();
    });
    answerList.append(row);
    labelAnswers();
    if (focus) row.querySelector('.answer-name').focus();
  }

  add.addEventListener('click', () => addAnswer(true));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (save.disabled) return;
    const answers = [...answerList.children].map((row) => ({
      answer: row.querySelector('.answer-name').value,
      points: Number(row.querySelector('.answer-points').value),
      aliases: row.querySelector('.answer-aliases').value.split('\n').map((alias) => alias.trim()).filter(Boolean),
    }));
    save.disabled = true;
    status.textContent = 'Saving question…';
    try {
      const response = await fetch('/.netlify/functions/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token.value.trim() },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          prompt: byId('question-prompt').value,
          scope: byId('question-scope').value,
          sourceUrl: byId('question-source').value,
          sourceLabel: byId('question-source-label').value,
          answers,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save this question.');
      const ownerKey = token.value;
      form.reset();
      token.value = ownerKey;
      answerList.replaceChildren();
      addAnswer();
      status.textContent = `Saved “${result.prompt}”. It can appear when another Daily Flight set is created.`;
    } catch (error) {
      status.textContent = error instanceof SyntaxError ? 'The question service is unavailable.' : error.message;
    } finally {
      save.disabled = false;
    }
  });
  addAnswer();
})();
