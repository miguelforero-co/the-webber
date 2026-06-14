# Evaluation rubric — Miguel profile

> **Seed only — the full calibration pass is Phase 4.** This file makes "good design" gradable against the owner's taste, anchored to his already-recorded reactions. The evaluator (`engine/evaluator/`) reads this; the human gate remains the final word.

## The four criteria (weighted)

Score each 0-4 with reasoning BEFORE the number. **Design quality and originality are weighted highest** — the model already passes craft/functionality by default and defaults to bland on design/originality, so weighting the former two pushes toward aesthetic risk. Any criterion below its threshold FAILS the whole iteration and returns specific feedback.

| Criterion | Weight | Threshold | What it asks |
|---|---|---|---|
| **Design quality** | ×3 | ≥3 | Does it feel like a coherent whole — colors, type, layout, imagery combining into one distinct mood and identity? (Miguel's "armonía sintética": no single dimension may fail.) |
| **Originality** | ×3 | ≥3 | Evidence of custom decisions vs template layouts / library defaults / AI patterns. Stock components or AI tells (purple-on-white, three-card rows, split hero) fail here. The WOW bar lives here: "correct but unremarkable" fails. |
| **Craft** | ×1 | ≥2 | Technical execution: type hierarchy, spacing consistency, color harmony, contrast ratios. A competence check. |
| **Functionality** | ×1 | ≥2 | Usability independent of aesthetics; every link resolves; the conversion path exists. |

## Judge-reliability mitigations (LAW — see `research/vlm-critique.md`)
- The evaluator is **separate and skeptical** (never the builder grading itself) — kills self-praise/leniency bias.
- **Reasoning before scores** (chain-of-thought).
- Desktop and mobile judged in **separate single-image passes**; typographic craft judged on **2× crops** of text blocks (VLMs are ~25% accurate on type at full-page scale).
- **WOW / distinctiveness judged as forced-choice pairwise** against the project's own named reference, swap-and-average to cancel position bias. VLMs systematically underestimate wow → any WOW ≤2 escalates to the human gate regardless of other scores.
- Keep ALL iterations; select the winner by pairwise comparison against the previous best (preferred middle iterations happen).
- Watch that rubric wording does not itself induce convergence (the "museum quality" effect steers toward one look).

## Seed exemplars (the owner's recorded reactions — few-shot anchors)

| Project | Owner verdict | Design | Orig | Craft | Func | Why (his words / the lesson) |
|---|---|---|---|---|---|---|
| **taller-vega** | the standard ★ | 4 | 4 | 4 | 4 | "el que mejor logró… el minimalismo, el uso de fotografía, todas las decisiones acertadas." Architecture studio; restraint executed with intent. |
| **cafe-la-pepita** | shipped ✓ | 4 | 3 | 4 | 4 | Checkpoint 3 passed; type-as-landscape hero, grind-color packaging configurator = a commerce signature. |
| **cifra** | ✓ | 3 | 3 | 4 | 4 | Fintech; disjoint from siblings; honest data-viz. Passed slop, solid not show-stopping. |
| **criteria** | "no me gustó mucho" ✗ | 2 | 2 | 3 | 3 | Led with the model's own trend taste (liquid-chrome/iridescent) over the owner's references; chased a default that reads as default for a flagship. Originality FAILED despite polish. |
| **cafe-morena** | the cautionary tale ✗ | 2 | 2 | 3 | 4 | Passed the automated critique but failed the owner — "lo vio y dijo que era bueno; faltó el juicio de querer que la gente diga guau." The proof that passing tells ≠ wow. |
| **Portfolio-2026** | the canonical failure ✗✗ | 1 | 1 | 2 | 2 | Pipeline skipped under pressure: no ingested bench, no SOURCES/motion/specimen/slop pass → model-default slop, a ratified tell shipped. See `doctrine/gates.md`. |

**The calibration signal:** the gap between cafe-morena ("passed critique, failed Miguel") and taller-vega/cafe-la-pepita is the gap this rubric must learn — originality and the WOW bar, not craft. When the owner overrides an evaluator verdict, add the case here as a new exemplar (cheap preference learning).

## Phase-4 follow-up (open)
- Tune the exact 0-4 anchors per criterion against a short owner scoring pass on fresh examples.
- Confirm the weights (×3/×3/×1/×1) and thresholds hold on real runs.
- Decide the pass threshold for the weighted total vs the per-criterion gates.
