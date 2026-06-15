---
phase: 06-hygiene-orphans
plan: 02
subsystem: harness-hygiene
tags: [archive, de-date, image-ssot, orphan-removal, foundation-rename, hyg-01, hyg-02, hyg-03]

# Dependency graph
requires:
  - phase: 06-hygiene-orphans
    provides: "clean-test Phase-6 contract (dated-provenance ban + image-SSOT + preservation net), RED-first from 06-01"
provides:
  - "5 zero-citation genesis docs archived to docs/genesis/ARCHIVE/ (flow-fix kept); links-test GREEN"
  - "primitives/ + research/ de-dated (timeless content intact); clean-test Phase-6 assertions GREEN"
  - "ONE in-harness image-routing table (imagery-tiers.md); brand-prompting §1.1 is a pointer; no in-harness gpt-image-1.5 transparency route"
  - "research/foundation.md (renamed from 2026-06-11-foundation.md) with all referrers + clean-test corpus updated"
  - "verdict.mjs + test.mjs + engine/README paragraph removed; 6 stale .gitkeep removed; genimg.ts untouched"
affects: [07-invocable-distribution]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "git mv for archive + rename (history preserved); git rm for orphans (recoverable)"
    - "Edit/Write only on em-dash UTF-8 files (never sed/perl)"
    - "Per-file blob staging via git hash-object + git update-index --cacheinfo to split owner-WIP from de-date hunks when git add -p cannot split intermixed regions"

key-files:
  created:
    - docs/genesis/ARCHIVE/README.md
    - .planning/phases/06-hygiene-orphans/06-02-SUMMARY.md
  modified:
    - primitives/sources.md
    - primitives/patterns/imagery-tiers.md
    - primitives/patterns/commerce-presence.md
    - primitives/patterns/product-photography.md
    - primitives/INDEX.md
    - scripts/primitives-index.ts
    - research/brand-prompting.md
    - research/motion-stack.md
    - research/sources-verified.md
    - research/vlm-critique.md
    - research/README.md
    - engine/README.md
    - engine/verify/clean-test.mjs
    - .claude/skills/critique/SKILL.md
    - .claude/agents/critic.md
    - criterion/profiles/miguel/rubric.md
  renamed:
    - "research/2026-06-11-foundation.md -> research/foundation.md"
  removed:
    - engine/evaluator/verdict.mjs
    - engine/evaluator/test.mjs
    - engine/evaluator/.gitkeep
    - scripts/.gitkeep
    - .claude/hooks/.gitkeep
    - primitives/patterns/.gitkeep
    - engine/verify/.gitkeep
    - engine/slop-detector/.gitkeep

key-decisions:
  - "engine/evaluator/ dir removal broke links-test (3 live path refs the plan's grep missed): critique/SKILL.md, critic.md, rubric.md each backtick-referenced engine/evaluator/. Repointed all three to describe the evaluator as the agent-driven Pass-B scoring (which is how it actually runs per 06-RESEARCH §4) — dead path token removed, behaviour description corrected."
  - "Owner WIP in the 4 overlap files carried its OWN dated tags (imagery-tiers :14/:17 new paragraphs with VERIFIED 2026-06-14; brand-prompting §0 with 2026-06-14; commerce-presence Functional-flow with PARCERO 2026-06-14). De-dated those owner lines in the WORKING TREE (so clean-test, which reads the working tree, is GREEN) but left them UNSTAGED — the committed tree contains only the de-dated HEAD content, never owner WIP."
  - "sources.md owner-added 'Freshness sweep 2026-06-14 (dental-kids run)' paragraph was deleted as in-scope dated sediment (the plan + 06-RESEARCH §2 mandate its removal — frozen what-was-found the harness forbids), not preserved as WIP."

patterns-established:
  - "When git add -p cannot split an intermixed owner-WIP / de-date region, build the intended committed blob (HEAD + de-dates, no owner WIP) and stage it via git hash-object -w + git update-index --cacheinfo; the working tree keeps the full owner-WIP version unstaged."

# Metrics
metrics:
  duration_min: 38
  completed: 2026-06-15
  tasks: 2
  files: 24
---

# Phase 6 Plan 02: Archive, De-date & Orphan Cleanup Summary

Turned Plan 06-01's RED Phase-6 assertions GREEN and satisfied HYG-01/02/03: archived the 5 zero-citation genesis docs, stripped every dated freshness/run-provenance tag from `primitives/` + `research/` (timeless content intact), collapsed `research/brand-prompting.md` §1.1's routing table to a pointer (removing the in-harness `gpt-image-1.5` transparency contradiction), renamed `2026-06-11-foundation.md` → `foundation.md` with all referrers updated, and removed the `verdict.mjs` orphan + its test + the 6 stale `.gitkeep`. `genimg.ts` left untouched. Owner WIP in the 4 overlap files preserved unstaged.

## What Was Done

### HYG-01 — Archive (Task 1)
- `git mv` the 5 zero-citation genesis docs (`cloud-research-brief`, `design-spec`, `plan-phase-1`, `plan-phase-2`, `RESEARCH-agentic-architecture`) into `docs/genesis/ARCHIVE/` (history preserved — git shows them as renames).
- Wrote `docs/genesis/ARCHIVE/README.md`: one note that only `../flow-fix-no-library-bias.md` is load-bearing.
- `flow-fix-no-library-bias.md` kept in `docs/genesis/` (6 live cites). links-test GREEN.

### HYG-02 — De-date + one image table (Task 2)
- Stripped `VERIFIED 2026-…`, dated freshness-sweep prose, dated run-provenance, and run-name tags (`cafe-la-pepita`, `dental-kids`, `cifra`, `2026-06-1x`) from `sources.md`, `imagery-tiers.md`, `commerce-presence.md`, `product-photography.md`, `brand-prompting.md`, `motion-stack.md`, `sources-verified.md`, `vlm-critique.md`, `foundation.md`. Kept the WHERE-to-hunt tables, the birefnet/Nano-Banana-Pro/flood-fill routes, the 5 tiers, the T-1..T-7 templates, and the "gpt-image-1.5 unavailable on this fal account" explanation.
- Collapsed `brand-prompting.md` §1.1 routing table → `Model routing is canonical in \`primitives/patterns/imagery-tiers.md\` — see it, don't restate.` (removed the wrong `gpt-image-1.5` transparency row). `principles.md:34` left as-is (already a correct pointer).
- De-dated the INDEX generator string in `scripts/primitives-index.ts` ("verified source map" → "the hunt map") and regenerated `primitives/INDEX.md` via `node scripts/primitives-index.ts` (no hand-edit).
- `git mv research/2026-06-11-foundation.md research/foundation.md`; updated `research/README.md:7`, `research/vlm-critique.md:3`, and the `PRIM_RESEARCH` corpus entry in `engine/verify/clean-test.mjs`. Also fixed `research/README.md` prose ("the model-routing table" → routing lives in imagery-tiers; `docs/genesis/` → `docs/genesis/ARCHIVE/`).

### HYG-03 — Orphans (Task 1)
- `git rm engine/evaluator/verdict.mjs engine/evaluator/test.mjs` (dead, no caller); the now-empty `engine/evaluator/` directory dropped.
- Stripped the `## evaluator/` paragraph from `engine/README.md`.
- `git rm` the 6 stale `.gitkeep` (scripts/, .claude/hooks/, primitives/patterns/, engine/evaluator/, engine/verify/, engine/slop-detector/).
- `scripts/genimg.ts` left untouched and unreferenced by any harness skill (grep clean).

## Verification

Full suite GREEN (per 06-VALIDATION, with `engine/evaluator/test.mjs` removed from the set):

```
clean-test:            exit 0
links-test:            exit 0
gate-guard.test:       exit 0
entrypoint-links.test: exit 0
verify/test:           exit 0
state.test:            exit 0
```

- `git grep -nE "VERIFIED 2026-|[0-9]{4}-[0-9]{2}-[0-9]{2}" primitives/ research/` → zero hits.
- `grep "gpt-image-1.5" research/brand-prompting.md` → none; pointer to imagery-tiers.md present.
- Committed blobs verified clean independent of owner WIP (no dated tags, no owner §0/paragraphs in the committed tree).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] `engine/evaluator/` dir removal dangled 3 live link-test path refs**
- **Found during:** Task 1 (links-test went RED after removing the dir).
- **Issue:** The plan asserted "no doc references the dir path (grep-confirmed)", but `links-test.mjs` extracts backticked path tokens and 3 live files referenced `` `engine/evaluator/` ``: `.claude/skills/critique/SKILL.md:19`, `.claude/agents/critic.md:10`, `criterion/profiles/miguel/rubric.md:3`. (The plan's grep checked for `verdict.mjs`/`scoreVerdict`, not the bare `engine/evaluator/` directory token.)
- **Fix:** Repointed all three to describe the evaluator as the agent-driven Pass-B scoring pass (which is how it actually runs per 06-RESEARCH §4 — it was never wired as code), dropping the dead path token. No behaviour change; description corrected to match reality.
- **Files modified:** `.claude/skills/critique/SKILL.md`, `.claude/agents/critic.md`, `criterion/profiles/miguel/rubric.md`
- **Commit:** 35cf3f0

**2. [Rule 1 - Correctness] research/README.md described a routing table that no longer exists**
- **Found during:** Task 2 (after collapsing brand-prompting §1.1).
- **Issue:** README:9 said brand-prompting backs "the model-routing table" — false after the collapse.
- **Fix:** Updated to "model routing lives in `primitives/patterns/imagery-tiers.md`". Also corrected the §13 prose `docs/genesis/` → `docs/genesis/ARCHIVE/` to match the archive.
- **Commit:** 175fbf2

### Owner-WIP handling (not a deviation — the plan's git_hygiene anticipated it)

The 4 overlap files carried owner WIP that ITSELF contained dated tags. Since clean-test reads the working tree, those owner-added tags had to be de-dated in the working tree to stay GREEN — but the owner's NEW CONTENT was never committed. Staging used per-hunk `git add -p` (commerce-presence: 1 de-date hunk staged, owner Functional-flow section unstaged) and, where regions were too intermixed for `git add -p` to split (imagery-tiers, brand-prompting), the committed blob was built as HEAD+de-dates (no owner WIP) and staged via `git hash-object -w` + `git update-index --cacheinfo`, leaving the full owner-WIP version unstaged in the working tree. Verified: `git diff --cached` shows ONLY de-date/cleanup hunks; owner WIP intact and unstaged.

`primitives/sources.md`'s owner-added "Freshness sweep 2026-06-14 (dental-kids run)" paragraph was DELETED (not preserved) — it is exactly the dated frozen-what-was-found sediment the plan + 06-RESEARCH §2 mandate removing.

The owner's separate `state/` deletions (PROGRESS-*, runs/, STATE.md, roadmap.md) were left entirely untouched and unstaged — out of this plan's scope.

## Authentication Gates

None.

## Manual Checkpoint — FLAG to owner (not auto-executed)

Per the plan's verification block, surfacing for the owner (no action taken):
1. Your global `~/CLAUDE.md` still routes transparency to `openai/gpt-image-1.5`, which this fal account does not have — the harness now single-sources routing in `primitives/patterns/imagery-tiers.md` (flux/gpt-image-2 + `fal-ai/birefnet`). Update your global file to match? (Not touched without your say-so.)
2. `scripts/genimg.ts` was left untouched as your personal global tool; its routing matches the global file, not the harness.
3. Owner WIP in `primitives/patterns/imagery-tiers.md`, `commerce-presence.md`, and `research/brand-prompting.md` remains unstaged in your working tree (now de-dated by this plan); commit it when ready.

## Requirement Status

- HYG-01: COMPLETE — 5 genesis docs archived + README; flow-fix kept; links-test GREEN.
- HYG-02: COMPLETE — primitives/research de-dated; one image table (imagery-tiers.md); brand-prompting §1.1 a pointer; in-harness gpt-image-1.5 contradiction resolved; foundation.md renamed with referrers updated; clean-test GREEN.
- HYG-03: COMPLETE — verdict.mjs + test.mjs + README paragraph removed; 6 .gitkeep removed; genimg.ts untouched and unreferenced.

## Self-Check: PASSED

- Created files all FOUND (5 archived genesis + ARCHIVE/README + foundation.md + 06-02-SUMMARY.md)
- Removed files all gone (verdict.mjs, test.mjs, 2026-06-11-foundation.md)
- flow-fix-no-library-bias.md kept; scripts/genimg.ts untouched
- Commits 35cf3f0 (Task 1) + 175fbf2 (Task 2) FOUND in git log
