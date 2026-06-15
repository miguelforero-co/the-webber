---
phase: 4
slug: spec-driven-design-contract
status: passed
verified: 2026-06-15
---

# Phase 4 — Verification

**Verdict: PASSED.** The criterion is now de-historicized active law, every taste rule preserved, the contract written — with one confirmatory manual review remaining (owner's eye on taste fidelity).

## Evidence (orchestrator-run)

| Truth | Requirement | Result |
|-------|-------------|--------|
| `node engine/verify/clean-test.mjs` → PASS (61 checks: preservation x30 ✓, sediment-absence x11 ✓, contract x3 ✓) | SPEC-01/02/03 | ✓ |
| Owner's new rules survived (Ghosting text scrim, Redundant decorative line, brand ALWAYS generated, cross-sibling convergence) | SPEC-02 (preservation) | ✓ |
| No dated provenance remains in criterion/+doctrine (`RATIFIED —`, `Proven 2026`, `owner-approved 2026`, `harness run N`, `living document`) | SPEC-02 | ✓ |
| `doctrine/spec-driven-design.md` exists AND referenced from CLAUDE.md | SPEC-03 | ✓ |
| cases.md: all 5 cases kept, run-tags gone (convert all, delete none) | SPEC-02 | ✓ |
| Full regression suite green (gate-guard, entrypoint-links, gate-check, state-analyzer) | regression | ✓ |

## Scope discipline
- Touched criterion/ (7 files) + doctrine/{principles,orchestration} + new doctrine/spec-driven-design.md + CLAUDE.md (one line) + (the clean-test was extended in 04-01). NO primitives/research de-dating (Phase 6), NO skill-wiring/dedup (Phase 5), NO re-doing Phase 3, model table + gates.md + pipeline.md untouched.
- Owner WIP absorbed: rules + their "why" kept, dated form never committed separately. Owner's unrelated .claude/skills/* + assets/ edits left uncommitted.

## Manual confirmation remaining (confirmatory, not a gap)
Owner reviews the before/after of `criterion/profiles/miguel/*` to confirm taste fidelity — the preservation grep is the deterministic proxy; final fidelity is the owner's eye. Diff: `git show 26adae7` (criterion) and `git show 360e795` (doctrine + contract).

The harness now states its own contract once (Spec-driven Design), and the criterion reads as law you obey — not a logbook you append to.
