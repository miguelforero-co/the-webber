---
phase: 03-retro-deaccumulation
plan: 01
subsystem: verification
tags: [retro, de-accumulation, clean-test, RED-first, grep-assertion]
requires:
  - "engine/verify/clean-test.mjs (STATE-02 Assertions 1-3b, from Phase 2)"
provides:
  - "clean-test.mjs Assertions 4-6: the executable de-accumulation contract (RETRO-01/RETRO-02)"
  - "RED proof that retro/webber/principles still carry harness-write-back + auto-grow mandates"
affects:
  - "Plan 03-02 (GREEN): rewriting retro/SKILL.md, webber/SKILL.md, principles.md to satisfy these assertions"
tech-stack:
  added: []
  patterns:
    - "write-verb-scoped grep regex (verb within ~80 non-period chars of harness dir) to avoid false-positives on descriptive prose"
    - "RED-first single-file assertion extension, mirroring Phase 2's RED→GREEN two-plan structure"
key-files:
  created: []
  modified:
    - "engine/verify/clean-test.mjs"
decisions:
  - "Extended clean-test.mjs (not a new test file) — matches its stated charter 'any future re-accumulation turns this red'"
  - "Header comment appended documenting Assertions 4-6 cover RETRO-01/RETRO-02, mirroring how it documents STATE-02"
metrics:
  duration: ~7 min
  completed: 2026-06-15
---

# Phase 03 Plan 01: Retro De-accumulation Assertions (RED) Summary

Added Assertions 4-6 to `engine/verify/clean-test.mjs` — a write-verb-scoped grep contract proving a project run can never mutate the harness — shipped RED-first against the still-unmodified retro/webber/principles files (Plan 03-02 turns it GREEN).

## What Was Built

`engine/verify/clean-test.mjs` extended (purely additive, 36 insertions, 0 deletions; Assertions 1-3b byte-unchanged):

- **Assertion 4 (RETRO-01):**
  - `WRITEBACK` regex — a write verb (`promote|append|add|write|edit|update|propose it in|propose into`) within ~80 non-period chars of a harness dir (`primitives|criterion|doctrine|research`/). Bans harness-write-back directives in `retro/SKILL.md` while still allowing descriptive mentions phrased without a write-verb-adjacent dir.
  - A positive check that retro routes learnings to `$WORKSPACE/<slug>/RETRO.md`.
- **Assertion 5 (RETRO-02):** `FAILED_MANDATE` regex (`failed retro|harness must improve|NOT done until retro|must change the harness`) asserted absent at BOTH enforcement sites — `retro/SKILL.md` and `webber/SKILL.md`.
- **Assertion 6 (RETRO-02):** bans `principles.md`'s "It grows: every critique may propose new tells" auto-grow mandate.

Header comment block appended to document that Assertions 4-6 cover RETRO-01/RETRO-02 and are RED-first, mirroring the existing STATE-02 documentation.

## RED Status (the contract of this plan)

`node engine/verify/clean-test.mjs` exits **non-zero (1)** — RED for the right reason. Failing checks (the banned directives are still live in the current harness, awaiting Plan 03-02):

- ✗ `retro/SKILL.md has no harness-write-back directive` — retro:11 still says "Promote … to `primitives/patterns/<name>.md`"
- ✗ `retro/SKILL.md drops the 'failed retro / must mutate' mandate` — retro:8/:25 still carry "A retro that changes nothing/only documents is a failed retro"
- ✗ `webber/SKILL.md drops the 'harness must improve' retro mandate` — webber:55 still says "the harness must improve"
- ✗ `principles.md drops the 'It grows: every critique may propose new tells' auto-grow mandate` — principles:25 still carries it

Passing checks confirm no regression and correct scoping:

- ✓ All STATE-02 Assertions 1-3b (no in-harness state/, no state write targets, gate-guard exit 0/2) — unchanged, still GREEN.
- ✓ `retro/SKILL.md writes to $WORKSPACE/<slug>/RETRO.md` — already true (run-log moved in Phase 2), so this positive check passes today.

Other no-regression suites all PASS: `gate-guard.test.mjs`, `entrypoint-links.test.mjs`, `engine/verify/test.mjs`, `engine/state.test.mjs`.

## Git Hygiene

Working tree carries ~13 unrelated owner edits (criterion, doctrine — including `doctrine/principles.md` — primitives, research, scripts/genimg.ts, deleted state/*). Staged **only** `engine/verify/clean-test.mjs`:

- `git add engine/verify/clean-test.mjs` (explicit pathspec, never `-A`)
- `git diff --cached --name-only` → exactly one file
- `git diff --cached --numstat` → `36  0  engine/verify/clean-test.mjs`
- Commit `97be0aa`: 1 file changed, 36 insertions(+), 0 deletions. No file deletions in the commit.

Owner's unrelated changes left untouched and unstaged.

## Deviations from Plan

None — plan executed exactly as written. The assertion block was inserted verbatim per the plan/RESEARCH spec; the write-verb-scoped `WRITEBACK` regex was kept as specified (not weakened to ease RED).

## Commits

- `97be0aa` — test(03-01): add retro de-accumulation assertions to clean-test (RED)

## Self-Check: PASSED

- engine/verify/clean-test.mjs: FOUND (modified, committed)
- Commit 97be0aa: FOUND in git log
- clean-test.mjs exits non-zero (RED) as required: CONFIRMED
- Assertions 1-3b unchanged + other suites GREEN: CONFIRMED
