// Answer checking. Runs on the server only, so correct answers are not sent to
// the browser before a student finishes a test.

function normalizeAnswer(v) {
  return String(v == null ? '' : v)
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[.,;:!?"]+$/g, '')
    .replace(/^(a|an|the)\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function toNumber(v) {
  const s = String(v).replace(/,/g, '').replace(/−/g, '-').trim();
  if (/^-?\d+(\.\d+)?$/.test(s) || /^-?\.\d+$/.test(s)) return Number(s);
  const f = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (f && Number(f[2]) !== 0) return Number(f[1]) / Number(f[2]);
  return null;
}

// Accepts several correct forms separated by "|", e.g. "two|2"
function isAnswerCorrect(q, userAns) {
  if (userAns == null || userAns === '') return false;
  const accepted = String(q.answer || '').split('|').map((a) => a.trim()).filter(Boolean);
  const u = normalizeAnswer(userAns);
  return accepted.some((a) => {
    if (normalizeAnswer(a) === u) return true;
    const na = toNumber(a);
    const nu = toNumber(userAns);
    return na !== null && nu !== null && Math.abs(na - nu) < 1e-6;
  });
}

function checkAnswers(test, answers) {
  const given = answers && typeof answers === 'object' ? answers : {};
  const results = (test.questions || []).map((q) => {
    const raw = Object.prototype.hasOwnProperty.call(given, q.id) ? given[q.id] : null;
    const value = typeof raw === 'string' || typeof raw === 'number' ? String(raw).slice(0, 500) : null;
    return {
      id: q.id,
      correct: isAnswerCorrect(q, value),
      answer: q.answer == null ? '' : String(q.answer),
      explanation: q.explanation || ''
    };
  });
  return { correct: results.filter((r) => r.correct).length, total: results.length, results };
}

// Copy of a test that is safe to send to students: no answers and no admin email
function publicTest(test) {
  const { createdBy, updatedBy, ...visible } = test;
  return {
    ...visible,
    questions: (test.questions || []).map(({ answer, explanation, ...rest }) => rest)
  };
}

module.exports = { checkAnswers, isAnswerCorrect, publicTest };
