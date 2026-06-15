---
phase: 04-spec-driven-design-contract
plan: 01
subsystem: testing
tags: [clean-test, verification, regex, de-historicization, spec-driven-design, node]

# Dependency graph
requires:
  - phase: 02-state-externalization
    provides: "engine/verify/clean-test.mjs — the RED-first static-grep idiom (check(name, cond) + explicit allowlist, no repo glob) that Assertions 7-9 extend"
  - phase: 03-retro-deaccumulation
    provides: "Assertions 4-6 (retro/webber/principles de-accumulation) that must keep passing; the zero-accumulation invariant the Phase-4 contract names"
provides:
  - "Assertion 7 (SPEC-01/guardrail): executable content-PRESERVATION net — every taste-rule identifier from the Preservation Manifest is grep-asserted GREEN; must stay green through every 04-02 strip"
  - "Assertion 8 (SPEC-02): sediment-ABSENCE over an explicit criterion/+doctrine corpus, every regex anchored to the provenance FORM (concept-noun safe), RED until 04-02 strips"
  - "Assertion 9 (SPEC-03): contract-doc exists + CLAUDE.md references it + zero-accumulation invariant stated, RED until 04-02 writes the contract"
affects: [04-02, phase-4-de-historicization, phase-4-verify]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "RED-first executable spec: write the assertion before the edit; preservation is GREEN-now and pinned, sediment+contract are RED-now and go GREEN as 04-02 lands"
    - "Provenance-form anchoring: ban the TAG form (RATIFIED —, (ratified —, RATIFIED instance (, Proven YYYY-, owner-approved YYYY) never the bare word, so concept nouns (ratified tell / a ratified) survive"

key-files:
  created:
    - .planning/phases/04-spec-driven-design-contract/04-01-SUMMARY.md
  modified:
    - engine/verify/clean-test.mjs

key-decisions:
  - "Adjusted 6 KEEP_TELLS identifiers to the LIVE heading casing (Split hero, Three identical feature cards, Generic centered hero, Ghosting text scrim, Hover scale(1.05), Redundant decorative line) because JS .includes() is case-sensitive — the research list used lowercase; goal was GREEN-now, so identifiers track the live substring"
  - "Bullet-count floor kept at >=49 against the live 51-line file (margin of 2) — GREEN now, goes RED if a rule line is deleted"
  - "Scoped Assertion 8 to an explicit criterion/+doctrine file list (gates/pipeline excluded per RESEARCH A1, already date-clean) — never a repo glob; .planning/docs-genesis/research/primitives excluded to avoid migration-diagnosis false-positives"

patterns-established:
  - "Executable preservation safety-net: a strip plan re-runs clean-test after every hunk; preservation lines failing = a real rule was deleted"
  - "Collision-guard verification: prove via node that every sediment regex matches the live tag forms AND that the concept nouns do NOT match in isolation, before committing"

requirements-completed: [SPEC-01, SPEC-02, SPEC-03]

# Metrics
duration: 18min
completed: 2026-06-15
---

# Phase 4 Plan 01: SPEC clean-test assertions Summary

**Made "history gone AND content kept" executable BEFORE any criterion/doctrine edit: clean-test now carries a GREEN-now content-PRESERVATION net plus RED-now sediment-absence and contract assertions — the de-historicization in 04-02 runs against a live tripwire.**

## Performance

- **Duration:** 18 min
- **Started:** 2026-06-15 (Phase 04 execution)
- **Completed:** 2026-06-15
- **Tasks:** 2 of 2
- **Files modified:** 1 (engine/verify/clean-test.mjs)

## Accomplishments

- **Assertion 7 — content PRESERVATION (GREEN now, the safety net).** Greps 16 slop-tell identifiers, 8 criterion-law identifiers, 5 case names, and a `>=49` bullet-count floor against the live (pre-strip, owner-WIP-included) criterion files. All 30 lines print ✓. This is the guardrail 04-02 re-runs after every strip — if a strip deletes a real rule (not just its dated provenance), this goes RED.
- **Assertion 8 — sediment ABSENCE (RED now, right reason).** 11 checks over an explicit `criterion/profiles/miguel/*.md + doctrine/{principles,orchestration}.md` corpus (no repo glob). Every regex is anchored to the provenance FORM: `RATIFIED\s+(instance\s*\(|—|-)`, `\(proposed\s+—`, `\(ratified\s+—`, `living (document|blocklist)`, `how to add`, `add the case here`, `harness run \d`, `Proven \d{4}-`, ISO date, `<!-- ingested`, `owner-approved \d{4}`. All 11 print ✗ because the dated sediment is still live.
- **Assertion 9 — contract (RED now, right reason).** `existsSync(doctrine/spec-driven-design.md)` + `CLAUDE.md` references it + the contract states the zero-accumulation invariant. All 3 print ✗ (neither file/link exists yet).
- **No regression:** Assertions 1-6 (STATE/RETRO) all still print ✓. Exit code 1 (RED-first) as designed.

## Collision-Guard Verification (the #1 trap)

Before committing, proved via `node` against the live SPEC corpus that:
- Every sediment regex MATCHES a genuine provenance tag (`RATIFIED —`, `(proposed —`, `(RATIFIED —`, `Living Blocklist`, `How to add`, `add the case here`, `harness run 4`, `Proven 2026-06-14`, `2026-06-11`, `<!-- ingested`, `owner-approved 2026`) → all sediment checks correctly RED.
- The CONCEPT NOUNS that MUST survive (`a ratified slop-tell`, `ratified tell`, `ratified ones`, `ratified tells`, `a ratified`) are NOT matched by any provenance regex in isolation → preservation is never threatened by the sediment bans.
- No ASCII-hyphen `RATIFIED -` benign form exists (all live matches are em-dash / `instance (`), so the `-` alternative in the first regex introduces no false-positive.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] KEEP_TELLS casing corrected to the live substring**
- **Found during:** Task 1 verification
- **Issue:** The research's `KEEP_TELLS` list used lowercase ("split hero", "three identical feature cards", "generic centered hero", "ghosting text scrim", "hover scale(1.05)", "redundant decorative line") but JS `String.includes()` is case-sensitive and the live slop-tells.md headings capitalise the first word ("Split hero", "Three identical feature cards", etc.). Using the research casing verbatim would have produced 6 FALSE ✗ preservation failures — a broken safety net.
- **Fix:** Adjusted those 6 identifiers to the live casing (the plan explicitly permits this: "adjust the identifier to match the LIVE substring — the goal is GREEN-now"). The remaining identifiers were already exact substrings.
- **Files modified:** engine/verify/clean-test.mjs
- **Commit:** a7f586c

(No other deviations — Assertions 8 and 9 implemented exactly as the research/plan specified, RED-first by design.)

## Known Stubs

None. The RED ✗ states of Assertions 8 and 9 are the intended RED-first contract, not stubs — they go GREEN when 04-02 strips the sediment and writes `doctrine/spec-driven-design.md` + the CLAUDE.md link.

## Verification

```
node engine/verify/clean-test.mjs   → exit 1 (RED-first, by design)
  Assertions 1-6  : ✓ (no regression)
  Assertion 7     : ✓ x30  (PRESERVATION GREEN against the live pre-strip tree)
  Assertion 8     : ✗ x11  (SEDIMENT still present — right reason)
  Assertion 9     : ✗ x3   (contract absent + unreferenced — right reason)
```

- `git diff --name-only` after edit: only `engine/verify/clean-test.mjs`.
- Owner's uncommitted edits in criterion.md / slop-tells.md / principles.md / orchestration.md left untouched (still `M`, uncommitted).
- Sibling suites unaffected: `engine/verify/test.mjs` exit 0, `.claude/hooks/entrypoint-links.test.mjs` exit 0.

## Self-Check: PASSED
- FOUND: engine/verify/clean-test.mjs (modified, committed in a7f586c)
- FOUND: commit a7f586c
- FOUND: .planning/phases/04-spec-driven-design-contract/04-01-SUMMARY.md
