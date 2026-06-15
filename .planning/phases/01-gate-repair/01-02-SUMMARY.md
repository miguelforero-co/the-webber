---
phase: 01-gate-repair
plan: 02
subsystem: docs
tags: [entrypoint, docs, link-integrity, node, gate-02]

# Dependency graph
requires:
  - 01-01 ($WORKSPACE/<slug>/PROGRESS.md as the live directive home; engine/state.mjs as the conductor's source of truth)
provides:
  - Truthful CLAUDE.md session-start with zero references to the deleted state/ tree
  - Session-start repointed at the live analyzer (node engine/state.mjs analyze $WORKSPACE/<slug>)
  - Deterministic link-existence guard (.claude/hooks/entrypoint-links.test.mjs) that fails if any state/ ref or non-existent path reappears in the session-start block
affects: [02-state-externalization, 04-spec, 05-lean]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Section-bounded static doc assertion: scan only the '## Session start' block (heading to next '## ') so the guard never flags Phase-5-scoped dead links elsewhere in the file"
    - "Path-word extraction from backtick command tokens: split on whitespace, validate only path-shaped words, skip $WORKSPACE runtime tokens, /slash-commands, and bare command names/flags"

key-files:
  created:
    - .claude/hooks/entrypoint-links.test.mjs
  modified:
    - CLAUDE.md

key-decisions:
  - "Implemented the locked GATE-02 fix (Option from 01-RESEARCH 'The GATE-02 Fix'): hand-edit ONLY lines 6 and 8 to point at node engine/state.mjs analyze $WORKSPACE/<slug>; lines 7/9 and the entire invariants/hard-rules block left verbatim"
  - "Bounded the link guard to the session-start section only — the ~13 other state//library/ dead refs across the repo are Phase 5's LEAN-02 sweep, deliberately out of scope"
  - "Excluded the /webber slash-command and bare command names (node, --json) from path validation so the guard checks only real repo paths"

patterns-established:
  - "Entrypoint integrity is now machine-guarded: a reintroduced state/ ref or dangling path in CLAUDE.md session-start turns the test red (mitigates T-01-06 misdirection and T-01-07 silent doc rot)"

requirements-completed: [GATE-02]

# Metrics
duration: 3min
completed: 2026-06-15
---

# Phase 1 Plan 2: Entrypoint Integrity (GATE-02) Summary

**Made CLAUDE.md's session-start truthful with a two-line hand-edit — replacing the dead `state/STATE.md` / `state/PROGRESS-<project>.md` references with the live source of truth (`node engine/state.mjs analyze $WORKSPACE/<slug>`) — and added a deterministic link-existence guard that fails if any `state/` reference or non-existent path ever reappears in the session-start block.**

## Performance

- **Duration:** ~3 min
- **Started:** 2026-06-15T15:54:55Z
- **Completed:** 2026-06-15T15:57:51Z
- **Tasks:** 2
- **Files modified:** 2 (1 created, 1 modified)

## Accomplishments
- Restored entrypoint integrity (GATE-02): a fresh or resuming session no longer loads CLAUDE.md into two dead references to the deleted `state/` tree.
- Repointed session-start steps 1 and 3 at the analyzer the conductor already uses (`engine/state.mjs analyze $WORKSPACE/<slug>` — verified present), coherent with 01-01's `$WORKSPACE/<slug>/PROGRESS.md` relocation and Phase 2's per-project direction.
- Added `.claude/hooks/entrypoint-links.test.mjs` — a deterministic guard asserting (a) zero `state/` refs in the session-start block and (b) every backtick repo path in that block resolves on disk. Red against the old dead refs, green after the fix.
- Verified no regression: sibling `gate-guard.test.mjs` and the engine spine (`gate-check`, `state` analyzer) all still pass.

## Task Commits

Each task was committed atomically (only this plan's files; the owner's unrelated pending changes were left untouched):

1. **Task 1: Write the failing entrypoint link-existence guard (RED)** - `a01cf06` (test)
2. **Task 2: Hand-edit CLAUDE.md session-start to the live analyzer (GREEN)** - `4ce12f1` (feat)

**Plan metadata:** final docs commit — see below.

## Files Created/Modified
- `.claude/hooks/entrypoint-links.test.mjs` - New plain-node guard (mirrors the `engine/*.test.mjs` idiom): bounds the scan to the `## Session start` section, asserts no `state/` regex match, and for each backtick-quoted path word asserts `existsSync`. Skips `$WORKSPACE/<slug>` runtime tokens, the `/webber` slash-command, and bare command names (`node`, `--json`).
- `CLAUDE.md` - Lines 6 and 8 of the session-start list hand-edited to derive standing from disk via `node engine/state.mjs analyze $WORKSPACE/<slug>` (and `--json` on resume). Lines 7, 9, and the invariants/hard-rules block are byte-for-byte unchanged.

## Decisions Made
- Hand-edited ONLY lines 6 and 8 (per the SCOPE GUARDRAIL: CLAUDE.md is a deliberately-edited spec file, never regenerated). Asserted via grep that "The invariants", "doctrine/pipeline.md", and "starting at brief" all survive intact.
- Bounded the link guard strictly to the session-start section so it does not flag the Phase-5-scoped dead refs (`doctrine/gates.md`, `doctrine/orchestration.md`, etc.) that LEAN-02 will sweep — keeping Phase 1 surgical.
- Treated `/webber` and bare command words as non-paths so the existence check validates only real repo files; `$WORKSPACE/<slug>` is correctly skipped as runtime-resolved.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Test tokenizer mishandled multi-word backtick command tokens**
- **Found during:** Task 2 (first GREEN run)
- **Issue:** The Task-1 tokenizer reduced a whole-command backtick token (`` `node engine/state.mjs analyze $WORKSPACE/<slug>` ``) to its first word by stripping everything after the first space, yielding the bogus path `node` and a false failure. This only surfaced once the fix introduced a command-style token into session-start (the original dead refs were bare paths, so RED was correct and the bug was latent).
- **Fix:** Reworked path extraction to split each backtick token on whitespace and validate only the path-shaped words (containing `/` or ending `.md`), skipping `$WORKSPACE`-rooted words, `/slash-commands`, and bare command names/flags.
- **Files modified:** `.claude/hooks/entrypoint-links.test.mjs`
- **Commit:** `4ce12f1`
- **Verification:** Confirmed the refined test is still RED against the original (pre-fix) CLAUDE.md (catches `state/STATE.md` and `state/PROGRESS-`) and GREEN against the fixed file — so it remains a genuine guard, not a weakened one.

Note: the slash-command exclusion (`/webber`) was added during Task 1 before its commit — `/webber` (line 9, an unchanged kept line) is a Claude slash-command, not a repo path; excluding it was necessary for the test to be satisfiable by the legitimate fix without touching line 9.

## Issues Encountered
None beyond the auto-fixed tokenizer bug above. RED failed as expected against the unfixed entrypoint; GREEN passed after the two-line edit.

## Known Stubs
None.

## Threat Flags
None — the change is a documentation correctness fix plus a static guard; it removes a misdirection surface (dead refs) rather than adding any. The two `mitigate` dispositions in the plan's threat register are now covered:
- T-01-06 (misdirection via dead refs): session-start points only at existing paths; the guard fails CI if a `state/` ref or non-existent path reappears.
- T-01-07 (silent doc rot): the deterministic link-existence test guards the session-start block on every run.

## User Setup Required
None - no external service configuration required.

## Manual Verification (owner)
Per 01-VALIDATION.md Manual-Only Verifications: open a real fresh session and confirm CLAUDE.md boots with no error on the deleted `state/` tree. The automated guard (`node .claude/hooks/entrypoint-links.test.mjs` → exit 0) is the deterministic proxy.

## TDD Gate Compliance
This plan is `type: execute` (not `type: tdd`), but it followed a test-first sequence:
- RED gate: `test(01-02)` commit `a01cf06` (failing guard against the unfixed CLAUDE.md). ✓
- GREEN gate: `feat(01-02)` commit `4ce12f1` (the two-line edit makes it pass). ✓
- No separate REFACTOR commit needed.

## Next Phase Readiness
- Phase 1 (Gate Repair) is now complete: GATE-01 (01-01) restored deterministic enforcement; GATE-02 (this plan) restored entrypoint integrity. The safety net is whole again.
- Phase 2 (State Externalization, STATE-01) can finalize `$WORKSPACE/<slug>/` as the run-state home; the entrypoint already points there via the analyzer.
- Phase 5 (LEAN-02) still owns the broader `state/`/`library/` dead-link sweep across doctrine and the remaining skills — explicitly out of scope here.

## Self-Check: PASSED

All created/modified files verified present on disk; both task commits (`a01cf06`, `4ce12f1`) verified in git log.

---
*Phase: 01-gate-repair*
*Completed: 2026-06-15*
