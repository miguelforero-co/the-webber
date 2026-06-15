---
phase: 05-lean-skills-ssot
plan: 02
subsystem: docs-ssot
tags: [ssot, progressive-disclosure, dead-links, dedup, pointer-refs, surgical]

# Dependency graph
requires:
  - phase: 05-lean-skills-ssot
    plan: 01
    provides: "engine/verify/links-test.mjs — the RED-first guard (2 library/ link assertions RED, SSOT + preservation proxies GREEN) that this plan flips to all-GREEN"
provides:
  - "Zero dead links across the live instruction surface (links-test GREEN)"
  - "bench rings + build-dimension menu, analyst 5-dimensions, brand mark-gen law are now POINTERS to their canonical homes (doctrine/pipeline.md §B; criterion) instead of restated definitions"
affects: [06-hygiene]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Progressive disclosure: skill keeps its PROCEDURE, points to the canonical home for the DEFINITION"
    - "Per-line staging (git add -p split) to commit dedup hunks while leaving adjacent owner WIP unstaged"

key-files:
  created:
    - .planning/phases/05-lean-skills-ssot/05-02-SUMMARY.md
  modified:
    - doctrine/principles.md
    - research/README.md
    - .claude/skills/bench/SKILL.md
    - .claude/agents/analyst.md
    - .claude/skills/brand/SKILL.md

key-decisions:
  - "Reverted the optional bench §3 header dedup: its only feasible hunk shared a git @@ block with adjacent owner WIP (multimodal/dispatch war-stories), so committing it cleanly was impossible without sweeping WIP. The §B reference posture is already carried by bench §2 and the code-theft line — the header change added no link/proxy value, so dropping it kept the owner-WIP-untouched invariant."
  - "Left the hardcoded criterion/profiles/miguel path in brand §Gate as-is: it lives INSIDE the owner's uncommitted WIP hunk; normalizing it would have forced staging owner WIP. Deferred to whoever commits that WIP (it is the owner's line)."
  - "GATE 1 closure in bench §51 left as-is (already cites doctrine/gates.md and keeps the Checkpoint-1 procedure) — the plan marked this an optional light touch; conservative no-op."

requirements-completed: [LEAN-01, LEAN-02]

# Metrics
duration: 9min
completed: 2026-06-15
---

# Phase 5 Plan 02: Lean Skills & SSOT — Link Fixes + Dedup-to-Pointers Summary

**The two `library/`→`primitives/` rename leftovers are repointed (token-only) and the three concentrated SSOT restatements (bench rings/menu, analyst 5-dimensions, brand mark-gen law) collapse to pointers at their canonical homes — turning links-test GREEN while every SSOT + preservation proxy stays GREEN and the owner's uncommitted WIP war-stories are left untouched.**

## Performance

- **Duration:** ~9 min
- **Completed:** 2026-06-15
- **Tasks:** 3 (all type=auto)
- **Files modified:** 5

## Accomplishments
- **LEAN-02 closed:** both dead `library/` paths fixed (token-only); links-test reports `no library/ leftovers (found: none)` and all 159 repo-anchored paths resolve. Zero dead links.
- **LEAN-01 closed:** bench §0 (build-dimension menu) and §2 (3 rings) now point to `doctrine/pipeline.md` §B; analyst's 5-dimension re-definition replaced with a §B pointer (Code-theft contract preserved); brand §1's verbatim generate→trace by-mark-type law replaced with a pointer to `criterion/profiles/<owner>/criterion.md` + `slop-tells.md`.
- **All proxies GREEN:** the 6 SSOT proxies (pipeline §B holds rings/5-dimensions/menu; gates.md holds GATE 1 checklist; criterion holds mark-gen law; slop-tells holds the ratified tell) and all 14 preservation proxies (bench capture.ts/Checkpoint 1/## 2./## 3.; direction specimen + cross-sibling; brand sections 1-5 + BRAND.md; analyst Code theft) stayed GREEN through the dedup — proof nothing was over-stripped.
- **Full prior suite GREEN:** clean-test, gate-guard.test, entrypoint-links.test, verify/test, state.test, links-test all pass.
- **Owner WIP preserved:** bench (multimodal/dispatch dated war-stories) and brand (REQUIREMENT-not-a-device gate war-story) remain Modified/unstaged in the working tree — only the dedup/link hunks were committed (per-line `git add -p` split).

## Task Commits

1. **Task 1 — fix 2 dead library/ paths (token-only)** — `c3a800e` (fix)
   - `doctrine/principles.md:34` `library/patterns/imagery-tiers.md` → `primitives/...` (gpt-image-1.5 contradiction wording byte-identical)
   - `research/README.md:8` `library/sources.md` → `primitives/sources.md`
2. **Task 2 — dedup bench rings/menu + analyst dimensions to pipeline.md §B** — `8b2d323` (refactor)
3. **Task 3 — dedup brand mark-gen law to a criterion pointer; links-test GREEN** — `bdc5fb8` (refactor)

**Plan metadata:** (final docs commit — this SUMMARY + STATE + ROADMAP)

## Files Created/Modified
- `doctrine/principles.md` — imagery-routing pointer repointed `library/` → `primitives/patterns/imagery-tiers.md` (token-only; the `gpt-image-1.5 is unavailable` line otherwise unchanged — Phase 6 owns that contradiction).
- `research/README.md` — `library/sources.md` → `primitives/sources.md` parenthetical (token-only; muddled prose left for Phase 6).
- `.claude/skills/bench/SKILL.md` — §0 build-dimension menu → §B pointer; §2 three ring definitions → §B pointer (per-ring steal procedure kept inline). Skim→ingest procedure, freshness sweep, capture/extract mechanics, Checkpoint 1, GATE 1 all preserved.
- `.claude/agents/analyst.md` — §"The five dimensions" full re-definition → §B pointer, retaining the Dimension-2 `## Code theft` requirement emphasis (the analyst's distinctive contract). The Code-theft output template + Rules/Forbidden sections untouched.
- `.claude/skills/brand/SKILL.md` — §1 verbatim mark-gen by-mark-type law → pointer to `criterion/profiles/<owner>/criterion.md` + `slop-tells.md`. Sections 1-5 + BRAND.md output intact.

## Decisions Made
- **Dropped the optional bench §3 header dedup** to protect the owner-WIP-untouched invariant — its only git hunk merged with adjacent WIP and the change carried no link/proxy value (the §B posture is already present in bench §2 and the code-theft line). See key-decisions.
- **Did not normalize the hardcoded `criterion/profiles/miguel` in brand §Gate** — it is inside the owner's uncommitted WIP hunk; touching it would force staging WIP. Deferred.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Reverted the bench §3 header §B pointer to keep owner WIP unstaged**
- **Found during:** Task 2 staging
- **Issue:** My §3 header edit ("The five dimensions are defined in `doctrine/pipeline.md` §B…") landed in the SAME git `@@` hunk as the owner's uncommitted §3 WIP (multimodal/dispatch war-stories). `git add -p` could not split a single change-adjacent hunk, so committing my header change would have swept the owner's WIP — violating the hard git-hygiene constraint.
- **Fix:** Reverted only the §3 header edit (kept §0 menu + §2 rings, which sit in clean separable hunks). The §B referencing posture for the dimensions is already carried by bench §2 and the existing code-theft line, so no link/proxy assertion regressed.
- **Files modified:** .claude/skills/bench/SKILL.md
- **Verification:** Task-2 verify grep + full links-test GREEN; staged diff confirmed 0 owner-WIP markers, unstaged diff retained them.
- **Commit:** 8b2d323

**Total deviations:** 1 (Rule 3 — blocking on the git-hygiene constraint). No scope creep; no meaning changed.

## Self-Check: PASSED

- FOUND: doctrine/principles.md (primitives/patterns/imagery-tiers.md present, library/ absent)
- FOUND: research/README.md (primitives/sources.md present, library/sources.md absent)
- FOUND: .claude/skills/bench/SKILL.md (§B pointer for menu+rings; capture.ts + Checkpoint 1 preserved)
- FOUND: .claude/agents/analyst.md (§B pointer; ## Code theft preserved)
- FOUND: .claude/skills/brand/SKILL.md (criterion pointer; BRAND.md + sections 1-5 preserved)
- FOUND commit: c3a800e
- FOUND commit: 8b2d323
- FOUND commit: bdc5fb8
- VERIFIED: `node engine/verify/links-test.mjs` exits 0 (GREEN); full prior suite GREEN
- VERIFIED: owner WIP (bench, brand) still Modified/unstaged — not swept

---
*Phase: 05-lean-skills-ssot*
*Completed: 2026-06-15*
