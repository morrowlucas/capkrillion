const CAPillionRules = (() => {
  function shuffle(items, random = Math.random) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function dailyQuestions(questions, date) {
    let seed = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000);
    return shuffle(questions, () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 2 ** 32;
    }).slice(0, 7);
  }

  function bankRevision(questions) {
    const scoringKey = JSON.stringify(questions.map(({ id, answers }) =>
      [id, answers.map(([name, points]) => [name, points])]));
    let hash = 2166136261;
    for (const character of scoringKey) {
      hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  return { shuffle, dailyQuestions, bankRevision };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = CAPillionRules;
