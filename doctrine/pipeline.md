# The pipeline — the single definition

This is the ONE place the pipeline is defined. `CLAUDE.md`, every skill, and `README.md` link here; they never restate the table.

The pipeline is **enforced, not advisory**. A phase may not start until the prior gate's artifact exists on disk (`doctrine/gates.md`; enforced by hooks). Every phase ends with an automated **verifier** (does the output meet its contract?); human checkpoints are preserved where marked. Two approval roles: the agent-verifier (automated, per phase) and the human OK (owner/client at checkpoints).

**Two run modes, same phases & gates:** (1) **attended** — the main session runs it and the owner approves at each human checkpoint; (2) **unattended** — `/webber`, the conductor (`.claude/skills/webber/SKILL.md`), drives assessment→retro after an approved brief, the skeptical evaluator standing in for the owner at checkpoints, notifying on done. The brief's human OK is required in both — it is where the owner's intent enters.

| # | Phase (skill) | What happens | Output (in `$WORKSPACE/<slug>/` unless noted) | Verifier gate | Human checkpoint |
|---|---|---|---|---|---|
| 0 | intake | someone says "I want a website about X" → routes to brief | — | — | — |
| 1 | brief | interview loop (§A): one question at a time, validates answers, keeps asking until the completeness contract holds | `brief.md` | brief-completeness verifier | **human OK (client role)** |
| 2 | assessment | salvage inventory + stack decision ("as simple as possible, as hero as needed") | `assessment.md` | artifact + stack-justification check | — |
| 3 | bench (the heart) | freshness sweep → FRESH 3-ring hunt (in-industry · adjacent-premium · same-use-case-cross-industry) → DEEP 5-dimensional ingestion of winners (§B) → findings by build-dimension + per-section steal map | `$WORKSPACE/<slug>/bench/refs/*` (fresh, per-project) + `bench-directions.md` | bench-closed gate (3 rings + ≥6 ingested w/ 5-dim analysis + ≥1 finding per required build-dimension + steal map) | **human picks direction (owner)** |
| 4 | brand (when no identity) | wordmark/isotype/icons/packaging; generate-and-trace; i2i anchor | `brand/BRAND.md` + assets | kit-completeness + traceability check | folded into checkpoint 2 |
| 5 | direction | the design contract; every value traces to a FRESH ingested token; `direction-specimen.html` rendered and looked at | `direction.md` + specimen | specimen-rendered + slop-tell check | **human approves palette/type/hero (owner)** |
| 6 | build | site tree → motion.md → scaffold (tokens first) → section loop (hero by orchestrator; standard sections by builders), each citing its 5-dim steals | `site/` + `SOURCES.md` + `motion.md` | build-gate (bench closed, direction verified, motion+imagery specified) + completeness/detail-QA | — |
| 7 | critique (quality engine) | the generator-evaluator loop (`doctrine/principles.md` + the engine): per-phase verifier + skeptical evaluator scoring the rubric + deterministic slop-detector, iterating to threshold | `critiques/*` | slop = 0 critical + rubric thresholds + mechanics | **human final preview (owner)** |
| 8 | illustration | steal a style → `style.json` → consistent generation → consistency critique | `style.json` + assets | set-consistency check | — |
| 9 | retro | feed the primitives (neutral HOW only), ratify tells, fix the harness | primitive/profile/skill updates + `RETRO.md` | harness-improved check (blocking) | tell ratification (owner) |

## §A — The brief completeness loop

The brief does not close until a **completeness contract** is satisfied:
- all 10 question domains answered or explicitly N/A (business/industry, audience, conversion goal, existing material, tone, references loved/hated, motion-3D appetite, structure intuition, brand scope, constraints);
- a written **score map** (animation level static↔heavy↔3D-protagonist, page count/tree, speed-vs-wow priority, scope);
- **at least one audience insight** that could redirect the whole direction (precedent: estufas → aspirational-but-budget → colorful/popular, away from premium).

The verifier checks these; if any is missing, the interviewer keeps asking. Mode: one question per message, multiple-choice preferred, push back like a designer (find the ONE conversion goal). When tone is fuzzy, use the paired-references move ("which do you prefer, this or this — why?").

## §B — The referencing spine (the heart): fresh 3-ring hunt + 5-dimensional ingestion

**There is no stored reference corpus — every project hunts fresh** (`docs/genesis/flow-fix-no-library-bias.md`). Fresh references live in `$WORKSPACE/<slug>/bench/`, never accumulated in this organism.

**The hunt is WIDE and runs in 3 concentric rings** (dozens of cheap skims each): (1) **in-industry**, (2) **adjacent-premium**, (3) **same use-case / different industry / state-of-the-art**. Pick the 6-8 winners that cover the project's REQUIRED build-dimensions — derived from the brief/assessment, **conditional on the project** (a consultancy has no packaging; a SaaS no product-photography).

**Ingestion of each winner is DEEP, in five dimensions — the standard for any site you ingest, never optional:**
1. **Layout / structure** — composition, section rhythm, hierarchy.
2. **Motion / animation** — real easings/durations (designlang + live navigation) AND code-theft (read the JS bundles, steal the shader/interaction technique, rebuild it — never a static imitation of animated work).
3. **Typography** — real faces, scale, where contrast comes from.
4. **Color** — deployment (dominance, accents, grounds), not just the palette list.
5. **Brand / construction** — identity-level decisions and how the site is technically built.

**The OUTPUT is organized by the build-dimension that consumes it** (branding · photography · packaging · product-photography · web design · motion · typography · color · voice · illustration — only those this project needs). Each finding = a fresh reference + the stealable move + **the twist**, tagged to its downstream phase; every future section inherits named steals by dimension. The critique's reference-application audit verifies **every steal is visible in the build**. A required dimension with no finding = GATE 1 not closed for it. Research that ends as an unused document is a failed bench.

## Frugality (full doctrine: `doctrine/orchestration.md`)

≤5 subagents in parallel; ≤6-8 fresh ingested references per project; synthesis and creative judgment stay in the main loop. Every project's referencing is FRESH — there is no stored reference corpus to query first (accepted cost: each project pays the full bench, no amortization, in exchange for zero bias). Larger fan-outs need owner approval with a cost estimate.
