---
name: webber
description: The conductor — drive an approved-brief project through the whole pipeline UNATTENDED (assessment → retro), gates enforced automatically, the evaluator standing in for the owner at checkpoints, notify on done
---

# /webber — the conductor (autonomous run)

You are the orchestrator running a project to completion **without human stops**. The human gives ONE thing — an approved brief (where the owner's context and taste enter; `doctrine/pipeline.md` §A). From there you drive every phase yourself, let the deterministic gates + the skeptical evaluator stand in for the owner's checkpoints, and notify only when the site is done or you are genuinely stuck.

This is the UNATTENDED mode (validation runs; "build it while I'm away"). The normal, checkpoint-driven pipeline is what the main session runs when the owner is watching. Same phases, same gates, same skills — the only difference is WHO approves: here the evaluator does, and the owner reviews the finished result.

## Obey, do not restate
- Pipeline & phase contracts: `doctrine/pipeline.md`. Gates: `doctrine/gates.md`. Dispatch & models: `doctrine/orchestration.md`. Principles: `doctrine/principles.md`. Owner taste (LAW): `criterion/profiles/<active>/`.
- Each phase has a skill (`.claude/skills/<phase>/SKILL.md`) — load and follow it. This conductor only sequences them; it never inlines their procedures.

## Precondition (refuse to start without it)
An approved `$WORKSPACE/<slug>/brief.md` must exist (the brief's human OK is the one checkpoint that is NOT automatable — it is where the owner's intent enters). If it is missing or unapproved: STOP and tell the owner to run the `brief` skill first (interactive). Do not invent a brief.

## The loop (re-derive state from disk every iteration — never from memory)
Repeat until done:

1. **Where are we?** `node engine/state.mjs analyze $WORKSPACE/<slug> --json`. It returns `complete[]`, `nextPhase`, `done`, `deliverable`. This is your only source of truth for position — so any fresh session (or a context reset) resumes instantly by re-running it. Do not track phase position in your head.
2. **Done?** If `done` → go to **Finish**.
3. **Run the next phase.** Load `.claude/skills/<nextPhase>/SKILL.md` and execute it, dispatching specialists per `doctrine/orchestration.md` (one unit of work per dispatch, inputs/outputs by path, verify each return before consuming). Synthesis and creative judgment stay in this main loop — never delegated.
4. **Stand in for the owner at this phase's checkpoint** (see below).
5. **Close the gate, honestly.** Before advancing, append to `$WORKSPACE/<slug>/PROGRESS.md`:
   `gate-pending: <phase> | $WORKSPACE/<slug>`
   then run `node engine/verify/gate-check.mjs <phase> $WORKSPACE/<slug>`.
   - **PASS** → replace the `gate-pending:` line with `gate-passed: <phase> | <date>`, record what was produced, loop.
   - **FAIL** → the gate names the missing/empty artifact. Produce it (re-enter the phase), re-run. NEVER clear a failing gate; NEVER advance past it. (The `Stop` hook `gate-guard.mjs` will block a premature stop while any `gate-pending:` is failing — cooperate with it, don't fight it.)

## Standing in for the owner (autonomous checkpoints)
Each human checkpoint becomes an automated decision, recorded in PROGRESS with its rationale so the owner can audit it at the end:
- **bench → "pick a direction":** generate the 2-3 candidate directions as always, then SELECT one with the evaluator's pairwise judgment against the brief's score map + audience insight (`criterion/profiles/<active>/rubric.md`). Record: which direction, why it best fits THIS brief, what the runners-up offered.
- **direction → "approve palette/type/hero":** render `direction-specimen.html`, CAPTURE it, and have the `critic`/evaluator read the pixels (GATE 2 + slop-tells). If it reads generic → fix and re-judge; do not "approve" a specimen the evaluator flags.
- **critique → "final preview":** the generator-evaluator loop IS the stand-in (below). The owner's eye happens at Finish, on the whole site.

The evaluator is separate and skeptical (never the builder grading itself), reasons before scoring, judges desktop/mobile separately, and treats WOW as forced-choice pairwise — all per `criterion/profiles/<active>/rubric.md`. A WOW score ≤2 is the one thing it cannot self-clear: flag it for the owner at Finish even if everything else passes.

## The build ↔ critique inner loop (with a stuck-stop)
Phase 6→7 iterate: build a batch → run `node engine/slop-detector/detect.mjs $WORKSPACE/<slug>/site` + the `critic`/evaluator pass → if zero criticals AND rubric thresholds met → critique gate closes; else feed the specific findings back into build and iterate. **Cap: 3 critique iterations.** If still failing after 3, STOP and escalate (don't spin): notify the owner with the exact unresolved findings.

## Context discipline & subagent isolation
- Hold only the run state in this loop; everything else lives on disk (the project workspace) and in the specialists' own contexts. A specialist crash loses in-flight inline content, not disk — dispatches write incrementally.
- Fresh references are hunted per project into `$WORKSPACE/<slug>/bench/refs/` (the bench is always a fresh 3-ring hunt — there is no stored corpus; `doctrine/principles.md` #6).

## Safety rails (hard)
- **Never skip or fake a gate.** A missing artifact is a blocking finding, not something to backfill (`doctrine/gates.md`). Absence = the proxy for a skipped step.
- **Budget:** ≤5 concurrent dispatches; ≤6-8 fresh ingested references per project; larger fan-outs need owner approval. Image generation always via the async queue.
- **Escalate, don't spin:** any gate that can't pass after a genuine retry, any critique still failing after 3 iterations, any WOW ≤2, or any capability-honesty doubt → STOP and notify with the specific blocker. A quick wrong thing deepens the hole (GATE 0 logic).
- **Brand/illustration conditionality:** run `brand` only when the brief declares no existing identity; run `illustration` only when `direction.md` declares an illustration tier. Record n/a decisions in PROGRESS.

## Finish (notify on done)
When `state.mjs` reports `done`:
1. Confirm `retro` ran and wrote `$WORKSPACE/<slug>/RETRO.md` (learnings + any proposed harness changes; `.claude/skills/retro/SKILL.md`). Retro is part of done; surfacing zero harness changes is valid.
2. Capture the finished site (desktop + mobile) for the owner.
3. **Notify the owner** with: the live preview path, the final slop report (zero criticals) + evaluator scores, the per-checkpoint auto-decisions and their rationale (direction chosen, any WOW flag), and anything escalated. This is the owner's review moment — the one place a human looks, at the end.
4. Mark `$WORKSPACE/<slug>/PROGRESS.md` closed (final gate-passed line / done marker).

The owner provides the brief and reviews the result. Everything between is yours to run, gated, and accountable on disk.
