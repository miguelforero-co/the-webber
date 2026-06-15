---
phase: 04-spec-driven-design-contract
plan: 02
subsystem: criterion-doctrine
tags: [de-historicization, spec-driven-design, criterion, doctrine, owner-wip-absorb, zero-accumulation]

# Dependency graph
requires:
  - phase: 04-spec-driven-design-contract
    plan: 01
    provides: "clean-test Assertions 7-9 — PRESERVATION (GREEN-now safety net), SEDIMENT-ABSENCE (RED-now), CONTRACT (RED-now); the tripwire this plan turns fully GREEN"
  - phase: 03-retro-deaccumulation
    provides: "the severed retro write-back + principles:25 auto-grow removal that the contract's zero-accumulation invariant names"
provides:
  - "criterion/profiles/miguel/*.md de-historicized to active do/don't LAW — single canonical home, no growth/living-document/how-to-add framing, owner WIP rules absorbed (rules + why kept, dates stripped)"
  - "doctrine/{principles,orchestration}.md de-historicized — dated proofs + war-stories stripped, principles + quotes-as-rule + concept nouns kept"
  - "doctrine/spec-driven-design.md — the one named contract: the loop + the zero-accumulation invariant + criterion-is-law, linking out to pipeline/gates/principles"
  - "CLAUDE.md references the contract (one line in the invariants block)"
affects: [phase-5-lean-skills, phase-4-verify]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Provenance-form surgery: strip the dated TAG (RATIFIED —, (proposed —, Proven YYYY-, owner-approved YYYY, <!-- ingested -->, harness run N) while keeping the rule body AND its why; concept nouns (ratified tell/slop-tell) survive untouched"
    - "Owner-WIP absorption: edit the working-tree file directly to its de-historicized end-state; commit only that end-state via explicit pathspecs — never the dated form, never the owner's unrelated hunks"
    - "Named-precedent-without-date is the target form (Portfolio-2026, taller-vega) — convert run-keyed cases, never delete the signal"

key-files:
  created:
    - doctrine/spec-driven-design.md
    - .planning/phases/04-spec-driven-design-contract/04-02-SUMMARY.md
  modified:
    - criterion/profiles/miguel/criterion.md
    - criterion/profiles/miguel/slop-tells.md
    - criterion/profiles/miguel/cases.md
    - criterion/profiles/miguel/rubric.md
    - criterion/profiles/miguel/color-rules.md
    - criterion/profiles/miguel/type-rules.md
    - criterion/profiles/miguel/intake.md
    - doctrine/principles.md
    - doctrine/orchestration.md
    - CLAUDE.md

key-decisions:
  - "Absorbed the owner's uncommitted criterion/doctrine WIP into the de-historicized end-state — every new rule (ghosting text-scrim, redundant decorative line, cross-sibling convergence, brand-logos-always-generated) kept with its why; only dates/provenance stripped; the dated form was never committed separately"
  - "cases.md: converted all 5 (Estufas/Agencia/Lukas/Morena/Taller Vega), deleted none — each carries a non-redundant durable lesson; stripped only (harness run N) + the §-tag"
  - "Portfolio-2026 kept as a timeless illustrative precedent (named-without-date, the gates.md form) after stripping its dated RATIFIED provenance"
  - "No engine edit this plan — 04-01 already wrote Assertions 7-9; this plan only turns them GREEN, so engine/verify/clean-test.mjs was not in the commit set"

requirements-completed: [SPEC-01, SPEC-02, SPEC-03]

# Metrics
duration: 22min
completed: 2026-06-15
---

# Phase 4 Plan 02: De-historicize criterion + doctrine, write the Spec-driven Design contract Summary

**The owner-criterion and stable doctrine became standing LAW edited in place — every taste rule + its why preserved (the clean-test preservation net stayed GREEN through every strip), all per-run provenance / dated case logs / growth contracts / war-stories removed, the owner's uncommitted WIP absorbed (rules kept, dates stripped), and the harness now states its loop + zero-accumulation invariant once in `doctrine/spec-driven-design.md`, referenced from CLAUDE.md. clean-test is fully GREEN.**

## Performance

- **Duration:** ~22 min
- **Completed:** 2026-06-15
- **Tasks:** 3 of 3
- **Files modified:** 11 (7 criterion, 2 doctrine, CLAUDE.md, + new contract)
- **Commits:** 26adae7, 360e795, 11f7e0f

## Accomplishments

### Task 1 — criterion/ de-historicized to active law (commit 26adae7)
- **criterion.md:** stripped `(ingested 2026-06-11)` date-paren; reframed 4 section headers (code-theft law, award-bar hero, doubts-first, brand-logos) to drop `§N`/date tags. Kept the `ratified slop-tell` concept cross-ref.
- **slop-tells.md (densest):** title `Living Blocklist`→`the blocklist`; replaced the living-document blockquote with one current-law line; genericized the dated Sources line; stripped every `(proposed — …)`/`(ratified — …)`/`(RATIFIED — …)` tag and the "Upgraded from proposed to RATIFIED" meta while **keeping each tell body AND the owner's quoted reasoning** (converted to `Why:`); reframed the Laziness + Implementation headers; converted the cross-sibling `RATIFIED instance (…three-site batch)` to "The canonical instance"; kept Portfolio-2026 as a timeless example; **deleted the entire "How to add a tell" growth-contract section**.
- **cases.md:** converted all 5 cases (dropped `(harness run N)` + `(CALIBRATION §11,§12)`), deleted none.
- **rubric.md:** neutralized the "Seed only — Phase 4" planning note; stripped the "add the case here as a new exemplar" growth contract and the "## Phase-4 follow-up (open)" block; kept the four weighted criteria, context-relativity, judge-reliability mitigations, the four signals, and all six named exemplars.
- **color-rules.md / type-rules.md:** stripped the `CALIBRATION §N` title parentheticals only.
- **intake.md:** stripped the two `<!-- ingested … -->` comments; reframed the §13 header to drop the dated transcription parenthetical. Spanish Q&A preserved verbatim; the `calibrate`/`library/` preamble left for Phase 5.

### Task 2 — doctrine de-historicized + contract written (commit 360e795)
- **principles.md:** stripped the `(Proven 2026-06-14: …)` dated proof (kept orchestrator-default-convergence + cross-sibling guardrail); stripped the `, 2026-06-14` from the SSOT owner-law attribution (kept the Spanish quote-as-rule); `living blocklist`→`blocklist`. Concept noun `ratified tell` (×3) intact; Phase-3 auto-grow clause confirmed still gone.
- **orchestration.md:** stripped `owner-approved 2026-06-14` (kept the analyst-concurrency exception as current law); stripped the `(Origin: a deep-research workflow once burned the monthly limit…)` war-story (kept "what's forbidden is unscoped fan-out…"). Model table untouched.
- **doctrine/spec-driven-design.md (new):** four sections — title+framing, "The loop (at a glance)" (the verified phase chain intake→brief→assessment→bench→brand→direction→build→critique→illustration→retro, linking to pipeline.md + gates.md, never restating the table), "The zero-accumulation invariant" (harness holds only current spec; state/learnings in `$WORKSPACE/<project>/`; runs never write back, enforced by clean-test + the severed retro channel; improvements MODIFY in place, never APPEND; the clean test), "Criterion is design law that permeates". Contains the literal `zero-accumulation` token; links out to pipeline/gates/principles, duplicates none.

### Task 3 — CLAUDE.md reference + full suite GREEN (commit 11f7e0f)
- Added exactly one line to the invariants block after the principles line: `- **The contract (the loop + the zero-accumulation invariant):** `doctrine/spec-driven-design.md`.` Ref count = 1. The live-analyzer entrypoint (`node engine/state.mjs analyze`) and every other line left verbatim.

## Owner WIP preserved (the absorb decision in practice)

Every substantive rule the owner had uncommitted in the working tree survived, with only its date stripped:
- **Ghosting text scrim over busy art** — full rule body kept (`(RATIFIED — Miguel, 2026-06-14)` prefix removed).
- **Redundant decorative line over a hero that has its own** — full rule body kept (date prefix removed).
- **Brand logos ALWAYS generated, never hand-drawn SVG** — full rule + per-mark-type application + the `Why:` (vibe-coded) kept (`§13 — owner correction, 2026-06-13` header date removed).
- **Cross-sibling convergence (orchestrator-default)** — the three-site footer-wordmark instance kept as "the canonical instance" in both slop-tells.md and principles.md (dates + "three-site batch" removed).
- **Analyst-concurrency-8 exception** in orchestration.md — kept as current law (date removed).
- Owner's quoted reasoning across the color/type/layout tells kept verbatim as `Why:` clauses.

## Deviations from Plan

### Auto-fixed Issues

None — the plan executed as written.

**Note (not a deviation):** the plan's `files_modified` frontmatter lists `doctrine/spec-driven-design.md` and the 10 edited files but the interfaces and `<verification>` did not require touching `engine/verify/clean-test.mjs` (04-01 already wrote Assertions 7-9). The commit set therefore omits clean-test.mjs by design — the assertions only needed to be satisfied, not changed.

## Known Stubs

None. All assertions are satisfied by real content, not placeholders.

## Verification

```
node engine/verify/clean-test.mjs            → exit 0 (CLEAN TEST: PASS)
  Assertions 1-6  : ✓  (no regression)
  Assertion 7     : ✓ x30  (PRESERVATION — every taste-rule identifier intact through all strips)
  Assertion 8     : ✓ x11  (SEDIMENT ABSENCE — provenance/growth/dated tags all gone)
  Assertion 9     : ✓ x3   (CONTRACT exists + referenced + states zero-accumulation)

node .claude/hooks/gate-guard.test.mjs       → exit 0
node .claude/hooks/entrypoint-links.test.mjs → exit 0
node engine/verify/test.mjs                  → exit 0
node engine/state.test.mjs                   → exit 0
```

- Criterion-scoped sediment grep returns nothing (exit 1); ISO-date grep in criterion returns nothing (exit 1).
- Concept nouns (`ratified tell`/`ratified slop-tell`) STILL match (exit 0) in both criterion and doctrine.
- All five case names survive; `harness run` count = 0; `how to add` count = 0.
- Doctrine sediment grep returns nothing (exit 1); Phase-3 auto-grow clause count = 0.
- `git diff --name-only HEAD~3 HEAD` = exactly the 11 phase files; owner's unrelated `.claude/skills/{bench,brand,build,direction}` + `primitives/*` + `research/*` edits and untracked `assets/` / `scripts/genimg.ts` left uncommitted.

## Self-Check: PASSED
- FOUND: doctrine/spec-driven-design.md
- FOUND: .planning/phases/04-spec-driven-design-contract/04-02-SUMMARY.md
- FOUND: commits 26adae7, 360e795, 11f7e0f
