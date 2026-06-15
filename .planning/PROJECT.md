# The Webber — Spec-driven Design Rebuild

## What This Is

The Webber is an agentic harness that designs award-grade websites from a single instruction by referencing massively and "stealing with criterion." This milestone restructures it into a **clean, non-accumulative "Spec-driven Design" harness** — the design-world analog of GSD's spec-driven *development*. The end-goal is an **invocable system like GSD**: not a folder you open, but something installed to a runtime home that you invoke in *any* project to start the full design pipeline (Phase 7). The harness must be a tightly-defined repository whose only contents are its current spec (doctrine, criterion-as-instructions, neutral primitives, skills, engine); all per-project and per-run state lives **outside** the harness, and improvements **modify the spec in place** rather than appending history.

## Core Value

**Zero accumulative state.** A fresh session must be able to delete every project/run artifact and still hold an intact, runnable harness — and the harness must never learn or grow by silently writing run-specific sediment back into itself. If this holds, every other quality follows; if it fails, the harness rots exactly as it does today.

## Requirements

### Validated

<!-- What the existing harness already does well — confirmed by the four-investigation diagnosis (2026-06-15). Locked; do not regress. -->

- ✓ The pipeline spine is consistent — `fase → skill → artefacto → gate-check` lines up across all 10 phases — existing
- ✓ Model routing is single-sourced — the capability→model table in `doctrine/orchestration.md` is the one source; agent bodies carry zero model names — existing
- ✓ Design references are hunted fresh per project into the workspace, never stored in the organism (bench) — existing
- ✓ A deterministic engine exists (gate-check, slop-detector, state analysis) wired to the skills that use it — existing

### Active

<!-- The restructure scope. Hypotheses until shipped and verified. Full detail in REQUIREMENTS.md. -->

- [ ] **GATE** — Repair the critical regression: gate enforcement and the session entrypoint are broken on disk today (deleting `state/` made the Stop hook silently `exit(0)`; `CLAUDE.md` sends sessions to a deleted file)
- [ ] **STATE** — Move all per-project/run state out of the harness into the project workspace (GSD `.planning/` model)
- [ ] **RETRO** — Neutralize the retro write-back loop: learnings go to the project, spec changes are deliberate reviewed edits, never auto-appends
- [ ] **SPEC** — Make the owner's criterion do/don't *instructions that permeate the spec*, de-historicize all docs, and write the single "Spec-driven Design" contract
- [ ] **LEAN** — Thin the skills into orchestrators that reference shared doctrine/criterion (progressive disclosure), one canonical home per fact, zero dead links
- [ ] **HYGIENE** — Archive build/run history out of the harness, de-date references, resolve the image-model contradiction, and wire or remove orphaned code/scaffolding

### Out of Scope

<!-- Explicit boundaries to prevent scope creep. -->

- Rebuilding the pipeline spine from scratch — the diagnosis proved it is sound; this is surgical, not greenfield
- Changing the *design output quality* of generated sites — this milestone is about harness structure, not site aesthetics
- Adding new pipeline phases or specialist roles — restructure existing, don't expand
- Migrating the harness to a different runtime/distribution mechanism (npm packaging like GSD) — adopt GSD's *patterns*, not its packaging, for now
- Removing the owner's criterion as a concept — criterion stays as law; it changes *form* (instructions that permeate) not *existence*

## Context

**The diagnosis (2026-06-15).** Four parallel investigations (accumulation audit, GSD benchmark study, redundancy/SSOT audit, wiring/coherence trace) converged on a clear picture, captured in `.planning/research/DIAGNOSIS.md`:

- **Contamination is real and has a single root cause:** the `retro` skill is *designed* to write per-run learnings back into the harness (`retro/SKILL.md:11,22,25,28`), gated as mandatory (`:8`). Git proof: `87ac627 retro(dental-kids): feed verified imagery primitive`.
- **State lives inside the organism:** `state/PROGRESS-*.md`, `state/runs/`, `state/STATE.md` are per-project sediment versioned in-repo. The harness fails GSD's "clean test."
- **Historical sediment everywhere:** dated `research/` captures, provenance tags incrusted in doctrine/profiles, and ~1,100 lines of executed build plans in `docs/genesis/` that no live doc reads.
- **A critical regression is live now:** the staged deletion of `state/` silently disabled gate enforcement (`gate-guard.mjs:21` exits 0 when `state/` is absent) and broke the session entrypoint (`CLAUDE.md:6`).
- **The good news:** the spine is clean and the fixes are surgical — excisions plus moving the state boundary plus adopting GSD's `@`-include progressive disclosure for skills.

**The benchmark.** GSD ("Git. Ship. Done.") keeps its framework static and replaceable while all state lives in `.planning/`; its learnings/intel/memory **never** write back into the framework, and `LEARNINGS.md` overwrites rather than appends. The Webber should mirror this: framework is the spec, state lives outside, the framework changes only by deliberate edit.

**The owner's framing:** *GSD is Spec-driven Development; The Webber is Spec-driven Design.* The criterion is instructions (do/don't) that should permeate the system's instructions, not sit in a siloed folder that accumulates.

## Constraints

- **Invariant**: Zero accumulative state — no run can write sediment back into the harness; improvements modify the spec in place. (Owner's law; outranks all else.)
- **Preserve**: The clean pipeline spine and single-sourced model table must not regress.
- **Compatibility**: Outputs and all run state go to `$WORKSPACE/<project>/` per `webber.config.json`; never write site code or run state inside the-webber.
- **Tech**: Markdown skills/doctrine + a small Node engine (`engine/*.mjs`, `scripts/*.ts`) + Claude Code hooks. Keep this stack.
- **Language**: All repo artifacts in English; owner conversation in Spanish.
- **Safety**: Do not let the GSD `generate-claude-md` step overwrite The Webber's own `CLAUDE.md` entrypoint.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Treat the rebuild as a GSD project (Spec-driven Design) | Owner named GSD as the structural benchmark and asked to "use GSD to build the plan and phases" | — Pending |
| Criterion becomes do/don't instructions woven into the spec, not a siloed accumulating folder | Owner: "el criterio son instrucciones… eso debería permear a todas las instrucciones del sistema" | — Pending |
| State + learnings live outside the harness (GSD `.planning/` model) | Diagnosis confirmed in-harness state is the structural contamination; GSD proves the clean alternative | — Pending |
| Retro proposes reviewed spec diffs; never auto-appends run learnings | Retro is the root-cause write-back engine; severing it satisfies the zero-accumulation invariant | — Pending |
| Skip GSD's generic domain/stack/features research | The four-investigation diagnosis is a deeper, purpose-built substitute | ✓ Good |
| Standard granularity (5-8 phases), Opus (Quality) for planning agents | Owner choices; matches scientific, step-by-step method and "no escatimes" | ✓ Good |
| Invocable distribution is the end-goal (Phase 7; DIST promoted v2→v1) | Owner: "yo abro esto en un proyecto y él empieza todo ese flujo… como get shit done" | — Pending |
| Run the rebuild autonomously — advance through phases without per-gate approval | Owner: "Dale avanza, tú ya tienes la indicación" | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-15 after initialization*
