---
phase: 2
slug: state-externalization
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-15
---

# Phase 2 — Validation Strategy

> Per-phase validation contract. Phase 2 is documentation-correctness + one new clean-test.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in (`node <file>.test.mjs` / `node <file>.mjs`, synthetic tmp fixtures — existing engine idiom) |
| **Config file** | none |
| **Quick run command** | `node engine/verify/clean-test.mjs` |
| **Full suite command** | `node engine/verify/clean-test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs` |
| **Estimated runtime** | ~4 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node engine/verify/clean-test.mjs`
- **After every plan wave:** Run the full suite command
- **Before verification:** Full suite must be green
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------------|-----------|-------------------|-------------|--------|
| 2-01-01 | 01 | 1 | STATE-02 | clean-test RED: fails while residual in-harness state writes exist | unit | `node engine/verify/clean-test.mjs` | ❌ W0 | ⬜ pending |
| 2-01-02 | 01 | 1 | STATE-01 | No live skill/doctrine/README/hook names an in-harness state write target (`state/PROGRESS`, `state/STATE`, `state/runs`, `state/roadmap`) — excl. docs/genesis | unit | `node engine/verify/clean-test.mjs` | ❌ W0 | ⬜ pending |
| 2-01-03 | 01 | 1 | STATE-02 | No `state/` dir in harness; gate-guard exits 0 on clean idle workspace, exits 2 on unresolvable config | unit | `node engine/verify/clean-test.mjs` | ❌ W0 | ⬜ pending |
| 2-02-01 | 02 | 1 | STATE-01 | The 5 writers repointed to `$WORKSPACE/<slug>/PROGRESS.md`; global `state/STATE.md` write dropped | unit | `node engine/verify/clean-test.mjs` (grep assertions) | ❌ W0 | ⬜ pending |
| 2-02-02 | 02 | 1 | STATE-03 | Resume path uses `engine/state.mjs analyze $WORKSPACE/<slug> [--json]`; no global state file referenced | unit | `node engine/verify/clean-test.mjs` + `node engine/state.mjs analyze --help`/json smoke | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `engine/verify/clean-test.mjs` — the clean-test: asserts (a) no `state/` dir, (b) no live file (skills/doctrine/README/hooks, excl. `docs/genesis/`) names an in-harness state write target, (c) gate-guard exits 0 on a clean idle workspace and 2 on unresolvable config. This is the literal proof of STATE-02.

*Existing infrastructure (`gate-guard.test.mjs`, `entrypoint-links.test.mjs`, `engine/*`) is reused for regression — do not duplicate.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| A real resuming session derives position from `$WORKSPACE/<slug>` | STATE-03 | Full session boot can't be unit-tested headlessly | Open a session in a project that has a `$WORKSPACE/<slug>/PROGRESS.md`; confirm it resumes from the analyzer, not an in-harness file |

*All other phase behaviors have automated verification via the clean-test.*

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers the clean-test
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
