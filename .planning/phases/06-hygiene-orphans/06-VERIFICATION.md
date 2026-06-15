---
phase: 6
slug: hygiene-orphans
status: passed
verified: 2026-06-15
---

# Phase 6 — Verification

**Verdict: PASSED.** The running harness now contains only load-bearing, timeless, correct, wired material.

## Evidence (orchestrator-run)

| Truth | Requirement | Result |
|-------|-------------|--------|
| `node engine/verify/clean-test.mjs` + `node engine/verify/links-test.mjs` → PASS (de-date + image-SSOT + preservation + collision-guard all green; archive broke no links) | HYG-01/02/03 | ✓ |
| 5 genesis docs archived to docs/genesis/ARCHIVE/ (+README); flow-fix-no-library-bias.md kept (6 live cites) | HYG-01 | ✓ |
| No dated provenance tags in primitives/ + research/ (`VERIFIED 2026-` etc. gone; timeless content preserved) | HYG-02 | ✓ |
| One image-routing table: imagery-tiers.md canonical; brand-prompting → pointer; the gpt-image-1.5 in-harness contradiction resolved | HYG-02 | ✓ |
| verdict.mjs + evaluator/test.mjs + README para removed; empty evaluator/ dir dropped; 6 stale .gitkeep removed; genimg.ts untouched | HYG-03 | ✓ |
| Full regression suite green (gate-guard, entrypoint-links, gate-check, state-analyzer) | regression | ✓ |

## Scope discipline
- Wired engine logic untouched (gate-check, state, slop-detector/detect + their tests). Global ~/CLAUDE.md NOT edited. Phases 1-5 outcomes preserved.
- Owner WIP in the 4 overlap files (sources.md, imagery-tiers.md, commerce-presence.md, brand-prompting.md) left unstaged; only de-date hunks committed (per-hunk staging).

## Manual checkpoint flagged for the owner
The GLOBAL `~/CLAUDE.md` still routes transparency to `gpt-image-1.5` (unavailable on this account); the harness now single-sources routing in `primitives/patterns/imagery-tiers.md`. The owner decides whether to update the global cross-project file. `scripts/genimg.ts` remains the owner's untracked personal tool, unreferenced by the harness.

Structural cleanup is complete. Only the invocability capstone (Phase 7) remains.
