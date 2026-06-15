# Requirements: The Webber — Spec-driven Design Rebuild

**Defined:** 2026-06-15
**Core Value:** Zero accumulative state — delete every project/run artifact and the harness is still intact and runnable; no run ever writes sediment back into the harness.

## v1 Requirements

Requirements for this restructure milestone. Each maps to exactly one roadmap phase.

### Gate Repair (critical, urgent)

- [x] **GATE-01**: Gate enforcement runs deterministically whether or not run-state exists — the Stop hook never silently `exit(0)`s into a no-op when its state location is absent
- [x] **GATE-02**: The session entrypoint (`CLAUDE.md`) points only at files that exist; a fresh or resuming session loads correctly with zero dead references

### State Externalization

- [ ] **STATE-01**: All per-project run state (progress ledgers, run logs, session handoff) is written to `$WORKSPACE/<project>/`, never inside the harness repo
- [ ] **STATE-02**: The harness passes the "clean test" — deleting all project/run state leaves the harness intact and runnable (verifiable by a check)
- [ ] **STATE-03**: A resuming session loads project status from a compact source co-located with the project, not from in-harness state files

### Retro De-accumulation

- [ ] **RETRO-01**: Retro writes its per-run learnings only to the project workspace (e.g. `$WORKSPACE/<project>/RETRO.md`) and never appends into harness `primitives/`, `criterion/`, `doctrine/`, or `research/`
- [ ] **RETRO-02**: Harness spec improvements happen as deliberate, owner-reviewed edits (a proposed diff), never as an automatic write-back triggered by a project run

### Spec-driven Design

- [ ] **SPEC-01**: The owner's criterion is expressed as do/don't instructions referenced by the skills that need them (permeating the spec), not a siloed folder that accumulates
- [ ] **SPEC-02**: Criterion, doctrine, and primitives are de-historicized — no per-run provenance tags, dated case logs, or "how to add" growth contracts; a rule is the current rule, edited in place
- [ ] **SPEC-03**: The harness has one documented "Spec-driven Design" contract stating the loop and the zero-accumulation invariant, referenced from the entrypoint

### Lean Skills & Single Source of Truth

- [ ] **LEAN-01**: Skills are thin orchestrators that reference shared doctrine/criterion (progressive disclosure) instead of restating pipeline/gate/dimension definitions
- [ ] **LEAN-02**: Every fact has exactly one canonical home and every cross-reference resolves to an existing file (zero dead links, verifiable)

### Hygiene & Orphans

- [ ] **HYG-01**: Build/run history (`docs/genesis/`, run histories) is archived out of the running harness, leaving only load-bearing docs
- [ ] **HYG-02**: Reference/primitive material is timeless (no dated freshness sweeps) and image-model routing has one canonical, correct table (the `gpt-image-1.5` contradiction resolved)
- [ ] **HYG-03**: Orphaned code/scaffolding is wired in or removed — `engine/evaluator/verdict.mjs`, `scripts/genimg.ts` home, stale `.gitkeep` files, and `library/`→`primitives/` leftovers

## v2 Requirements

Deferred — acknowledged but not in this milestone.

### Distribution

- **DIST-01**: Package the harness as a versioned, replaceable distribution (npm-style clean install like GSD)
- **DIST-02**: A compact JSON status resolver (`webber-tools query`) analogous to GSD's `gsd-tools query init`

## Out of Scope

| Feature | Reason |
|---------|--------|
| Rebuilding the pipeline spine | Diagnosis proved it sound — restructure is surgical, not greenfield |
| Changing generated-site design quality | This milestone is harness structure, not site aesthetics |
| Adding new pipeline phases / specialist roles | Restructure existing, don't expand |
| Removing criterion as a concept | Criterion stays as law; it changes form (instructions that permeate), not existence |
| npm packaging / distribution mechanism | Adopt GSD patterns, not its packaging, this milestone (see v2) |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| GATE-01 | Phase 1 | Complete |
| GATE-02 | Phase 1 | Complete |
| STATE-01 | Phase 2 | Pending |
| STATE-02 | Phase 2 | Pending |
| STATE-03 | Phase 2 | Pending |
| RETRO-01 | Phase 3 | Pending |
| RETRO-02 | Phase 3 | Pending |
| SPEC-01 | Phase 4 | Pending |
| SPEC-02 | Phase 4 | Pending |
| SPEC-03 | Phase 4 | Pending |
| LEAN-01 | Phase 5 | Pending |
| LEAN-02 | Phase 5 | Pending |
| HYG-01 | Phase 6 | Pending |
| HYG-02 | Phase 6 | Pending |
| HYG-03 | Phase 6 | Pending |

**Coverage:**
- v1 requirements: 15 total
- Mapped to phases: 15 ✓
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-15*
*Last updated: 2026-06-15 after roadmap creation*
