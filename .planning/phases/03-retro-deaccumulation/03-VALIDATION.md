---
phase: 3
slug: retro-deaccumulation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-15
---

# Phase 3 — Validation Strategy

> Behavior change to `retro` (and the conductor's Finish step). Proven by extending the clean-test.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in (`node <file>.mjs`, existing engine idiom) |
| **Config file** | none |
| **Quick run command** | `node engine/verify/clean-test.mjs` |
| **Full suite command** | `node engine/verify/clean-test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs` |
| **Estimated runtime** | ~4 seconds |

---

## Sampling Rate

- **After every task commit:** `node engine/verify/clean-test.mjs`
- **After every wave:** full suite
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Behavior | Test Type | Automated Command | Status |
|---------|------|------|-------------|----------|-----------|-------------------|--------|
| 3-01-01 | 01 | 0 | RETRO-01 | clean-test RED: extended assertions fail while retro still write-backs | unit | `node engine/verify/clean-test.mjs` | ⬜ |
| 3-02-01 | 02 | 1 | RETRO-01 | `retro/SKILL.md` has ZERO write/append/promote/edit directives targeting `primitives/`,`criterion/`,`doctrine/`,`research/`; writes to `$WORKSPACE/<slug>/RETRO.md` | unit | `node engine/verify/clean-test.mjs` | ⬜ |
| 3-02-02 | 02 | 1 | RETRO-02 | Improvements captured as a "Proposed harness changes" section in RETRO.md; no auto-apply | unit | `node engine/verify/clean-test.mjs` (grep) | ⬜ |
| 3-02-03 | 02 | 1 | RETRO-02 | BOTH enforcement sites reframed (`retro/SKILL.md` + `webber/SKILL.md:55`): a no-change retro is valid (done = RETRO.md written); `principles.md:25` accumulation clause reconciled | unit | `node engine/verify/clean-test.mjs` (grep) | ⬜ |

*Status: ⬜ pending · ✅ green · ❌ red*

---

## Wave 0 Requirements

- [ ] Extend `engine/verify/clean-test.mjs` with retro-de-accumulation assertions (write-verb-scoped regex so descriptive prose doesn't false-positive). RED against current files.

*Reuse existing suites for regression — do not duplicate.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| A real retro run writes only to the project and proposes (not imposes) harness changes | RETRO-01/02 | Full run can't be unit-tested headlessly | Run a retro on a finished project; confirm RETRO.md gets learnings + a Proposed-changes section, and NO harness file is edited by the run |

*Grep assertions in clean-test are the deterministic proxy.*

---

## Validation Sign-Off

- [ ] All tasks have automated verify or Wave 0 deps
- [ ] No 3 consecutive tasks without automated verify
- [ ] Wave 0 covers the extended clean-test
- [ ] No watch-mode flags
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
