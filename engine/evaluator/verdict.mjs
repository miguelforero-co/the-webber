// The Webber — evaluator verdict schema, validation, and weighted scoring.
// The evaluator AGENT (navigating the live page) must return a verdict in this shape; this
// module validates it (constrained shape, not semantic correctness) and computes pass/fail
// against the owner's rubric weights/thresholds. The orchestrator runs the generator-evaluator
// loop and uses selectWinner() to keep the best iteration (pairwise-aware).
//
// Single source for the criteria/weights/thresholds: criterion/profiles/<owner>/rubric.md.
// Defaults below mirror the miguel profile; pass an override object to use another profile's.

export const DEFAULT_RUBRIC = {
  // weight = how much the criterion counts; threshold = the per-criterion floor (below = iteration FAILS)
  design:        { weight: 3, threshold: 3 },
  originality:   { weight: 3, threshold: 3 },
  craft:         { weight: 1, threshold: 2 },
  functionality: { weight: 1, threshold: 2 },
};

const CRITERIA = Object.keys(DEFAULT_RUBRIC);

// Validate the SHAPE of an evaluator verdict (not its judgment).
export function validateVerdict(v) {
  const errors = [];
  if (!v || typeof v !== "object") return { valid: false, errors: ["verdict is not an object"] };
  for (const c of CRITERIA) {
    const s = v.scores?.[c];
    if (typeof s?.score !== "number" || s.score < 0 || s.score > 4)
      errors.push(`scores.${c}.score must be a number 0-4`);
    if (typeof s?.reasoning !== "string" || s.reasoning.trim().length < 10)
      errors.push(`scores.${c}.reasoning must be a non-trivial string (reasoning-before-score is law)`);
  }
  if (typeof v.context !== "string" || !v.context.trim())
    errors.push("context required: scores are context-relative — state the brief/intent being judged against");
  if (v.wow !== undefined && (typeof v.wow !== "number" || v.wow < 0 || v.wow > 4))
    errors.push("wow, if present, must be 0-4");
  return { valid: errors.length === 0, errors };
}

// Score a validated verdict against a rubric. Returns weighted total, per-criterion pass,
// overall pass (all thresholds met), and whether it must escalate to the human gate.
export function scoreVerdict(v, rubric = DEFAULT_RUBRIC) {
  const perCriterion = {};
  let total = 0, maxTotal = 0, allThresholdsMet = true;
  for (const c of Object.keys(rubric)) {
    const score = v.scores?.[c]?.score ?? 0;
    const { weight, threshold } = rubric[c];
    total += score * weight;
    maxTotal += 4 * weight;
    const met = score >= threshold;
    if (!met) allThresholdsMet = false;
    perCriterion[c] = { score, threshold, weight, met };
  }
  // VLMs underestimate wow → any WOW <=2 escalates to the human regardless of other scores (rubric.md law).
  const wow = v.wow ?? v.scores?.originality?.score ?? 0;
  const escalateToHuman = wow <= 2;
  return {
    total,
    maxTotal,
    normalized: +(total / maxTotal).toFixed(3),
    perCriterion,
    pass: allThresholdsMet,
    escalateToHuman,
    failingCriteria: Object.entries(perCriterion).filter(([, x]) => !x.met).map(([c]) => c),
  };
}

// Keep ALL iterations; select the winner. If pairwise results are supplied (an array of
// {winner: idx} comparisons), prefer the most-often-preferred; else fall back to weighted total.
// (Anthropic's harness: middle iterations are sometimes preferred — never assume "last = best".)
export function selectWinner(iterations, rubric = DEFAULT_RUBRIC, pairwise = null) {
  if (!iterations.length) return { index: -1 };
  if (pairwise && pairwise.length) {
    const wins = new Array(iterations.length).fill(0);
    for (const p of pairwise) if (typeof p.winner === "number") wins[p.winner]++;
    const best = wins.indexOf(Math.max(...wins));
    return { index: best, method: "pairwise", wins };
  }
  let best = 0, bestScore = -1;
  iterations.forEach((v, i) => {
    const s = scoreVerdict(v, rubric).total;
    if (s > bestScore) { bestScore = s; best = i; }
  });
  return { index: best, method: "weighted-total", score: bestScore };
}
