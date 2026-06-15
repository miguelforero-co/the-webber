---
phase: 3
slug: retro-deaccumulation
status: passed
verified: 2026-06-15
---

# Phase 3 — Verification

**Verdict: PASSED.** The root-cause contamination channel is closed. A project run can no longer mutate the harness spec as a side effect.

## Evidence (orchestrator-run)

| Truth | Requirement | Result |
|-------|-------------|--------|
| `node engine/verify/clean-test.mjs` → PASS (17 assertions incl. the 3 new retro assertions) | RETRO-01/02 | ✓ |
| `grep -nE '(write\|append\|promote\|edit\|add).{0,40}(primitives/\|criterion/\|doctrine/\|research/)' retro/SKILL.md` → no matches | RETRO-01 | ✓ |
| retro/SKILL.md writes learnings only to `$WORKSPACE/<slug>/RETRO.md` + a "Proposed harness changes (owner-review — NOT auto-applied)" section | RETRO-01/02 | ✓ |
| retro no longer calls `scripts/primitives-index.ts` | RETRO-01 | ✓ |
| BOTH enforcement sites reframed: retro/SKILL.md drops "failed retro/must mutate"; webber/SKILL.md:55 drops "the harness must improve" (keeps "retro is part of done") | RETRO-02 | ✓ |
| principles.md:25 accumulation clause reconciled ("never an automatic write-back") | RETRO-02 | ✓ |
| Full regression suite green (gate-guard, entrypoint-links, gate-check, state-analyzer) | regression | ✓ |

## Scope discipline
- Exactly 3 harness files changed (retro/SKILL.md, webber/SKILL.md, principles.md) + the test extension. No criterion-content reshape, no provenance-tag stripping (Phase 4), no engine/gate-guard/CLAUDE/spine/model-table edits.
- principles.md changed by the single :25 clause; owner's adjacent unstaged hunks were preserved (line-level staging).
- Owner's ~13 unrelated working-tree edits untouched.

The harness now learns nothing by itself: improvements are owner-reviewed proposals captured with the project, never auto-appended into the harness. A no-change retro is valid.
