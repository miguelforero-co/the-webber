# Evaluation rubric — Miguel profile

> **Seed only — the full calibration pass is Phase 4.** This file makes "good design" gradable against the owner's taste, anchored to his already-recorded reactions. The evaluator (`engine/evaluator/`) reads this; the human gate remains the final word.

## The four criteria (weighted)

Score each 0-4 with reasoning BEFORE the number. **Design quality and originality are weighted highest** — the model already passes craft/functionality by default and defaults to bland on design/originality, so weighting the former two pushes toward aesthetic risk. Any criterion below its threshold FAILS the whole iteration and returns specific feedback.

| Criterion | Weight | Threshold | What it asks |
|---|---|---|---|
| **Design quality** | ×3 | ≥3 | Does it feel like a coherent whole — colors, type, layout, imagery combining into one distinct mood and identity? (Miguel's "armonía sintética": no single dimension may fail.) |
| **Originality** | ×3 | ≥3 | Evidence of custom decisions vs template layouts / model-default taste / AI patterns. Stock components or AI tells (purple-on-white, three-card rows, split hero) fail here. The WOW bar lives here: "correct but unremarkable" fails. |
| **Craft** | ×1 | ≥2 | Technical execution: type hierarchy, spacing consistency, color harmony, contrast ratios. A competence check. |
| **Functionality** | ×1 | ≥2 | Usability independent of aesthetics; every link resolves; the conversion path exists. |

## Scores are CONTEXT-RELATIVE (the most important calibration rule)

A 4 does not mean "objectively beautiful" — it means **"the right decisions for THIS brief, audience, and intent."** Every project is a particular case (owner: "cada proyecto tiene particularidades muy únicas"). The evaluator judges *fit to context*, never a universal aesthetic:
- **taller-vega = 4** because minimalism + photography-as-protagonist is the *correct* decision **for an architecture studio** — not because minimalism is good in the abstract.
- **Portfolio-2026 = 1** not because it lacked ambition, but the opposite failure: it **sought to be unique and ended up generic** — the model-default trap of trying to differentiate without massive referencing. Reaching for "unique" from memory converges; reaching for it from analyzed references diverges.
- The same move (heavy minimalism, a maximal shader hero, a chrome accent) can score 4 in one brief and 1 in another. The evaluator must read the brief's score map and audience insight first, then judge whether the decisions serve THEM.

So the exemplars below are anchored by their **reasoning**, not their numbers — the lesson is the contextual judgment.

## Judge-reliability mitigations (LAW — see `research/vlm-critique.md`)
- The evaluator is **separate and skeptical** (never the builder grading itself) — kills self-praise/leniency bias.
- **Reasoning before scores** (chain-of-thought).
- Desktop and mobile judged in **separate single-image passes**; typographic craft judged on **2× crops** of text blocks (VLMs are ~25% accurate on type at full-page scale).
- **WOW / distinctiveness judged as forced-choice pairwise** against the project's own named reference, swap-and-average to cancel position bias. VLMs systematically underestimate wow → any WOW ≤2 escalates to the human gate regardless of other scores.
- Keep ALL iterations; select the winner by pairwise comparison against the previous best (preferred middle iterations happen).
- Watch that rubric wording does not itself induce convergence (the "museum quality" effect steers toward one look).

## Seed exemplars (the owner's recorded reactions — few-shot anchors)

Each row scores the project's FINAL state *relative to its own brief*, and carries the contextual lesson — which is the real anchor.

| Project | Owner verdict | Design | Orig | Craft | Func | The decision-in-context (the lesson) |
|---|---|---|---|---|---|---|
| **taller-vega** | the standard ★ | 4 | 4 | 4 | 4 | "el que mejor logró… el minimalismo, el uso de fotografía, todas las decisiones acertadas." Minimalism + photography-as-protagonist was the *right* call **for an architecture studio** — fit-to-context, not minimalism-in-the-abstract. |
| **criteria** | liked at the FINAL, post-iteration ✓ | 4 | 3 | 4 | 4 | The journey IS the lesson. v1 led with the model's own trend taste (liquid-chrome/iridescent) and read default → owner: "no me gustó." Iteration toward reference-grounded distinctiveness (dot-matrix shader hero, the engine storytelling) earned the like ("buenísimo"). This is exactly what the evaluator loop exists to reach — don't score the first draft, score the converged one. |
| **cafe-la-pepita** | shipped ✓ | 4 | 3 | 4 | 4 | Premium estate coffee; type-as-landscape hero + grind-color packaging configurator = a commerce signature that fit the brand. Checkpoint 3 passed. |
| **cifra** | ✓ | 3 | 3 | 4 | 4 | Fintech SaaS; disjoint from siblings, honest data-viz. Solid and context-appropriate, not show-stopping — and that was acceptable for the brief. |
| **cafe-morena** | the cautionary tale ✗ | 2 | 2 | 3 | 4 | Passed the automated critique but failed the owner — "faltó el juicio de querer que la gente diga guau." Proof that passing tells ≠ wow; the evaluator must hold the WOW bar, not just clear the blocklist. |
| **Portfolio-2026** | the canonical failure ✗✗ | 1 | 1 | 2 | 2 | The opposite of a lack of ambition: it **sought to be unique and ended up generic** — the model-default trap of differentiating from memory instead of from massive referencing. Pipeline skipped (no ingested bench/SOURCES/motion/specimen/slop pass). Reaching for "unique" without references converges; with references it diverges. See `doctrine/gates.md`. |

**The calibration signals this rubric must learn:**
1. **Fit-to-context over universal taste** — the same move scores 4 or 1 depending on the brief (taller-vega's minimalism was right *for architecture*).
2. **Score the converged state, not the first draft** (criteria: failed v1, liked post-iteration — the loop's whole point).
3. **The WOW bar is real** (cafe-morena passed tells but failed the owner).
4. **"Unique" comes from references, not from memory** (Portfolio-2026 tried to be different from the model's own taste and converged to generic).

When the owner overrides an evaluator verdict, add the case here as a new exemplar with its contextual reasoning (cheap preference learning).

## Phase-4 follow-up (open)
- Tune the exact 0-4 anchors per criterion against a short owner scoring pass on fresh examples.
- Confirm the weights (×3/×3/×1/×1) and thresholds hold on real runs.
- Decide the pass threshold for the weighted total vs the per-criterion gates.
