---
phase: 02-state-externalization
plan: 01
subsystem: testing
tags: [state, clean-test, node, esm, regression-guard, gate-guard]

# Dependency graph
requires:
  - phase: 01-gate
    provides: "gate-guard.mjs with WEBBER_WORKSPACE / WEBBER_CONFIG env seams and fail-loud exit codes (0 idle / 2 unresolvable)"
provides:
  - "engine/verify/clean-test.mjs — deterministic STATE-02 clean-test (RED-first regression guard)"
  - "An automated proof that no in-harness state/ write target remains and that gate enforcement is live"
affects: [02-02 (repoints W1-W5 residuals → turns this test GREEN), retro, distribution]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "RED-first regression test: ships failing against current code, GREEN-able only by the follow-up fix plan"
    - "Static grep over an EXPLICIT LIVE allowlist (never a repo glob) to avoid historical-text false positives"
    - "spawnSync against the real Stop hook with env-seam fixtures to assert live enforcement without mutating real config"

key-files:
  created:
    - engine/verify/clean-test.mjs
  modified: []

key-decisions:
  - "Grep is an explicit LIVE allowlist (9 files), excluding docs/genesis and .planning, because those carry historical/diagnosis text that names the OLD state/ design and would false-positive (RESEARCH Pitfall 1 / threat T-02-01)."
  - "Test written RED-first: assertion 2 fails now on the W1-W5 residuals; assertions 1 and 3 are already GREEN, isolating the failure to the exact thing Plan 02-02 will fix."
  - "Gate-enforcement is proven by reusing gate-guard.mjs via spawnSync (exit 0 idle / exit 2 unresolvable) — no duplication of gate logic."

patterns-established:
  - "Clean-test as the literal STATE-02 contract: delete project state → harness intact + gates enforce + zero in-harness state writes."

requirements-completed: [STATE-02]

# Metrics
duration: 8min
completed: 2026-06-15
---

# Phase 2 Plan 01: Clean-Test (RED) Summary

**Deterministic STATE-02 clean-test that fails RED today on the W1-W5 residual `state/` write targets and will go GREEN once Plan 02-02 repoints those writers — locking state-externalization with an automated regression guard.**

## Performance

- **Duration:** ~8 min
- **Tasks:** 1 (TDD RED)
- **Files modified:** 1 created

## Accomplishments
- Created `engine/verify/clean-test.mjs` with three assertion families: (1) no in-harness `state/` directory, (2) no LIVE instruction file names an in-harness state write target, (3) gate-guard still enforces (exit 0 on clean idle workspace, exit 2 on unresolvable config).
- Confirmed RED for the RIGHT reason: assertion 2 fails on 5 live files (`webber/SKILL.md`, `direction/SKILL.md`, `retro/SKILL.md`, `doctrine/gates.md`, `doctrine/orchestration.md`); assertions 1 and 3 pass — no crash.
- Scoped the BANNED grep to an explicit 9-file LIVE allowlist, documented in the header, excluding `docs/genesis/` and `.planning/` to prevent historical-text false positives.

## Task Commits

1. **Task 1: Write the clean-test (RED) — three assertions** — `4ebd87e` (test)

_RED-first plan: a single `test(...)` commit ships the failing test; the GREEN transition is owned by Plan 02-02's repoints._

## Files Created/Modified
- `engine/verify/clean-test.mjs` — STATE-02 clean-test. Plain-node idiom (no runner): static grep over a LIVE allowlist for residual `state/(PROGRESS|STATE|runs|roadmap)` write targets + spawnSync exit-code assertions against the real `gate-guard.mjs`.

## RED Test Output

```
  ✓ no in-harness state/ directory exists
  ✗ no in-harness state write target in .claude/skills/webber/SKILL.md
  ✗ no in-harness state write target in .claude/skills/direction/SKILL.md
  ✗ no in-harness state write target in .claude/skills/retro/SKILL.md
  ✗ no in-harness state write target in doctrine/gates.md
  ✗ no in-harness state write target in doctrine/orchestration.md
  ✓ no in-harness state write target in doctrine/principles.md
  ✓ no in-harness state write target in README.md
  ✓ no in-harness state write target in .claude/hooks/README.md
  ✓ no in-harness state write target in CLAUDE.md
  ✓ gate-guard exits 0 on a clean idle workspace
  ✓ gate-guard exits 2 on unresolvable config (enforcement is live, not a no-op)

CLEAN TEST: FAIL
EXIT=1
```

The failure is isolated to assertion 2 (residual write targets), which is exactly what Plan 02-02 will remediate. Assertion 1 (no `state/` dir) and assertion 3 (gates enforce) already pass.

## Deviations from Plan

None — plan executed exactly as written.

## No-Regression Check

Existing suite still green (all exit 0): `gate-guard.test.mjs`, `entrypoint-links.test.mjs`, `engine/verify/test.mjs`, `engine/state.test.mjs`. No existing test or production file was modified. Owner's ~13 unrelated working-tree edits and `state/*` deletions were left untouched.

## TDD Gate Compliance

This plan is the RED gate for the phase-level feature. The GREEN gate (`feat`/repoint commit turning the test green) is owned by Plan 02-02. RED commit present: `4ebd87e` (test).

## Self-Check: PASSED
- `engine/verify/clean-test.mjs` — FOUND
- Commit `4ebd87e` — FOUND
