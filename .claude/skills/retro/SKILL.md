---
name: retro
description: Use after checkpoint 3 passes (or a project ships), to feed the neutral primitives and fix the harness — the meta-loop
---

# Retro — the harness learns or it decays

**ENFORCEMENT: a project is NOT done until retro runs.** Checkpoint 3 approval triggers retro immediately, same session. Verification (blocking): the harness improved in at least one concrete way — a new/updated NEUTRAL primitive (HOW), a ratified slop-tell, a profile/rubric update, or a skill/agent/script fix — and `primitives/INDEX.md` reflects any primitive change. A retro that changes nothing is a failed retro. **Forbidden:** promoting aesthetic findings (palettes, type pairings, hero looks) into the organism — that re-accumulates the exact bias the harness deliberately removed (`docs/genesis/flow-fix-no-library-bias.md`). Aesthetic learning stays in the project; only neutral HOW and owner-taste primitives travel.

## 1. Feed the primitives (HOW only — never aesthetic memory)
- Promote only **aesthetically-neutral process learnings** to `primitives/patterns/<name>.md`: a reusable technique (how to build/steal a kind of effect), a tool/pipeline gotcha, an image-generation fix. The test: does it tell a future project HOW to steal or WHAT to avoid (keep), or does it record a specific look we liked (do NOT keep — that biases)?
- A new slop-tell discovered this run → propose it in `criterion/profiles/<owner>/slop-tells.md` (ratified in §2).
- Do NOT create a corpus of "palettes / pairings / heroes that worked." Those are aesthetic memory; they live and die with the project in `$WORKSPACE/<project>/`.

## 2. Ratify slop tells
Collect `proposed` entries from `criterion/profiles/<owner>/slop-tells.md` and the critique reports. Present to the owner: ratify (flag removed) or reject (delete). One list, one question.

## 3. Convergence check (no ledger, just the smell test)
Did this project reach for any model-default "distinctive" move (the Space-Grotesk / purple-gradient reflex, a generic two-button hero)? If a new model-default slipped through, propose it as a slop-tell (§2). There is no cross-project decisions-log to update — anti-convergence is now structural: every project referenced fresh, so there is no stored look to converge toward.

## 4. Calibration feedback (the rubric learns)
Any place the owner overrode an evaluator verdict → add it as a new exemplar in `criterion/profiles/<owner>/rubric.md` with its contextual reasoning (cheap preference learning).

## 5. Harness fixes
Write `$WORKSPACE/<project>/RETRO.md`: what the harness got wrong (failure | phase/skill | root cause | fix applied), what worked unexpectedly well, pipeline friction. **Apply the fixes now, not later** — edit the responsible skill/agent/script/doctrine in the same session, commit each separately. A retro that only documents is a failed retro.

## 6. Freshness upkeep + disposable-scaffold check
Update `primitives/sources.md` statuses touched this run; note in the relevant `research/` doc anything that contradicted it. If a model upgrade happened, check whether a scaffold component became dead weight (`doctrine/orchestration.md`) and remove it.

## 7. Close
`node scripts/primitives-index.ts` · commit everything · if a meta-loop test run, record results against the success criteria in `$WORKSPACE/<slug>/` (e.g. the project's RETRO.md / run log).
