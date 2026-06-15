---
phase: 6
slug: hygiene-orphans
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-15
---

# Phase 6 — Validation Strategy

> Final cleanup. De-date widens to primitives/research; image table to one source; orphans removed. Preservation guards content + live links.

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in |
| **Quick run command** | `node engine/verify/clean-test.mjs` |
| **Full suite command** | `node engine/verify/clean-test.mjs && node engine/verify/links-test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs` |
| **Estimated runtime** | ~5 seconds |

*Note: `engine/state.test.mjs` and `engine/verify/test.mjs` stay; `engine/evaluator/test.mjs` is REMOVED with verdict.mjs — drop it from the suite.*

## Sampling Rate
- After each edit: `node engine/verify/clean-test.mjs && node engine/verify/links-test.mjs`
- After the wave: full suite
- Max latency: 5s

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Behavior | Automated Command | Status |
|---------|------|------|-------------|----------|-------------------|--------|
| 6-01-01 | 01 | 0 | HYG-02 | clean-test Assertion 8 WIDENED to primitives/+research (RED now: dated tags present); image-SSOT assertion (RED: brand-prompting dup table); preservation assertion (GREEN, stays green) | `node engine/verify/clean-test.mjs` | ⬜ |
| 6-02-01 | 02 | 1 | HYG-01 | 5 genesis docs archived to docs/genesis/ARCHIVE/ + README; flow-fix kept; links-test stays GREEN | `node engine/verify/links-test.mjs` | ⬜ |
| 6-02-02 | 02 | 1 | HYG-02 | primitives/+research de-dated (strip VERIFIED 2026-/freshness tags, keep content); INDEX generator de-dated not the file; 2026-06-11-foundation.md renamed + referrers updated; brand-prompting image table → pointer to imagery-tiers.md | `node engine/verify/clean-test.mjs` | ⬜ |
| 6-02-03 | 02 | 1 | HYG-03 | verdict.mjs + evaluator/test.mjs + README mention removed; 6 stale .gitkeep removed; genimg.ts left untouched; no harness skill claims to call genimg | `node engine/verify/clean-test.mjs && node engine/verify/links-test.mjs` | ⬜ |

*Status: ⬜ pending · ✅ green · ❌ red*

## Wave 0 Requirements
- [ ] Widen clean-test Assertion 8 (dated-provenance ban) to also scan `primitives/` + `research/` (anchored to provenance form: `VERIFIED \d{4}-`, `freshness sweep`, dated tags) — RED now. Add an IMAGE-SSOT assertion (only imagery-tiers.md holds the routing table; others reference it) — RED on brand-prompting. Add a PRESERVATION assertion (timeless content of primitives/research survives: the WHERE-to-hunt map, the how-to-steal refs) — GREEN now, stays green.

## Manual-Only Verifications
| Behavior | Requirement | Why Manual | Test |
|----------|-------------|------------|------|
| Owner reviews the global `~/CLAUDE.md` gpt-image-1.5 contradiction | HYG-02 | It's the owner's cross-project file, outside this repo — only the owner edits it | Orchestrator FLAGS it in the final summary; owner decides whether to update the global file |

## Validation Sign-Off
- [ ] clean-test green (no dated tags in primitives/research; one image table)
- [ ] links-test green (genesis archive broke nothing; verdict.mjs removal broke nothing)
- [ ] preservation green before AND after de-dating
- [ ] evaluator/test.mjs removed from the suite
- [ ] `nyquist_compliant: true` set

**Approval:** pending
