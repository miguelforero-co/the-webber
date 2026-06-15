---
phase: 02-state-externalization
plan: 02
subsystem: doctrine-skills-refactor
tags: [state, externalization, doctrine, skills, refactor, green]

# Dependency graph
requires:
  - phase: 01-gate
    provides: "gate-guard.mjs reading $WORKSPACE/<slug>/PROGRESS.md; CLAUDE.md session-start on engine/state.mjs analyze"
  - phase: 02-state-externalization
    plan: 01
    provides: "engine/verify/clean-test.mjs — RED-first STATE-02 guard turned GREEN by this plan"
provides:
  - "All in-harness state write instructions repointed to $WORKSPACE/<slug>/PROGRESS.md (W1-W5)"
  - "Doctrine/README state concept refs externalized (C1-C2); dead state/roadmap.md pointer removed; redundant README state/ row removed"
  - "clean-test GREEN — the literal STATE-01 + STATE-02 proof: delete project state → harness intact, gates enforce, zero in-harness state writes remain"
affects: [03-retro (writes learnings to externalized workspace), distribution]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Restore-HEAD / edit / stage-only-my-hunk / restore-working technique to commit exactly one author's hunk in a file the owner had also modified (avoids git add -p hunk-merge when edits are adjacent)"

key-files:
  created:
    - .planning/phases/02-state-externalization/02-02-SUMMARY.md
  modified:
    - .claude/skills/webber/SKILL.md
    - .claude/skills/direction/SKILL.md
    - .claude/skills/retro/SKILL.md
    - doctrine/gates.md
    - doctrine/orchestration.md
    - doctrine/principles.md
    - README.md

key-decisions:
  - "Global state/STATE.md write dropped entirely from the conductor Finish step — there is no global in-harness state file (locked decision); resume derives position via engine/state.mjs analyze."
  - "Dead state/roadmap.md pointer removed from orchestration.md; the re-audit principle survives as prose with no backing file."
  - "README state/ row removed (redundant with the existing $WORKSPACE/<project>/ row) rather than rewritten."
  - "retro/SKILL.md changed by the run-log LOCATION line only (1 insertion / 1 deletion) — content de-accumulation is Phase 3, not touched."

patterns-established:
  - "clean-test as the enforced STATE-01/02 contract: any future reintroduction of an in-harness state/(PROGRESS|STATE|runs|roadmap) write target turns it RED."

requirements-completed: [STATE-01, STATE-03]

# Metrics
duration: 6min
completed: 2026-06-15
---

# Phase 2 Plan 02: State-Writer Repoint (GREEN) Summary

**Repointed the five residual in-harness `state/` write instructions (W1-W5) plus two doctrine/README concept refs (C1-C2) to the externalized `$WORKSPACE/<slug>/PROGRESS.md` model, dropping the global `state/STATE.md` write and the dead `state/roadmap.md` pointer — turning Plan 01's RED clean-test GREEN and completing STATE-01 (STATE-03 already served by the existing `engine/state.mjs analyze --json`).**

## Performance

- **Duration:** ~6 min
- **Tasks:** 2 (both `type=auto`)
- **Files modified:** 7 (3 skills, 3 doctrine, README) — plus the SUMMARY created

## Accomplishments

- **W1** `.claude/skills/webber/SKILL.md` Finish step: now closes `$WORKSPACE/<slug>/PROGRESS.md` (final gate-passed line / done marker); the global `state/STATE.md` write is gone.
- **W2** `.claude/skills/direction/SKILL.md` GATE 2 approval record → `$WORKSPACE/<slug>/PROGRESS.md` (rest of the sentence verbatim).
- **W3** `.claude/skills/retro/SKILL.md` run-log location → `$WORKSPACE/<slug>/` — **exactly one line changed** (numstat 1/1); the write-back content lines (:11,12,22,25,28) were left untouched (Phase 3 scope).
- **W4** `doctrine/gates.md` GATE 5 ledger convention → `$WORKSPACE/<slug>/PROGRESS.md` (re-baselining language preserved).
- **W5** `doctrine/orchestration.md`: dead `state/roadmap.md` pointer removed; re-audit principle kept as prose ("track open re-audit items in the active project's workspace, never in doctrine"). The capability→model table was NOT touched.
- **C1** `doctrine/principles.md` #9: live run-state now declared to live in `$WORKSPACE/<project>/`, never an in-harness `state/` folder; the old "doctrine/ vs state/" phrasing is gone.
- **C2** `README.md`: redundant `state/` row removed; the `$WORKSPACE/<project>/` row remains the documented live-state home.
- **clean-test GREEN** — `node engine/verify/clean-test.mjs` exits 0. STATE-01 + STATE-02 proven.

## Task Commits

1. **Task 1: Repoint the three skill writers (W1, W2, W3)** — `720bc1d` (refactor) — 3 files, 3 insertions / 3 deletions
2. **Task 2: Repoint doctrine + README concept refs (W4, W5, C1, C2) and go GREEN** — `7616f31` (refactor) — 4 files, 3 insertions / 4 deletions

## Files Created/Modified

- `.claude/skills/webber/SKILL.md` — Finish step repointed; global state write dropped.
- `.claude/skills/direction/SKILL.md` — GATE 2 approval record repointed (one line; owner's adjacent edits left unstaged/uncommitted).
- `.claude/skills/retro/SKILL.md` — run-log location only (exactly one line).
- `doctrine/gates.md` — GATE 5 ledger path repointed.
- `doctrine/orchestration.md` — re-audit sentence repointed; dead pointer removed; model table intact.
- `doctrine/principles.md` — principle #9 externalized.
- `README.md` — `state/` row removed.
- `.planning/phases/02-state-externalization/02-02-SUMMARY.md` — this summary.

## GREEN Clean-Test Output

```
  ✓ no in-harness state/ directory exists
  ✓ no in-harness state write target in .claude/skills/webber/SKILL.md
  ✓ no in-harness state write target in .claude/skills/direction/SKILL.md
  ✓ no in-harness state write target in .claude/skills/retro/SKILL.md
  ✓ no in-harness state write target in doctrine/gates.md
  ✓ no in-harness state write target in doctrine/orchestration.md
  ✓ no in-harness state write target in doctrine/principles.md
  ✓ no in-harness state write target in README.md
  ✓ no in-harness state write target in .claude/hooks/README.md
  ✓ no in-harness state write target in CLAUDE.md
  ✓ gate-guard exits 0 on a clean idle workspace
  ✓ gate-guard exits 2 on unresolvable config (enforcement is live, not a no-op)

CLEAN TEST: PASS
```

## No-Regression Check

Full suite green (all exit 0): `engine/verify/clean-test.mjs`, `.claude/hooks/gate-guard.test.mjs`, `.claude/hooks/entrypoint-links.test.mjs`, `engine/verify/test.mjs`, `engine/state.test.mjs`. `engine/state.mjs` was NOT modified (STATE-03 served by the existing `analyze --json`, verified `node engine/state.mjs analyze . --json` exits 0). The capability→model table in `orchestration.md` is unchanged.

## Deviations from Plan

None — plan executed exactly as written. Each of the seven files was repointed per the exact old→new text; the global write was dropped; the dead pointer removed; the README row removed.

## Git Hygiene Note

Three of the seven files (`direction/SKILL.md`, `orchestration.md`, `principles.md`) already carried the owner's uncommitted edits at start. For each, this plan staged ONLY its own repoint hunk (verified `git diff --cached --numstat` = exactly the intended 1/1 per file), leaving the owner's unrelated hunks unstaged in the working tree. Because the owner's edits were adjacent to two repoints (no separating context line for `git add -p` to split on), a restore-HEAD → re-apply-only-my-edit → stage → restore-working technique was used to isolate the author's hunk. No `git add -A`/`-am`; no owner hunk, and none of criterion/primitives/research/scripts, was committed. No file deletions in either commit.

## TDD Gate Compliance

Plan 01 shipped the RED gate (`test(...)` commit `4ebd87e`). This plan is the GREEN gate: the `refactor(...)` repoint commits (`720bc1d`, `7616f31`) turn the clean-test from FAIL to PASS. RED → GREEN sequence satisfied across the two-plan feature.

## Self-Check: PASSED

- All 7 modified files + the SUMMARY — FOUND
- Commit `720bc1d` (Task 1) — FOUND
- Commit `7616f31` (Task 2) — FOUND
