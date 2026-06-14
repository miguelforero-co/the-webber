---
name: retro
description: Use after checkpoint 3 passes (or a project ships), to feed the library and fix the harness — the meta-loop
---

# Retro — the harness learns or it decays

**ENFORCEMENT: a project is NOT done until retro runs.** Checkpoint 3 approval triggers retro immediately, same session. Verification (blocking): `library/patterns|typography|color` each gain or update ≥1 entry, and `library/INDEX.md` reflects it. A retro that adds nothing to the library is a failed retro.

## 1. Feed the library (the brain)
- Promote transferable findings from this project's reference analyses and build into `library/patterns/<component>.md` (pattern, where observed, when it works).
- New type pairings / palette deployments that proved themselves → `library/typography/` · `library/color/`.
- Successful illustration styles → `library/patterns/illustration-<name>.json`.

## 2. Ratify slop tells
Collect `proposed` entries from `criterion/profiles/<owner>/slop-tells.md` and the critique reports. Present to the owner: ratify (flag removed) or reject (delete). One list, one question.

## 3. Anti-convergence log
Update this project's row in `library/decisions-log.md` from `in progress` to final values (display, body, palette anchor, hero structure, notes).

## 4. Calibration feedback (the rubric learns)
Any place the owner overrode an evaluator verdict → add it as a new exemplar in `criterion/profiles/<owner>/rubric.md` with its contextual reasoning (cheap preference learning).

## 5. Harness fixes
Write `$WORKSPACE/<project>/RETRO.md`: what the harness got wrong (failure | phase/skill | root cause | fix applied), what worked unexpectedly well, pipeline friction. **Apply the fixes now, not later** — edit the responsible skill/agent/script/doctrine in the same session, commit each separately. A retro that only documents is a failed retro.

## 6. Freshness upkeep + disposable-scaffold check
Update `library/sources.md` statuses touched this run; note in the relevant `research/` doc anything that contradicted it. If a model upgrade happened, check whether a scaffold component became dead weight (`doctrine/orchestration.md`) and remove it.

## 7. Close
`node scripts/library-index.ts` · commit everything · if a meta-loop test run, record results against the success criteria in `state/runs/`.
