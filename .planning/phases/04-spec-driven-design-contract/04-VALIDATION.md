---
phase: 4
slug: spec-driven-design-contract
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-15
---

# Phase 4 — Validation Strategy

> Editorial reshape of the criterion (LAW). The dominant risk is content loss — so a PRESERVATION test runs alongside the sediment-absence test.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in (`node engine/verify/clean-test.mjs`, existing idiom) |
| **Config file** | none |
| **Quick run command** | `node engine/verify/clean-test.mjs` |
| **Full suite command** | `node engine/verify/clean-test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs` |
| **Estimated runtime** | ~4 seconds |

---

## Sampling Rate

- **After every strip commit:** `node engine/verify/clean-test.mjs` (preservation MUST stay green every time)
- **After the wave:** full suite
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Behavior | Test Type | Automated Command | Status |
|---------|------|------|-------------|----------|-----------|-------------------|--------|
| 4-01-01 | 01 | 0 | SPEC-02 | PRESERVATION test (green now, stays green): every taste-rule identifier from the manifest still present in criterion/ | unit | `node engine/verify/clean-test.mjs` | ⬜ |
| 4-01-02 | 01 | 0 | SPEC-02/03 | SEDIMENT-ABSENCE test (RED now): no provenance/growth-contract patterns in criterion/+doctrine; contract doc exists + referenced from CLAUDE.md | unit | `node engine/verify/clean-test.mjs` | ⬜ |
| 4-02-01 | 02 | 1 | SPEC-02 | De-historicize criterion/ + doctrine (strip dates/`RATIFIED —` provenance/`living document`/`how to add`/`harness run N`; absorb owner WIP, keep rules + why) | unit | `node engine/verify/clean-test.mjs` | ⬜ |
| 4-02-02 | 02 | 1 | SPEC-01 | Criterion reads as active do/don't instruction law (framing/headers), single canonical home, no growth/archive framing | unit | `node engine/verify/clean-test.mjs` (grep) | ⬜ |
| 4-02-03 | 02 | 1 | SPEC-03 | `doctrine/spec-driven-design.md` written (loop / zero-accumulation invariant / criterion-is-law) + one reference in CLAUDE.md invariants block | unit | `node engine/verify/clean-test.mjs` (grep) | ⬜ |

*Status: ⬜ pending · ✅ green · ❌ red*

---

## Wave 0 Requirements

- [ ] Extend `engine/verify/clean-test.mjs` with: (a) a PRESERVATION assertion — every rule identifier in the research Taste-Content Preservation Manifest is still grep-present (green now, must stay green); (b) a SEDIMENT-ABSENCE assertion scoped to criterion/+doctrine (RED now) anchored to the provenance FORM (`RATIFIED —`/`(ratified —`/`Proven \d{4}-`/`living document`/`How to add`/`harness run \d`), NEVER the bare word "ratified" (concept noun must survive); (c) contract-doc-exists + referenced-from-CLAUDE.md assertion.

*Reuse existing suites for regression.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| The reshaped criterion still captures the owner's taste faithfully | SPEC-01/02 | Taste fidelity is a human judgment | Owner reviews the before/after diff of criterion/ — confirms no rule lost, framing reads as law |

*The preservation grep is the deterministic proxy; final fidelity is the owner's eye.*

---

## Validation Sign-Off

- [ ] PRESERVATION test green before AND after every strip
- [ ] SEDIMENT-ABSENCE test green at phase end
- [ ] Contract doc exists + referenced from CLAUDE.md
- [ ] Regex anchored to provenance form (no false-positive on concept nouns)
- [ ] `nyquist_compliant: true` set

**Approval:** pending
