---
phase: 1
slug: gate-repair
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-15
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in (plain `node <file>.test.mjs`, synthetic tmp fixtures — the existing `engine/*` idiom) |
| **Config file** | none — tests are self-contained `.test.mjs` files |
| **Quick run command** | `node .claude/hooks/gate-guard.test.mjs` |
| **Full suite command** | `node engine/verify/test.mjs && node engine/state.test.mjs && node .claude/hooks/gate-guard.test.mjs` |
| **Estimated runtime** | ~3 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node .claude/hooks/gate-guard.test.mjs`
- **After every plan wave:** Run the full suite command above
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | GATE-01 | — | Active project + unmet gate → block (exit 2) | unit | `node .claude/hooks/gate-guard.test.mjs` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | GATE-01 | — | Gate satisfied → allow stop (exit 0) | unit | `node .claude/hooks/gate-guard.test.mjs` | ❌ W0 | ⬜ pending |
| 1-01-03 | 01 | 1 | GATE-01 | — | State location absent → no silent pass (deterministic, never blind exit 0) | unit | `node .claude/hooks/gate-guard.test.mjs` | ❌ W0 | ⬜ pending |
| 1-01-04 | 01 | 1 | GATE-01 | — | Idle / non-Webber Stop (no active project) → clean exit 0, no false-block | unit | `node .claude/hooks/gate-guard.test.mjs` | ❌ W0 | ⬜ pending |
| 1-02-01 | 02 | 1 | GATE-02 | — | Every path referenced in CLAUDE.md session-start exists; zero `state/` dead refs | unit | `node .claude/hooks/entrypoint-links.test.mjs` (or grep-based check) | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `.claude/hooks/gate-guard.test.mjs` — exit-code assertions for the four GATE-01 behaviors (spawnSync the hook with synthetic `$WORKSPACE` tmp fixtures)
- [ ] `.claude/hooks/entrypoint-links.test.mjs` — assert every path referenced in CLAUDE.md session-start resolves (or a grep-based link check if a full test is overkill)

*Existing infrastructure (`engine/verify/test.mjs`, `engine/state.test.mjs`) covers the gate-check logic that must not regress — reuse, do not duplicate.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| A real fresh Claude Code session loads CLAUDE.md cleanly | GATE-02 | Full session boot can't be unit-tested headlessly | Open a new session in the repo; confirm session-start reads only existing files, no error on the deleted `state/` tree |

*All other phase behaviors have automated verification.*

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
