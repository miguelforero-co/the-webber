---
name: retro
description: Use after checkpoint 3 passes (or a project ships), to capture what the run taught and propose (not apply) any harness improvements — learnings live with the project
---

# Retro — capture the run's learnings (the harness changes only by deliberate owner edit)

**ENFORCEMENT: retro runs as part of done.** Checkpoint 3 approval triggers retro immediately, same session. Completion test (blocking): retro is done when `$WORKSPACE/<slug>/RETRO.md` is written (learnings + any proposals). A retro that surfaces zero harness changes is a valid, successful retro. **Forbidden:** promoting aesthetic findings (palettes, type pairings, hero looks) into the organism — that re-accumulates the exact bias the harness deliberately removed (`docs/genesis/flow-fix-no-library-bias.md`). Aesthetic learning stays in the project; only neutral HOW and owner-taste primitives ever belong harness-side, and a run never puts them there.

## 1. Capture process learnings (HOW only — never aesthetic memory)
- Record **aesthetically-neutral process learnings** IN `RETRO.md`: a reusable technique (how to build/steal a kind of effect), a tool/pipeline gotcha, an image-generation fix. The test: does it tell a future project HOW to steal or WHAT to avoid (a candidate harness learning), or does it record a specific look we liked (project-only — that would bias)? If a learning is reusable harness-wide, list it under "Proposed harness changes" — a run never creates a file in the harness `primitives/` folder.
- A new slop-tell candidate discovered this run → note it under "Proposed harness changes" in `RETRO.md`. The owner deliberately ratifies a candidate into the `slop-tells.md` blocklist out of band.
- Do NOT create a corpus of "palettes / pairings / heroes that worked." Those are aesthetic memory; they live and die with the project in `$WORKSPACE/<project>/`.

## 2. Surface slop-tell candidates
Collect candidate tells from the critique reports and from this run's observations. Surface them to the owner as proposals (in `RETRO.md`'s proposal section) — ratify (the owner removes the flag in their own edit) or reject. One list, one question. The run itself makes no change to the `slop-tells.md` blocklist.

## 3. Convergence check (no ledger, just the smell test)
Did this project reach for any model-default "distinctive" move (the Space-Grotesk / purple-gradient reflex, a generic two-button hero)? If a new model-default slipped through, route it to `RETRO.md`'s proposal section as a candidate slop-tell. There is no cross-project decisions-log to update — anti-convergence is now structural: every project referenced fresh, so there is no stored look to converge toward.

## 4. Calibration feedback (the rubric learns by owner edit)
Any place the owner overrode an evaluator verdict → note the override (with its contextual reasoning) under "Proposed harness changes". The owner deliberately adds the rubric exemplar; the run records the override, it does not change the rubric.

## 5. Harness fixes (proposed, not applied)
Write `$WORKSPACE/<project>/RETRO.md`: what the harness got wrong (failure | phase/skill | root cause | proposed fix), what worked unexpectedly well, pipeline friction. Capture each fix as a proposal in the section below; the owner applies harness edits deliberately, out of band. Documenting IS the success condition — a retro that only documents is a complete, valid retro.

### Proposed harness changes (owner-review — NOT auto-applied)
Embed this section in `RETRO.md`:

```markdown
## Proposed harness changes (owner-review — NOT auto-applied)
> Optional. Zero proposals is a valid, successful retro. The owner edits the
> spec deliberately, out of band; a run never mutates the harness.

- **What:** <the change> · **Where:** <file/section> · **Why:** <evidence from this run>
```

## 6. Freshness upkeep + disposable-scaffold check
If a source's status changed or a `research/` finding was contradicted this run, note it under "Proposed harness changes" in `RETRO.md` (the run does not touch the source map or research docs). If a model upgrade happened and a scaffold component became dead weight (`doctrine/orchestration.md`), propose removing it under the same section.

## 7. Close
Commit everything in the project workspace · if a meta-loop test run, record results against the success criteria in `$WORKSPACE/<slug>/` (e.g. the project's RETRO.md / run log).
