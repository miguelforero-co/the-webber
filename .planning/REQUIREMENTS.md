# Requirements: The Webber — Spec-driven Design Rebuild

**Defined:** 2026-06-15
**Core Value:** Zero accumulative state — delete every project/run artifact and the harness is still intact and runnable; no run ever writes sediment back into the harness.

## v1 Requirements

Requirements for this restructure milestone. Each maps to exactly one roadmap phase.

### Gate Repair (critical, urgent)

- [x] **GATE-01**: Gate enforcement runs deterministically whether or not run-state exists — the Stop hook never silently `exit(0)`s into a no-op when its state location is absent
- [x] **GATE-02**: The session entrypoint (`CLAUDE.md`) points only at files that exist; a fresh or resuming session loads correctly with zero dead references

### State Externalization

- [x] **STATE-01**: All per-project run state (progress ledgers, run logs, session handoff) is written to `$WORKSPACE/<project>/`, never inside the harness repo
- [x] **STATE-02**: The harness passes the "clean test" — deleting all project/run state leaves the harness intact and runnable (verifiable by a check)
- [x] **STATE-03**: A resuming session loads project status from a compact source co-located with the project, not from in-harness state files

### Retro De-accumulation

- [x] **RETRO-01**: Retro writes its per-run learnings only to the project workspace (e.g. `$WORKSPACE/<project>/RETRO.md`) and never appends into harness `primitives/`, `criterion/`, `doctrine/`, or `research/`
- [x] **RETRO-02**: Harness spec improvements happen as deliberate, owner-reviewed edits (a proposed diff), never as an automatic write-back triggered by a project run

### Spec-driven Design

- [x] **SPEC-01**: The owner's criterion is expressed as do/don't instructions referenced by the skills that need them (permeating the spec), not a siloed folder that accumulates
- [x] **SPEC-02**: Criterion, doctrine, and primitives are de-historicized — no per-run provenance tags, dated case logs, or "how to add" growth contracts; a rule is the current rule, edited in place
- [x] **SPEC-03**: The harness has one documented "Spec-driven Design" contract stating the loop and the zero-accumulation invariant, referenced from the entrypoint

### Lean Skills & Single Source of Truth

- [x] **LEAN-01**: Skills are thin orchestrators that reference shared doctrine/criterion (progressive disclosure) instead of restating pipeline/gate/dimension definitions
- [x] **LEAN-02**: Every fact has exactly one canonical home and every cross-reference resolves to an existing file (zero dead links, verifiable)

### Hygiene & Orphans

- [x] **HYG-01**: Build/run history (`docs/genesis/`, run histories) is archived out of the running harness, leaving only load-bearing docs
- [x] **HYG-02**: Reference/primitive material is timeless (no dated freshness sweeps) and image-model routing has one canonical, correct table (the `gpt-image-1.5` contradiction resolved)
- [x] **HYG-03**: Orphaned code/scaffolding is wired in or removed — `engine/evaluator/verdict.mjs`, `scripts/genimg.ts` home, stale `.gitkeep` files, and `library/`→`primitives/` leftovers

### Invocable System (cross-agent, state-of-the-art)

> Promoted from v2 → v1 after the owner clarified the end-goal: The Webber must be a system you **invoke in any project** (like GSD), not a folder you open. Owner refined (2026-06-15): **state-of-the-art and cross-agent — usable with ANY agent (Claude Code, Codex, Antigravity, Gemini, …), not locked to one runtime.** Mirrors GSD's multi-runtime model (detect agent → emit the right entrypoint).

- [x] **DIST-01**: The harness is a distributable package with an installer that detects the agent/runtime and installs it into the correct home with the correct per-agent entrypoint (`CLAUDE.md` for Claude Code; `AGENTS.md` for Codex/Antigravity/others), invocable from an arbitrary project dir without copying the organism into it
- [x] **DIST-02**: Invoking the harness in any project (any supported agent) starts the full pipeline loop and writes ALL run state/outputs to that project's workspace, never back into the harness distribution
- [x] **DIST-03**: The neutral core (doctrine/criterion/primitives/engine) stays single-source; per-agent adapters are GENERATED from it (no duplicated per-runtime copies); the loop is deterministic + self-describing — verifiable by installing into a fresh throwaway project under ≥2 agents and invoking cold
- [x] **DIST-05**: A universal, agent-agnostic instruction surface (`AGENTS.md` standard) so agents without Claude-specific features can still drive the pipeline

## v2 Requirements

Deferred — acknowledged but not in this milestone.

### Distribution polish

- **DIST-04**: A compact JSON status resolver (`webber-tools query`) analogous to GSD's `gsd-tools query init` (nice-to-have; the conductor can read state via `engine/state.mjs` until then)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Rebuilding the pipeline spine | Diagnosis proved it sound — restructure is surgical, not greenfield |
| Changing generated-site design quality | This milestone is harness structure, not site aesthetics |
| Adding new pipeline phases / specialist roles | Restructure existing, don't expand |
| Removing criterion as a concept | Criterion stays as law; it changes form (instructions that permeate), not existence |
| Publishing to a public registry (npm publish) | Invocable install to a runtime home is in scope (Phase 7, DIST-01); public distribution is not |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| GATE-01 | Phase 1 | Complete |
| GATE-02 | Phase 1 | Complete |
| STATE-01 | Phase 2 | Complete |
| STATE-02 | Phase 2 | Complete |
| STATE-03 | Phase 2 | Complete |
| RETRO-01 | Phase 3 | Complete |
| RETRO-02 | Phase 3 | Complete |
| SPEC-01 | Phase 4 | Complete |
| SPEC-02 | Phase 4 | Complete |
| SPEC-03 | Phase 4 | Complete |
| LEAN-01 | Phase 5 | Complete |
| LEAN-02 | Phase 5 | Complete |
| HYG-01 | Phase 6 | Complete |
| HYG-02 | Phase 6 | Complete |
| HYG-03 | Phase 6 | Complete |
| DIST-01 | Phase 7 | Complete |
| DIST-02 | Phase 7 | Complete |
| DIST-03 | Phase 7 | Complete |
| DIST-05 | Phase 7 | Complete |

**Coverage:**
- v1 requirements: 19 total
- Mapped to phases: 19 ✓
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-15*
*Last updated: 2026-06-15 after roadmap creation*
