---
phase: 01-gate-repair
plan: 01
subsystem: infra
tags: [hooks, gate-enforcement, node, esm, stop-hook, testing]

# Dependency graph
requires: []
provides:
  - Location-agnostic Stop-hook gate enforcement that resolves $WORKSPACE from webber.config.json (with WEBBER_WORKSPACE / WEBBER_CONFIG test seams) and scans $WORKSPACE/<slug>/PROGRESS.md
  - Deterministic three-way outcome: fail loud (exit 2) on unresolvable config, clean no-op (exit 0) when legitimately idle, block (exit 2) on a failing declared gate
  - Subprocess exit-code test suite (gate-guard.test.mjs) covering all four GATE-01 behaviors
  - Conductor directive repointed from the deleted state/ tree to $WORKSPACE/<slug>/PROGRESS.md
affects: [02-state-externalization, 03-retro, 05-lean]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Test seam via env override (WEBBER_WORKSPACE / WEBBER_CONFIG) to aim a config-resolving hook at synthetic tmp fixtures without mutating real config"
    - "Subprocess (spawnSync) exit-code assertions for a Stop hook that reads no stdin"
    - "Fail-loud-vs-idle distinction: unresolvable config = exit 2, resolved-but-absent location = exit 0"

key-files:
  created:
    - .claude/hooks/gate-guard.test.mjs
  modified:
    - .claude/hooks/gate-guard.mjs
    - .claude/skills/webber/SKILL.md
    - .claude/hooks/README.md

key-decisions:
  - "Implemented locked decision A1 (Option A): repoint directive discovery to $WORKSPACE/<slug>/PROGRESS.md rather than recreate an in-harness state/ dir"
  - "Added a second test seam WEBBER_CONFIG (config-path override) to exercise the fail-loud branch deterministically without touching the real webber.config.json"
  - "Left webber/SKILL.md:58 (Finish-step state/STATE.md + state/PROGRESS-<slug>.md close) untouched — that is Phase 2 STATE-01 scope, not the gate-pending enforcement path"

patterns-established:
  - "Stop hook resolves its scan location from the single canonical config (no hard-coded path to drift), fails loud when unresolvable"
  - "Plain-node synthetic-tmp-fixture test idiom extended to subprocess hooks (mirror of engine/*.test.mjs)"

requirements-completed: [GATE-01]

# Metrics
duration: 4min
completed: 2026-06-15
---

# Phase 1 Plan 1: Gate Enforcement Repair Summary

**Killed the silent `exit(0)`-on-missing-`state/` no-op in the Stop hook by making gate enforcement location-agnostic: it now resolves `$WORKSPACE` from `webber.config.json`, scans each `$WORKSPACE/<slug>/PROGRESS.md` for `gate-pending:` directives, fails loud (exit 2) on unresolvable config, and stays a clean no-op only when legitimately idle.**

## Performance

- **Duration:** ~4 min
- **Started:** 2026-06-15T15:48:47Z
- **Completed:** 2026-06-15T15:52:00Z
- **Tasks:** 2
- **Files modified:** 4 (1 created, 3 modified)

## Accomplishments
- Restored deterministic gate enforcement (GATE-01): the only runtime-wired enforcement hook is no longer a permanent no-op.
- Replaced the in-harness `state/` dependency with `$WORKSPACE/<slug>/PROGRESS.md` discovery (locked decision A1 / Option A) — zero accumulating state recreated inside the harness.
- Added a fail-loud branch so a misconfigured harness (unresolvable `$WORKSPACE`) blocks instead of silently disabling gates, while preserving clean exit 0 for idle / non-Webber Stops (the `*` matcher requirement).
- Authored a TDD subprocess test (RED → GREEN) covering all four GATE-01 behaviors; engine spine tests still pass unchanged.

## Task Commits

Each task was committed atomically:

1. **Task 1: Write the failing GATE-01 hook test (RED)** - `fde79d4` (test)
2. **Task 2: Location-agnostic hook rewrite + directive repoint + README touch (GREEN)** - `344870c` (feat)

**Plan metadata:** (final docs commit — see below)

## Files Created/Modified
- `.claude/hooks/gate-guard.test.mjs` - New subprocess test: spawnSync exit-code assertions for all four GATE-01 behaviors using synthetic tmp `$WORKSPACE` fixtures and the WEBBER_WORKSPACE / WEBBER_CONFIG seams.
- `.claude/hooks/gate-guard.mjs` - Rewritten to resolve `$WORKSPACE` (env seam → config), scan `$WORKSPACE/<slug>/PROGRESS.md`, fail loud on unresolvable config, exit 0 when idle, exit 2 on a failing declared gate. Deleted the `STATE = join(ROOT, "state")` / `if (!existsSync(STATE)) exit(0)` bug. Creates no state.
- `.claude/skills/webber/SKILL.md` - Step-5 `gate-pending:` directive write target repointed from `state/PROGRESS-<slug>.md` to `$WORKSPACE/<slug>/PROGRESS.md`.
- `.claude/hooks/README.md` - Coherence-touched the two scan-location lines (12, 18) to document the new `$WORKSPACE/<slug>/PROGRESS.md` scan and the config/env resolution.

## Decisions Made
- Implemented Option A (locked A1): directive lives with the project in `$WORKSPACE`, where Phase 2 puts everything anyway — neutralizes the hook-reads-in-harness vs gate-check-reads-`$WORKSPACE` contradiction the diagnosis flagged.
- Added `WEBBER_CONFIG` as a second test seam (config-path override) so the fail-loud "config unresolvable" branch (row 1-01-03b) can be exercised deterministically without mutating the real config. This is a test affordance only (consistent with research assumption A2); it does not configure runtime behavior beyond pointing at the canonical config.
- Left `webber/SKILL.md:58` (the Finish step's `state/STATE.md` + `state/PROGRESS-<slug>.md` close) intact — that relocation is Phase 2's STATE-01 scope and is not on the gate-pending enforcement path.

## Deviations from Plan

None - plan executed exactly as written. The `WEBBER_CONFIG` seam was anticipated by the plan/research (the planner asked for "the override seam the hook exposes" for row 1-01-03b and research assumption A2 sanctioned a test affordance); it is a natural realization of the specified contract, not unplanned scope.

## Issues Encountered
None. RED failed as expected against the unfixed hook (active-block and fail-loud assertions red; idle assertions coincidentally green because the old silent exit 0 happens to match idle expectations). After the rewrite, all assertions went green.

## Known Stubs
None.

## Threat Flags
None — the change reduces surface (removes a silent-pass path); no new endpoints, auth paths, or trust-boundary surface introduced. All four threat-register `mitigate` dispositions (T-01-01..T-01-04) are now covered by the test.

## User Setup Required
None - no external service configuration required.

## TDD Gate Compliance
- RED gate: `test(01-01)` commit `fde79d4` (failing test against unfixed hook). ✓
- GREEN gate: `feat(01-01)` commit `344870c` (implementation makes it pass). ✓
- No separate REFACTOR commit needed.

## Next Phase Readiness
- Gate enforcement is deterministic again — every later phase's safety net works.
- Phase 2 (State Externalization, STATE-01) can now finalize `$WORKSPACE/<slug>/` as the run-state home; the gate-pending directive already lives there. The Finish-step `state/STATE.md` write (`webber/SKILL.md:58`) and the `CLAUDE.md` entrypoint (GATE-02, sibling plan 01-02) remain to be addressed.

## Self-Check: PASSED

All created/modified files verified present on disk; both task commits (`fde79d4`, `344870c`) verified in git log.

---
*Phase: 01-gate-repair*
*Completed: 2026-06-15*
