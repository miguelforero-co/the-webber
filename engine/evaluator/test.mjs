// Test the evaluator verdict schema/scoring/selection.
// Run: node engine/evaluator/test.mjs
import { validateVerdict, scoreVerdict, selectWinner, DEFAULT_RUBRIC } from "./verdict.mjs";
let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

const good = {
  context: "Ultra-premium gin brand — restrained, material, collectible.",
  scores: {
    design:        { score: 4, reasoning: "Coherent material identity; type/color/photography read as one mood." },
    originality:   { score: 3, reasoning: "Custom bottle-led art direction; avoids the spirits-template hero." },
    craft:         { score: 4, reasoning: "Tight type scale, consistent spacing, AA contrast throughout." },
    functionality: { score: 4, reasoning: "Age gate, store, and cart all work; links resolve." },
  },
  wow: 3,
};

// 1) shape validation
check("good verdict validates", validateVerdict(good).valid);
check("missing reasoning fails validation", !validateVerdict({ context: "x", scores: { design: { score: 4 } } }).valid);
check("score out of range fails", !validateVerdict({ context: "x", scores: { ...good.scores, design: { score: 7, reasoning: "too high here" } } }).valid);
check("missing context fails (context-relative law)", !validateVerdict({ scores: good.scores }).valid);

// 2) scoring
const s = scoreVerdict(good);
check("good verdict passes all thresholds", s.pass === true);
check("weighted total correct (4*3+3*3+4+4=29)", s.total === 29);
check("wow 3 does NOT escalate", s.escalateToHuman === false);

const bland = { context: "same", scores: {
  design: { score: 2, reasoning: "competent but generic, reads template" },
  originality: { score: 1, reasoning: "stock layout, AI-default feel" },
  craft: { score: 4, reasoning: "technically clean" },
  functionality: { score: 4, reasoning: "works fine" },
}, wow: 1 };
const sb = scoreVerdict(bland);
check("bland verdict FAILS (originality below threshold)", sb.pass === false);
check("bland names failing criteria", sb.failingCriteria.includes("originality") && sb.failingCriteria.includes("design"));
check("wow 1 escalates to human", sb.escalateToHuman === true);

// 3) winner selection — must NOT assume last is best
const iters = [good, bland, { ...good, scores: { ...good.scores, design: { score: 3, reasoning: "slightly less coherent than iter 0" } } }];
check("weighted winner is iter 0 (best), not last", selectWinner(iters).index === 0);
check("pairwise winner honored", selectWinner(iters, DEFAULT_RUBRIC, [{ winner: 2 }, { winner: 2 }, { winner: 0 }]).index === 2);

console.log(pass ? "\nEVALUATOR TESTS: PASS" : "\nEVALUATOR TESTS: FAIL");
process.exit(pass ? 0 : 1);
