---
phase: 05-lean-skills-ssot
plan: 01
subsystem: testing
tags: [link-check, ssot, progressive-disclosure, plain-node, red-first, static-grep]

# Dependency graph
requires:
  - phase: 04-spec-driven-design
    provides: de-historicized criterion+doctrine (a clean reference target) and the clean-test RED-first/KEEP-assertion idiom this test mirrors
provides:
  - "engine/verify/links-test.mjs — the standing Phase-5 guard: link-existence check + SSOT proxy + preservation proxy"
  - "A RED-first executable contract for LEAN-02 (zero dead links) and LEAN-01 (dedup is verifiable, not eyeballed)"
  - "isRepoAnchored predicate that distinguishes repo paths from $WORKSPACE runtime artifacts (reusable in later phases)"
affects: [05-02 (turns the link assertions GREEN; proxies must stay GREEN), 06-hygiene, 07-packaging]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Plain-node test (check() helper + process.exit(pass?0:1)), no runner — repo idiom"
    - "Generalized backtick-path extraction over an explicit live-surface allowlist (NOT a repo glob)"
    - "isRepoAnchored gate + <owner>/<active> resolution + #anchor-fragment stripping before existsSync"
    - "KEEP-style includes() proxy (SSOT canonical-home + skill-procedure preservation), mirroring clean-test Assertion 7"

key-files:
  created:
    - engine/verify/links-test.mjs
  modified: []

key-decisions:
  - "library/ added to REPO_ROOTS so the two rename-leftover paths ARE existence-checked (otherwise they'd be skipped as non-repo and the RED would never fire)"
  - "Strip intra-file #anchor fragments before existsSync (doctrine/orchestration.md#capability-model-table is a heading anchor on a real file, not a dead link) — prevents 9 false-FAILs against the locked capability-model table"
  - "New sibling test file (not extending clean-test.mjs) per 05-RESEARCH Open Question 1 — link existence is a distinct invariant; keeps clean-test's RED-first history intact"

patterns-established:
  - "Repo-anchored vs runtime-artifact discrimination: bare project artifacts (direction.md, style.json...) and $WORKSPACE/<slug> tokens are SKIPPED, not existence-checked"
  - "Regression-anchor assertion: assert NO collected repo-anchored token starts with library/ (the rename is complete)"

requirements-completed: [LEAN-01, LEAN-02]

# Metrics
duration: 14min
completed: 2026-06-15
---

# Phase 5 Plan 01: Lean Skills & SSOT — RED-first links-test Summary

**A plain-node `engine/verify/links-test.mjs` that link-checks every repo-anchored backtick path across the harness's live instruction surface (RED on the 2 `library/` rename leftovers), and proves via SSOT + preservation proxies that the about-to-be-deduped facts still live in their canonical homes and every skill keeps its procedure markers.**

## Performance

- **Duration:** ~14 min
- **Started:** 2026-06-15T19:02:00Z (approx)
- **Completed:** 2026-06-15T19:16:35Z
- **Tasks:** 2 (one TDD plan; single RED artifact)
- **Files modified:** 1 created

## Accomplishments
- New `engine/verify/links-test.mjs` — 3 invariants in one runnable guard (link existence, SSOT proxy, preservation proxy).
- RED-first: exits non-zero on EXACTLY the 2 known dead links (D1 `doctrine/principles.md` → `library/patterns/imagery-tiers.md`; D2 `research/README.md` → `library/sources.md`) plus the regression-anchor assertion that names both — for the right reason (existsSync miss), not a crash.
- 197 other repo-anchored paths across 35 live instruction files all resolve — zero false-FAIL on bare project artifacts, `$WORKSPACE` tokens, `#anchor` fragments, or slash-commands.
- All 6 SSOT-proxy + 14 preservation-proxy assertions GREEN now (the safety net for 05-02's dedup).
- All 5 prior suites remain GREEN; only `engine/verify/links-test.mjs` was committed (owner WIP untouched).

## Task Commits

This is a `type: execute` / `tdd: true` plan whose deliverable is a single RED-first test file; both tasks (link check + proxies) were written into one cohesive file and committed once as the RED artifact:

1. **Task 1 + Task 2: links-test.mjs (link guard + SSOT + preservation proxies)** — `63e3e71` (test)

**Plan metadata:** (final docs commit — this SUMMARY + STATE + ROADMAP + REQUIREMENTS)

## Files Created/Modified
- `engine/verify/links-test.mjs` — Generalizes the entrypoint-links path-extraction idiom over the full skills/agents/doctrine/criterion/README/CLAUDE.md/research surface; adds the tightened `isRepoAnchored` gate, `<owner>`/`<active>` → `criterion/profiles/miguel` resolution, `#anchor`-fragment + trailing-punctuation stripping; per-path existsSync + a `no library/ leftovers` regression anchor; SSOT-proxy (pipeline §B rings/5-dimensions/menu, gates GATE 1 closure, criterion mark-gen law, slop-tells ratified tell) + preservation-proxy (bench/direction/brand/analyst procedure markers).

## Decisions Made
- **`library/` is a REPO_ROOT.** The two dead paths begin with `library/`, the former top-level renamed to `primitives/`. Without `library/` in `REPO_ROOTS`, `isRepoAnchored` would skip them and the RED would never fire. Adding it makes them existence-checked (dead now) and makes the regression-anchor assertion meaningful.
- **Strip `#anchor` fragments before existsSync.** `doctrine/orchestration.md#capability-model-table` appears in 9 agent bodies; the file exists, only the fragment doesn't. A markdown link checker resolves the file, not the fragment. This avoids 9 false-FAILs against the LOCKED capability→model table (05-RESEARCH "do not regress").
- **New sibling test, not an extension of clean-test.mjs** (05-RESEARCH Open Question 1 recommendation) — distinct invariant, keeps clean-test cohesive.

## Deviations from Plan

The plan's `<interfaces>` block specified the extraction loop and the `isRepoAnchored` predicate but did NOT enumerate `#anchor`-fragment handling or include `library/` in `REPO_ROOTS`. Both were required for the test to be RED for the RIGHT reason rather than crashing or false-FAILing. Classifying these as Rule 3 (blocking — the test could not achieve its stated RED-for-the-right-reason contract without them):

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Strip intra-file `#anchor` fragments before existsSync**
- **Found during:** Task 1 (link-existence check) — pre-write probe
- **Issue:** `doctrine/orchestration.md#capability-model-table` (in all 9 agent bodies) failed existsSync because the `#fragment` made the token a non-existent "file." This would have produced 9 false-FAILs against the explicitly LOCKED capability→model table.
- **Fix:** Added `.replace(/#.*$/, "")` to the cleaning chain (anchors are intra-file refs, not separate files).
- **Files modified:** engine/verify/links-test.mjs
- **Verification:** Probe + final run show those 9 paths GREEN; only the 2 `library/` paths RED.
- **Committed in:** 63e3e71

**2. [Rule 3 - Blocking] Add `library/` to REPO_ROOTS so the dead paths are checked**
- **Found during:** Task 1 — pre-write probe
- **Issue:** The 2 dead paths start with `library/`, which was NOT in `REPO_ROOTS`, so `isRepoAnchored` skipped them → MISSING=0, the RED never fired (the test would wrongly PASS).
- **Fix:** Added `"library/"` to `REPO_ROOTS`. The former top-level's paths must resolve; they don't → RED.
- **Files modified:** engine/verify/links-test.mjs
- **Verification:** Final run shows exactly 2 ✗ existence checks + the regression anchor naming both, exit 1.
- **Committed in:** 63e3e71

**3. [Rule 3 - Blocking] Trailing prose-punctuation strip on extracted tokens**
- **Found during:** Task 1 — pre-write probe
- **Issue:** Backtick tokens embedded in prose can carry a trailing `.`/`,`/`)`/`]` that would corrupt the path and false-FAIL.
- **Fix:** Added `.replace(/[.,;:)\]]+$/, "")` after fragment stripping. Verified it does not over-trim valid `.md` paths (the `.md` is followed by a non-stripped boundary, not a trailing punctuation run).
- **Files modified:** engine/verify/links-test.mjs
- **Verification:** 197 valid paths all resolve; no path mangled.
- **Committed in:** 63e3e71

---

**Total deviations:** 3 auto-fixed (all Rule 3 — blocking; required for RED-for-the-right-reason). No scope creep: only `engine/verify/links-test.mjs` was touched.
**Impact on plan:** Strengthened the test's correctness; the plan's stated RED behavior (exactly D1+D2, no false-FAIL) is achieved precisely.

## Issues Encountered
- The `git commit` diff-stat printed "0 insertions" due to a display quirk; verified the committed blob is 199 lines via `git show HEAD:engine/verify/links-test.mjs | wc -l`. Content intact.

## TDD Gate Compliance
This plan is `type: execute` with `tdd="true"` tasks. The deliverable is itself the RED artifact (a RED-first guard whose subject is the harness docs, not yet-to-be-written code). The single `test(05-01)` commit `63e3e71` is the RED gate. The GREEN gate (the link assertions going green) is Plan 05-02's responsibility — by design (the proxies are GREEN now and must stay GREEN; the link assertions are RED now and 05-02 flips them). No `feat` commit is expected in THIS plan; the RED-first split is intentional and documented in the plan's `<objective>`.

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- 05-02 can now make a verifiable change: fix the 2 `library/`→`primitives/` path tokens (D1, D2) and dedup the bench/analyst restatements + brand mark-gen law → the link assertions go GREEN while the SSOT + preservation proxies stay GREEN (the anti-over-strip net).
- Run command for 05-02 + the phase gate: `node engine/verify/links-test.mjs` (expect GREEN after the 2 path fixes); full suite still green.
- No blockers.

## Self-Check: PASSED

- FOUND: `engine/verify/links-test.mjs`
- FOUND: `.planning/phases/05-lean-skills-ssot/05-01-SUMMARY.md`
- FOUND commit: `63e3e71`

---
*Phase: 05-lean-skills-ssot*
*Completed: 2026-06-15*
