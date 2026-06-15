---
phase: 5
slug: lean-skills-ssot
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-15
---

# Phase 5 — Validation Strategy

> Small surgical phase: 2 dead-link fixes + concentrated dedup. Dominant risk is over-stripping → a preservation proxy guards it.

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in (plain `node <file>.mjs`) |
| **Quick run command** | `node engine/verify/links-test.mjs` |
| **Full suite command** | `node engine/verify/links-test.mjs && node engine/verify/clean-test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs` |
| **Estimated runtime** | ~5 seconds |

## Sampling Rate
- After every edit: `node engine/verify/links-test.mjs`
- After the wave: full suite
- Max feedback latency: 5s

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Behavior | Automated Command | Status |
|---------|------|------|-------------|----------|-------------------|--------|
| 5-01-01 | 01 | 0 | LEAN-02 | links-test RED: scans skills/agents/doctrine/criterion/README/CLAUDE for repo paths, asserts each exists (RED on the 2 library/ leftovers) | `node engine/verify/links-test.mjs` | ⬜ |
| 5-01-02 | 01 | 0 | LEAN-01 | SSOT proxy + preservation proxy: canonical homes hold the fact; each skill retains its distinctive procedure markers (green now, stays green) | `node engine/verify/links-test.mjs` | ⬜ |
| 5-02-01 | 02 | 1 | LEAN-02 | Fix the 2 library/→primitives/ dead links (principles.md, research/README.md) — token only (NOT the gpt-image table, Phase 6) | `node engine/verify/links-test.mjs` | ⬜ |
| 5-02-02 | 02 | 1 | LEAN-01 | bench/SKILL.md + analyst.md: replace restated rings/dimensions/menu with a pointer to pipeline.md §B; brand/SKILL.md mark-gen law → reference criterion/principles | `node engine/verify/links-test.mjs` | ⬜ |

*Status: ⬜ pending · ✅ green · ❌ red*

## Wave 0 Requirements
- [ ] New `engine/verify/links-test.mjs` — generalizes the entrypoint-links idiom repo-wide: extract backtick repo-path tokens from skills/agents/doctrine/criterion/README/CLAUDE.md, `isRepoAnchored` predicate (skip `$WORKSPACE/<slug>` runtime tokens, slash-commands, bare project artifacts like `direction.md`/`style.json`/`analysis.md`, .planning, docs/genesis), assert each exists. RED on the 2 library/ leftovers.
- [ ] SSOT-proxy + preservation-proxy assertions (in links-test or clean-test): canonical homes hold the deduped facts; each skill keeps its distinctive procedure markers.

## Manual-Only Verifications
| Behavior | Requirement | Why Manual | Test |
|----------|-------------|------------|------|
| The thinned skills still read as complete procedures | LEAN-01 | Readability is human judgment | Owner skims bench/brand after dedup — confirms the pointer is clear and no step lost |

## Validation Sign-Off
- [ ] links-test green (zero dead links)
- [ ] Preservation proxy green before AND after dedup
- [ ] No gpt-image table change (Phase 6)
- [ ] `nyquist_compliant: true` set

**Approval:** pending
