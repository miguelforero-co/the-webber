---
phase: 03-retro-deaccumulation
plan: 02
subsystem: doctrine
tags: [retro, de-accumulation, clean-test, GREEN, enforcement-reframe, owner-review-proposal]

# Dependency graph
requires:
  - phase: 03-01
    provides: "clean-test.mjs Assertions 4-6 (RED) — the executable de-accumulation contract"
  - phase: 02-state-externalization
    provides: "retro's run-log LOCATION already moved to $WORKSPACE/<slug>/ (Phase 3 changes its CONTENT behavior)"
provides:
  - "retro/SKILL.md rewritten as a project-only learnings-capture skill — zero harness write-back"
  - "A 'Proposed harness changes' RETRO.md section (owner-review, never auto-applied)"
  - "Both enforcement sites (retro + webber) agree: done = RETRO.md written; no-change retro valid"
  - "principles.md:25 no longer mandates auto-growth of the slop-tells blocklist"
  - "clean-test.mjs Assertions 4-6 turned RED→GREEN"
affects: [04-criterion-reshape, 05-skill-thinning, retro, webber, principles]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Markdown instruction surgery locked by a write-verb-scoped grep assertion (descriptive harness-dir mentions phrased WITHOUT an adjacent write verb)"
    - "Lockstep enforcement reframe across two co-located sites (retro/SKILL.md + webber/SKILL.md) encoding the same completion test"
    - "restore-HEAD → re-apply-only-my-edit → stage → restore-working dance to stage one hunk surrounded by owner edits in the same git hunk"

key-files:
  created:
    - ".planning/phases/03-retro-deaccumulation/03-02-SUMMARY.md"
  modified:
    - ".claude/skills/retro/SKILL.md"
    - ".claude/skills/webber/SKILL.md"
    - "doctrine/principles.md"

key-decisions:
  - "Dropped retro's scripts/primitives-index.ts call entirely (per CONTEXT preference — retro no longer touches primitives at all)"
  - "Embedded the 'Proposed harness changes' template verbatim in retro §5 so a real retro executor knows the exact shape"
  - "Staged only the single principles.md:25 hunk via the restore-HEAD dance; owner's principle-#3 and convergence-smell hunks left unstaged"

patterns-established:
  - "A project run can NEVER mutate the harness as a side effect — the only persistent retro output is $WORKSPACE/<slug>/RETRO.md; harness changes happen by deliberate owner edit out of band"
  - "No-change retro is a valid, successful retro at both enforcement sites"

requirements-completed: [RETRO-01, RETRO-02]

# Metrics
duration: ~12min
completed: 2026-06-15
---

# Phase 03 Plan 02: Retro De-accumulation (GREEN) Summary

**Rewrote `retro/SKILL.md` into a project-only learnings-capture skill (zero harness write-back, learnings + a 'Proposed harness changes' section land only in `$WORKSPACE/<slug>/RETRO.md`), reframed both enforcement sites in lockstep, and reconciled `principles.md:25` — turning clean-test Assertions 4-6 RED→GREEN.**

## Performance

- **Duration:** ~12 min
- **Started:** 2026-06-15
- **Completed:** 2026-06-15
- **Tasks:** 2
- **Files modified:** 3 (committed)

## Accomplishments
- Severed the #1 accumulation channel: `retro/SKILL.md` no longer writes/appends/promotes/edits into `primitives/`, `criterion/`, `doctrine/`, or `research/`. Its only persistent output is `$WORKSPACE/<slug>/RETRO.md`.
- Genuine harness improvements are now captured as a clearly-marked "Proposed harness changes (owner-review — NOT auto-applied)" section in `RETRO.md` — described, never executed.
- Both enforcement sites encode the SAME completion test (done = `RETRO.md` written; a no-change retro is valid). Dropped the "harness must improve / failed retro" mutation mandate from each.
- `principles.md:25` slop-tells bullet no longer mandates auto-growth; the blocklist changes only by deliberate owner edit.
- Dropped retro's `scripts/primitives-index.ts` call; kept its legitimate "commit everything" project-workspace duty.
- `node engine/verify/clean-test.mjs` exits 0 (GREEN) — Assertions 1-6 all pass. Full no-regression suite green.

## Task Commits

Tasks 1 and 2 are a lockstep GREEN change (both enforcement sites must agree to satisfy Assertion 5 simultaneously) and were committed together atomically:

1. **Task 1 + Task 2: GREEN — rewrite retro, reframe webber + principles** - `4263e0b` (feat)

**Plan metadata:** (this SUMMARY + STATE + ROADMAP) — see final docs commit.

## Files Created/Modified
- `.claude/skills/retro/SKILL.md` - Rewritten: project-only capture; learnings + proposals → `$WORKSPACE/<slug>/RETRO.md`; "Proposed harness changes" section template; no-change retro valid; primitives-index call dropped; "commit everything" kept (26 insertions / 15 deletions).
- `.claude/skills/webber/SKILL.md` - Finish step §1 reframed (1/1): "Confirm `retro` ran and wrote `$WORKSPACE/<slug>/RETRO.md` … Retro is part of done; surfacing zero harness changes is valid." Dropped "the harness must improve" + the mutation list; kept "Retro is part of done" (run mandate).
- `doctrine/principles.md` - `:25` clause reconciled (1/1): "It grows: every critique may propose new tells; the owner ratifies them in retro." → "The owner edits this blocklist deliberately; a critique may surface a candidate tell as a proposal (captured in the project's `RETRO.md`), never an automatic write-back." Rest of the bullet ("living blocklist", "critical, blocking issue") untouched.

### Exact old → new (the three reframes)

**webber/SKILL.md Finish §1:**
- OLD: `Confirm `retro` ran (the harness must improve — a neutral primitive, a ratified tell, or a profile/skill fix; `.claude/skills/retro/SKILL.md`). Retro is part of done, not optional.`
- NEW: `Confirm `retro` ran and wrote `$WORKSPACE/<slug>/RETRO.md` (learnings + any proposed harness changes; `.claude/skills/retro/SKILL.md`). Retro is part of done; surfacing zero harness changes is valid.`

**principles.md:25 clause:**
- OLD: `It grows: every critique may propose new tells; the owner ratifies them in retro.`
- NEW: `The owner edits this blocklist deliberately; a critique may surface a candidate tell as a proposal (captured in the project's `RETRO.md`), never an automatic write-back.`

**retro/SKILL.md:** full rewrite per the RESEARCH Write-Back Map (`:3` description, `:6` H1, `:8` ENFORCEMENT reframe, `:11/:12` §1, `:15-16` §2, `:18-19` §3, `:21-22` §4, `:24-25` §5, `:27-28` §6, `:31` §7 reindex dropped).

## RED → GREEN

- **Before (from 03-01):** `node engine/verify/clean-test.mjs` exited 1 — 4 failing checks (retro write-back present, retro+webber "failed retro / harness must improve" mandates live, principles "It grows" auto-grow clause live).
- **After:** `node engine/verify/clean-test.mjs` exits 0 — all 17 checks pass (STATE-02 Assertions 1-3b unchanged + RETRO Assertions 4-6 now GREEN).
- Full no-regression suite all PASS: `clean-test.mjs`, `gate-guard.test.mjs`, `entrypoint-links.test.mjs`, `engine/verify/test.mjs`, `engine/state.test.mjs`.

## Acceptance criteria (verified)
- WRITEBACK regex finds NO match in retro/SKILL.md (write-verb never adjacent to a harness dir) ✓
- `$WORKSPACE/<slug>/RETRO.md` present in retro/SKILL.md ✓
- "failed retro / harness must improve / NOT done until retro / must change the harness" absent in BOTH retro + webber ✓
- "Proposed harness changes" present in retro ✓; "commit everything" kept ✓; "primitives-index" dropped ✓
- webber "Retro is part of done" kept ✓; "It grows: every critique may propose new tells" gone from principles ✓; "living blocklist" + "critical, blocking issue" kept ✓

## Decisions Made
- **Dropped the `scripts/primitives-index.ts` reindex call from retro §7** — CONTEXT states retro should not touch primitives at all (including not regenerating INDEX in a run). The script and the `mechanic` agent's reindex duty are untouched and out of scope.
- **Embedded the "Proposed harness changes" template verbatim** in retro §5 so a real retro executor produces the exact owner-reviewable shape (what · where · why).
- **Lockstep commit** — Tasks 1 and 2 committed together: Assertion 5 checks BOTH enforcement sites, so the test only goes GREEN when retro AND webber are reframed in the same change.

## Git Hygiene
The working tree carried ~13 unrelated owner edits, and `doctrine/principles.md` was already in the owner's modified set with TWO hunks — one of which (the Anti-slop block) shares the same git hunk as my `:25` edit (owner edited lines 28-29; I edited line 25).

- `retro/SKILL.md` and `webber/SKILL.md` were NOT in the owner's set → entire diffs are mine → staged directly with explicit pathspecs.
- For `principles.md` (mixed hunk), used the restore-HEAD → re-apply-only-my-edit → stage → restore-working dance: backed up the working version, `git checkout HEAD -- doctrine/principles.md`, re-applied ONLY the `:25` edit on the pristine HEAD text, `git add`, verified `git diff --cached` showed exactly the one-line change, then restored the owner's full working-tree version from backup.
- Verified the STAGED index content (`git show :doctrine/principles.md`) both drops the auto-grow clause and keeps "living blocklist".
- `git diff --cached --name-only` before commit listed EXACTLY the three plan files. Numstat: retro 26/15, webber 1/1, principles 1/1.
- Commit `4263e0b`: 3 files changed, 28 insertions(+), 17 deletions(-). No file deletions. Owner's principle-#3 hunk confirmed NOT in the commit; owner edits remain unstaged in the working tree.
- Out-of-scope guard: no staged path under `criterion/`, `research/`, `primitives/`, `engine/`, `doctrine/orchestration.md`, `doctrine/gates.md`, or `CLAUDE.md`.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered
- **Mixed git hunk in principles.md:** my `:25` edit and the owner's lines-28-29 edit fell into a single git diff hunk, so `git add -p` could not isolate my change. Resolved with the restore-HEAD line-level staging dance (documented above), which produced a staged diff of exactly one line.

## Next Phase Readiness
- The #1 contamination channel is severed: a run can no longer mutate the harness. clean-test now permanently locks this (any re-introduced write-back turns it RED).
- Phase 4 (criterion-reshape) can proceed: it owns de-historicizing EXISTING provenance tags and the "living blocklist" framing — explicitly deferred and untouched here.
- No blockers.

## Self-Check: PASSED

- `.claude/skills/retro/SKILL.md`: FOUND (rewritten, committed)
- `.claude/skills/webber/SKILL.md`: FOUND (reframed, committed)
- `doctrine/principles.md`: FOUND (`:25` reconciled, committed — owner hunks unstaged)
- `.planning/phases/03-retro-deaccumulation/03-02-SUMMARY.md`: FOUND
- Commit `4263e0b`: FOUND in git log
- `clean-test.mjs` exits 0 (GREEN) + full suite green: CONFIRMED

---
*Phase: 03-retro-deaccumulation*
*Completed: 2026-06-15*
