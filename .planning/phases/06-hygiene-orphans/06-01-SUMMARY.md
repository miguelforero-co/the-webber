---
phase: 06-hygiene-orphans
plan: 01
subsystem: testing
tags: [clean-test, static-grep, de-date, image-ssot, preservation, hyg-02, red-first]

# Dependency graph
requires:
  - phase: 04-spec-driven-design-contract
    provides: clean-test Assertions 7-9 idiom (PRESERVATION + sediment-ABSENCE), the provenance-form collision-guard discipline
provides:
  - Executable, deterministic HYG-02 contract locked BEFORE the de-date edits
  - Widened dated-provenance ban over primitives/ + research/ (RED-first)
  - Image-SSOT assertion (brand-prompting must point to imagery-tiers.md, never restate gpt-image-1.5) (RED-first)
  - Preservation net (anti-over-strip) for primitives/research timeless content (GREEN, must stay green)
affects: [06-02 de-date/archive/orphan plan — turns the new RED assertions GREEN and must keep preservation GREEN]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "RED-first static-grep contract: lock the verification gap as a failing assertion before the fix lands"
    - "Provenance-FORM-anchored regexes (collision guard) — ban the tag/route form, never the concept word/explanation"
    - "Explicit file-list corpus, never a repo glob — excludes .planning/ + docs/genesis/ to avoid false-positives"

key-files:
  created:
    - .planning/phases/06-hygiene-orphans/06-01-SUMMARY.md
  modified:
    - engine/verify/clean-test.mjs

key-decisions:
  - "HYG-02 NOT marked complete: this RED-first plan only locks the executable contract; the requirement is met when 06-02 strips the tags and turns the suite GREEN."
  - "sources.md preservation marker = the verbatim heading 'Miguel's source list' (the timeless WHERE-to-hunt map), grep-stable and unmistakably timeless."
  - "Bare \\d{4}-\\d{2}-\\d{2} sediment check kept un-narrowed: 06-RESEARCH §2 + a fresh grep audit confirmed every YYYY-MM-DD hit in the corpus is a 2026 run-date (or the 2026-05-21 version-date slated for de-date), never a timeless version string."

patterns-established:
  - "Phase 6 corpus is an EXPLICIT primitives/+research/ file list (T-06-01 mitigation); 06-02 must rename research/2026-06-11-foundation.md -> foundation.md and update the entry in the SAME change."
  - "Image-SSOT collision guard: ROUTING-form ban (transparent…gpt-image-1.5 on one line) + positive check that the 'gpt-image-1.5 unavailable' EXPLANATION in imagery-tiers.md survives (T-06-03 mitigation)."

# Metrics
metrics:
  duration_min: 9
  completed: 2026-06-15
  tasks: 1
  files: 1
---

# Phase 6 Plan 01: Widen clean-test to primitives/research (HYG-02 RED-first) Summary

Extended `engine/verify/clean-test.mjs` with a Phase-6 (HYG-02) section that locks three executable contracts BEFORE Plan 06-02's de-date edits run: a widened dated-provenance ban over `primitives/` + `research/`, an image-SSOT assertion (brand-prompting must point to `imagery-tiers.md`, never restate the `gpt-image-1.5` transparency route), and a preservation net (anti-over-strip) for the timeless content. RED-first: the suite now fails on exactly the new sediment + route checks and passes on preservation + all prior Assertions 1-9.

## What Was Built

A new clearly-commented **"Phase 6 — Hygiene & Orphans (HYG-02)"** block appended after Assertion 9 (before the final `console.log`). Assertions 1-9 were left byte-for-byte intact.

**(A) Widened dated-provenance ban.** A `PRIM_RESEARCH` corpus reads 9 explicit primitives/research files (NOT a glob) and asserts the provenance FORM is absent:
- `no VERIFIED-YYYY tag` — `!/VERIFIED\s+\d{4}-/i`
- `no freshness-sweep run tag` — `!/freshness sweep\s+\d{4}-/i`
- `no dated run-provenance` — `!/\d{4}-\d{2}-\d{2}/`
- `no run-name retro tag` — `!/\((?:dental-kids|cafe-la-pepita|streetwear-store|cifra|lukas)[^)]*\)/i`
- `no 'Origin: …retro' provenance` — `!/Origin:[^.\n]*retro/i`

**(B) Image-SSOT assertion.** Reads `research/brand-prompting.md`:
- `brand-prompting routes transparency via a pointer, not gpt-image-1.5` — `!/transparent[^\n]*gpt-image-1\.5/i` (ROUTING-form ban, collision-guarded)
- `brand-prompting points image routing to imagery-tiers.md` — `/imagery-tiers\.md/`
- `imagery-tiers keeps the gpt-image-1.5-unavailable explanation` — positive check the legitimate explanation survives (GREEN now, stays green)

**(C) Preservation (anti-over-strip).** Verbatim `.includes()` checks that must survive 06-02:
- imagery-tiers.md: `birefnet`, `Nano Banana`, `flood-fill`
- brand-prompting.md: `T-1`, `T-7`
- sources.md: `Miguel's source list` (the WHERE-to-hunt map heading)

## RED-First Result (verified live)

`node engine/verify/clean-test.mjs` → `CLEAN TEST: FAIL`, `exit=1`. The ✗ lines are EXACTLY the new ones:

```
  ✗ no VERIFIED-YYYY tag in primitives/research
  ✗ no freshness-sweep run tag in primitives/research
  ✗ no dated run-provenance in primitives/research
  ✗ no run-name retro tag in primitives/research
  ✗ no 'Origin: …retro' provenance in primitives/research
  ✗ brand-prompting routes transparency via a pointer, not gpt-image-1.5
  ✗ brand-prompting points image routing to imagery-tiers.md
```

GREEN (the safety net + collision-guard, all ✓): `imagery-tiers keeps the gpt-image-1.5-unavailable explanation`, `birefnet`, `Nano Banana`, `flood-fill`, `T-1`, `T-7`, `Miguel's source list`. Assertions 1-9 (Phases 2-4) all still ✓ — no regression.

## Deviations from Plan

None — plan executed exactly as written. The bare `\d{4}-\d{2}-\d{2}` check (the one the plan flagged for possible narrowing) was confirmed safe via a fresh grep audit: every YYYY-MM-DD hit across the 9 corpus files is a 2026 run-date or the `2026-05-21` version-date already slated for de-date — no timeless version string would false-RED. Left un-narrowed per the plan's instruction to confirm-then-keep.

## Authentication Gates

None.

## Requirement Status (HYG-02)

HYG-02 is NOT marked complete by this plan. This is the RED-first contract only; HYG-02 ("reference material timeless, ONE correct image table") is satisfied when Plan 06-02 strips the dated tags and collapses the brand-prompting table, turning these assertions GREEN. Marking it now would be premature.

## Notes for Plan 06-02

- 06-02 renames `research/2026-06-11-foundation.md` → `research/foundation.md`. It MUST update the filename in the `PRIM_RESEARCH` array in `clean-test.mjs` in the SAME change as the rename (a comment in the file flags this).
- After 06-02's strips, re-run `node engine/verify/clean-test.mjs` — all 7 new RED checks should flip GREEN and the 7 preservation/collision-guard checks must STAY GREEN (over-strip safety net).

## Self-Check: PASSED

- `engine/verify/clean-test.mjs` — FOUND (modified, committed)
- `.planning/phases/06-hygiene-orphans/06-01-SUMMARY.md` — FOUND
- Commit `a51aaad` — FOUND in git log
- `grep -c primitives/sources.md` = 2 (>= 1) ✓
- `grep -c imagery-tiers` = 12 (>= 1) ✓
