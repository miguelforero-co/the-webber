# The Webber

A standalone, model-agnostic, designer-agnostic agent that produces award-grade websites by **referencing massively and stealing with criterion** — never from a model's default taste. Someone says *"I want a website about X"*; the agent interviews them to a complete brief, hunts and deeply ingests real celebrated references, steals per section across five dimensions, designs a grounded direction, builds it, and runs it through a calibrated quality engine before a human sees it. Shipped calibrated to one designer's criterion (the base profile), with the engine agnostic to both the model and the owning designer.

## The map

| Where | What |
|---|---|
| `CLAUDE.md` | Orchestrator entrypoint — a lean index, loaded every session |
| `webber.config.json` | `$WORKSPACE` output path, active criterion profile, model-table pointer |
| `doctrine/` | **Stable doctrine** (changes rarely): `pipeline.md` · `gates.md` · `orchestration.md` · `principles.md` — one source of truth per fact |
| `criterion/profiles/<owner>/` | **Taste as a loadable profile** — the owner's criterion in one place (base profile: `miguel`) |
| `primitives/` | **Primitives only** — neutral HOW (`patterns/`), the hunt map (`sources.md`), `INDEX.md`. NOT a reference corpus: references are hunted FRESH per project (no accumulation = no bias). |
| `engine/` | The thin code layer: `evaluator/` (generator-evaluator loop), `slop-detector/` (deterministic linter), `verify/` (per-phase verifiers) |
| `.claude/` | Native discovery homes: `skills/` (phase procedures, thin) · `agents/` (capability-based contracts) · `hooks/` (gate enforcement) |
| `scripts/` | Deterministic mechanics: capture · extract · hunt · motion-capture · mech-check · primitives-index |
| `research/` | Cited research backing the design |
| `state/` | **Live state** (the only volatile docs): `STATE.md` · `roadmap.md` · `runs/` (history) |
| `$WORKSPACE/<project>/` | **The websites — outside this organism**: brief, assessment, fresh `bench/`, direction, motion, SOURCES, `site/`, critiques |

## How a project runs

Brief (interview loop → owner OK) → assessment → **bench** (wide hunt, deep 5-dimensional ingestion of winners — the heart) → brand (when no identity) → direction (contract → owner approves) → build (motion spec first, sections cite their steals) → critique (the quality engine: verifier + generator-evaluator loop → owner's eye) → retro (the harness improves — neutral primitives, profile, skills; never an aesthetic corpus). Each phase ends with an automated verifier; human checkpoints are preserved. Full definition: `doctrine/pipeline.md`.

## The laws that matter most

1. **Massive referencing, multidimensional theft** — taste comes from analyzed real references, stolen across layout · motion/code · type · color · brand. Every steal must be visible in the build.
2. **Single source of truth** — every fact in one file; everything else links to it.
3. **Critics see live pixels** — no critique without rendered, navigated review.
4. **The WOW bar** — "correct but unremarkable" fails.
5. **The owner's calibration outranks everything** — `criterion/profiles/<active>/`.
