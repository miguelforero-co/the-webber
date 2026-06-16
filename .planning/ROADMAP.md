# Roadmap: The Webber — Spec-driven Design Rebuild

## Overview

A brownfield, surgical restructure of The Webber into a clean, non-accumulative "Spec-driven Design" harness — the design-world analog of GSD's spec-driven *development*. The diagnosis (`.planning/research/DIAGNOSIS.md`) proved the pipeline spine and single-sourced model table are sound; this milestone does **not** rebuild them. It repairs a live critical regression (gates silently disabled, entrypoint pointing at a deleted file), relocates all per-project/run state out of the harness into `$WORKSPACE/<project>/`, severs the retro write-back loop that re-accumulates sediment, rewrites the criterion as do/don't instructions that permeate the spec, thins the skills via `@`-include progressive disclosure with zero dead links, and clears the historical/orphan detritus. Each phase restores or hardens one structural property; together they make the harness pass the clean test.

**Definition of done (whole milestone):** You can `rm -rf` all project/run state and the harness remains intact, runnable, with gates enforced and zero dead references — and no project run can write sediment back into the harness.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

- [x] **Phase 1: Gate Repair** - Restore deterministic gate enforcement and a non-dangling session entrypoint
- [x] **Phase 2: State Externalization** - Move all per-project/run state out of the harness into `$WORKSPACE/<project>/`; pass the clean test
- [x] **Phase 3: Retro De-accumulation** - Sever the write-back loop; learnings go to the project, spec edits become reviewed diffs
- [x] **Phase 4: Spec-driven Design Contract** - Criterion as permeating instructions, de-historicized docs, one named contract
- [x] **Phase 5: Lean Skills & SSOT** - Thin skills via progressive disclosure; one canonical home per fact; zero dead links
- [x] **Phase 6: Hygiene & Orphans** - Archive build/run history, de-date references, resolve the image-model contradiction, wire-or-remove orphans
- [x] **Phase 7: Invocable Distribution** - Package the harness so it installs to a runtime home and runs its full pipeline when invoked in ANY project (like GSD), state in the project workspace

## Phase Details

### Phase 1: Gate Repair
**Goal**: The deterministic safety net every later phase relies on works again — gates enforce regardless of run-state location, and a fresh session loads with zero dead references.
**Depends on**: Nothing (first phase — fixes the live regression that blocks everything)
**Requirements**: GATE-01, GATE-02
**Success Criteria** (what must be TRUE):
  1. The Stop hook (`gate-guard.mjs`) never silently `exit(0)`s into a no-op because its state location is absent — gate enforcement runs deterministically whether or not run-state exists.
  2. A pending gate whose artifact is missing/empty blocks stop (exit 2 + actionable stderr); a satisfied gate passes — verifiable by simulating both.
  3. Opening a fresh or resuming session via `CLAUDE.md` loads correctly: every path it points at exists, with no reference to the deleted `state/` tree.
**Plans**: 2 plans
Plans:
- [x] 01-01-PLAN.md — GATE-01: location-agnostic Stop-hook enforcement (scan `$WORKSPACE/<slug>/PROGRESS.md`, fail loud on unresolvable config) + repoint conductor directive + hook README coherence + new subprocess test
- [x] 01-02-PLAN.md — GATE-02: hand-edit CLAUDE.md session-start to the live `engine/state.mjs` analyzer (zero `state/` dead refs) + new link-existence test
**Notes**: GATE's *correctness* fix must stay unblocked. The hook reads its pending-gate directive from a state location — Phase 1 may either make enforcement location-agnostic now and let Phase 2 finalize the new home, or land the hook fix together with the new state location if that proves cleaner. Either way, leaving Phase 1 with gates verifiably enforcing is the gate for Phase 1 itself. Do NOT regress the phase→skill→artifact→gate-check spine or `engine/verify/gate-check.mjs`.

### Phase 2: State Externalization
**Goal**: Every per-project/run artifact lives in `$WORKSPACE/<project>/`, never in the harness repo — and the harness provably survives deletion of all such state.
**Depends on**: Phase 1 (enforcement must be sound before its state substrate moves; sequence adjacently — GATE-01's location-independent design and STATE-01 are tightly coupled)
**Requirements**: STATE-01, STATE-02, STATE-03
**Success Criteria** (what must be TRUE):
  1. Progress ledgers, run logs, and session handoff are written to `$WORKSPACE/<project>/`; no skill or hook writes `PROGRESS-*.md`, `runs/`, or `STATE.md` inside the harness (the writers in `webber/SKILL.md`, `direction/SKILL.md`, `retro/SKILL.md` are repointed).
  2. The harness passes a "clean test": after deleting all project/run state, the harness is intact and runnable, and gates still enforce — verifiable by a check.
  3. A resuming session loads project status from a compact source co-located with the project (in `$WORKSPACE/<project>/`), not from in-harness state files; the entrypoint reflects this.
**Plans**: 2 plans
Plans:
- [x] 02-01-PLAN.md — Clean-test (RED): engine/verify/clean-test.mjs proving no state/ dir, no residual in-harness state write targets, gates still enforce (STATE-02)
- [x] 02-02-PLAN.md — Repoint the 5 writers + 2 concept refs to $WORKSPACE/<slug>/PROGRESS.md; drop global state/STATE.md + dead state/roadmap.md; turn clean-test GREEN (STATE-01, STATE-03)
**Notes**: `engine/state.mjs` already analyzes `$WORKSPACE/<slug>/` and is NOT dead (naming collision with the deleted `state/` dir) — reuse, don't rebuild. Resolve the location contradiction the diagnosis flagged (hook read ledgers in-harness while gate-check operated on the workspace).

### Phase 3: Retro De-accumulation
**Goal**: The harness stops learning by silently writing run-specific sediment into itself — the root-cause contamination channel is closed; improvements become deliberate, reviewed edits.
**Depends on**: Phase 2 (retro writes learnings to the project workspace, which must exist as the externalized state target first)
**Requirements**: RETRO-01, RETRO-02
**Success Criteria** (what must be TRUE):
  1. Retro writes per-run learnings only to `$WORKSPACE/<project>/RETRO.md` and never appends into harness `primitives/`, `criterion/`, `doctrine/`, or `research/` — the `retro/SKILL.md` auto-write-back steps (`:11,12,22,25,28`) no longer mutate the harness.
  2. Any harness spec improvement a run surfaces is captured as a proposed, owner-reviewed diff — never an automatic write-back triggered by the run itself.
  3. The "retro is not done until it changes the harness" enforcement is reframed so a clean run can complete without mutating the spec (a no-change retro is valid).
**Plans**: 2 plans
Plans:
- [x] 03-01-PLAN.md — Extend clean-test.mjs with RETRO-01/02 write-verb-scoped assertions (Wave 0, RED-first)
- [x] 03-02-PLAN.md — Rewrite retro/SKILL.md to project-only capture + reframe both enforcement sites (webber:55) + principles:25 clause (turns clean-test GREEN)

### Phase 4: Spec-driven Design Contract
**Goal**: The owner's criterion lives as do/don't instructions woven into the spec rather than a siloed accumulating folder, every doc is de-historicized, and the harness states its own loop and invariant once.
**Depends on**: Phase 3 (de-accumulation must be in force before reshaping criterion into permeating instructions, so the new form starts clean)
**Requirements**: SPEC-01, SPEC-02, SPEC-03
**Success Criteria** (what must be TRUE):
  1. The criterion is expressed as do/don't instructions referenced by the skills that need them (it permeates the spec); it is no longer a folder whose files accumulate per-run provenance.
  2. Criterion, doctrine, and primitives are de-historicized — no per-run provenance tags (`RATIFIED — dental-kids/BRAVA v1`), dated case logs, or "how to add" growth contracts remain; a rule reads as the current rule, edited in place.
  3. One documented "Spec-driven Design" contract exists stating the loop and the zero-accumulation invariant, referenced from `CLAUDE.md` (edited deliberately as a spec file, never regenerated).
**Plans**: 2 plans
Plans:
- [x] 04-01-PLAN.md — Wave 0: extend clean-test.mjs with PRESERVATION (green-now) + SEDIMENT-ABSENCE (red-now) + contract assertions
- [x] 04-02-PLAN.md — Wave 1: de-historicize criterion/ + doctrine, absorb owner WIP, write spec-driven-design.md + CLAUDE.md link (turns clean-test green)
**Notes**: `CLAUDE.md` is The Webber's harness entrypoint under restructure — treat it as a spec file to edit deliberately. Do NOT regenerate or overwrite it via any generic claude-md step. Criterion stays as law; only its form changes.

### Phase 5: Lean Skills & SSOT
**Goal**: Skills are thin orchestrators that reference shared doctrine/criterion via progressive disclosure, every fact has exactly one canonical home, and every cross-reference resolves to a file that exists.
**Depends on**: Phase 4 (the permeating-criterion form and the contract are the references skills will `@`-include; thin against the final shape, not a moving target)
**Requirements**: LEAN-01, LEAN-02
**Success Criteria** (what must be TRUE):
  1. Skills no longer restate pipeline/gate/dimension definitions inline — bench rings + 5 dimensions (`bench/SKILL.md`, `analyst.md`), gate checklists, and the model table are referenced from their canonical home, not duplicated.
  2. Every fact has exactly one canonical home (the SSOT violations the diagnosis listed are collapsed to single sources).
  3. Zero dead links across the harness — every cross-reference resolves to an existing file, verifiable by a link check (the ~13 dangling refs from the `state/` and `library/` teardowns are gone).
**Plans**: 2 plans
Plans:
- [x] 05-01-PLAN.md — Wave 0 (RED-first): new engine/verify/links-test.mjs link guard + SSOT-proxy + preservation-proxy (RED on the 2 library/ leftovers; proxies green)
- [x] 05-02-PLAN.md — Wave 1: fix the 2 library/→primitives/ dead links + dedup bench/analyst/brand to pointers (turns links-test GREEN)

### Phase 6: Hygiene & Orphans
**Goal**: The running harness contains only load-bearing, timeless, correct, wired material — build/run history archived out, references de-dated, the image-model contradiction resolved, and every orphan wired in or removed.
**Depends on**: Phase 5 (final consolidation; runs largely independent and may parallelize, but lands last so SSOT/link cleanup doesn't re-orphan files)
**Requirements**: HYG-01, HYG-02, HYG-03
**Success Criteria** (what must be TRUE):
  1. Build/run history (`docs/genesis/*`, run histories) is archived out of the running harness, leaving only load-bearing docs (e.g. `flow-fix-no-library-bias.md`).
  2. Reference/primitive material is timeless (no dated freshness sweeps), and image-model routing has one canonical, correct table — the `gpt-image-1.5` transparency contradiction between the global `~/CLAUDE.md` and `primitives/patterns/imagery-tiers.md`/`principles.md` is resolved to one source.
  3. Orphaned code/scaffolding is wired in or removed — `engine/evaluator/verdict.mjs`, `scripts/genimg.ts`'s home, stale `.gitkeep` files in populated dirs, and `library/`→`primitives/` leftovers are each resolved.
**Plans**: 2 plans
Plans:
- [x] 06-01-PLAN.md — Wave 0 (RED-first): widen clean-test to ban dated provenance across primitives/+research/, add the image-SSOT assertion (no in-harness gpt-image-1.5 transparency route) + a preservation net (HYG-02)
- [x] 06-02-PLAN.md — Wave 1: archive 5 genesis docs, de-date primitives/+research/ + INDEX generator, collapse brand-prompting to the imagery-tiers pointer, rename foundation.md, remove verdict.mjs + 6 .gitkeep, leave genimg.ts untouched (HYG-01/02/03)

### Phase 7: Invocable Distribution
**Goal**: The Webber works like GSD — not a folder you open, but a system you **invoke in any project** and it runs the full design pipeline (consistent questions, loops, knowing when/where/how to save and advance), with all state in that project's workspace.
**Depends on**: Phases 1-6 (the harness must be clean, non-accumulative, state-externalized, and lean before it can be cleanly packaged and invoked anywhere)
**Requirements**: DIST-01, DIST-02, DIST-03, DIST-05
**Success Criteria** (what must be TRUE):
  1. The harness installs to a runtime home (e.g. `~/.claude/`) and its skills/commands + conductor are invocable from an arbitrary project directory — like `gsd-core` — without copying the organism into that project.
  2. Invoking the harness in any project starts the pipeline loop (`/webber` conductor or the brief→…→retro flow) and writes ALL run state/outputs to that project's workspace, never back into the harness distribution.
  3. The loop is deterministic and self-describing: the same gate questions/checkpoints fire every run, it knows where it is via the externalized state (Phase 2), and it advances/saves the same way every time — verifiable by invoking it cold in a fresh throwaway project.
**Plans**: 2 plans (MVP = research 7.1 + 7.2, expressed as waves)
Plans:
- [x] 07-01-PLAN.md — Wave 1 (spine, Claude): bin/install.js + capability.json + stage neutral core to <home>/the-webber/ + universal AGENTS.md (+ CLAUDE.md) + path-resolution fix (home-anchored adapters) + gate-as-CLI; cold Claude install verifiable (DIST-01/02/05)
- [x] 07-02-PLAN.md — Wave 2 (registry + Codex): capabilities/codex/capability.json + descriptor-driven --codex/--all + optional Stop-hook net; ≥2-agent (Claude+Codex) cold-invoke proof (DIST-03)
**Notes**: This is the capstone that realizes the owner's end-goal ("yo abro esto en un proyecto y él empieza todo ese flujo"). Mirror GSD's install/runtime-home pattern (`bin/install.js` → `~/.claude/...`); do NOT require opening the the-webber folder. The DIST items were originally v2 — promoted to v1 after the owner clarified invocability is the point of the system.

**Researched 2026-06-15 (NOT built):** full SOTA cross-agent research in `07-invocable-distribution/07-RESEARCH.md`. Arch: npm package + `bin` installer + capability registry → stage neutral core once + generate thin per-agent adapters (@-include core); AGENTS.md universal + CLAUDE.md; gate authority = `gate-check.mjs` CLI (Stop hook degrades to optional safety net). **Owner decisions (2026-06-15): build in a FRESH session; MVP agent set = Claude Code + Codex.** Split: **7.1** self-contained package + universal AGENTS.md + Claude install + path-resolution fix; **7.2** capability registry + Codex (satisfies DIST-03 ≥2-agent cold-invoke test); **7.3** (deferred) Antigravity/Gemini + hook-degradation hardening + plugin manifests. Resume: read 07-RESEARCH.md, then `/gsd-plan-phase 7` (consider `/gsd-insert-phase` to materialize 7.1/7.2/7.3).

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Gate Repair | 2/2 | ✓ Complete | 2026-06-15 |
| 2. State Externalization | 2/2 | ✓ Complete | 2026-06-15 |
| 3. Retro De-accumulation | 2/2 | ✓ Complete | 2026-06-15 |
| 4. Spec-driven Design Contract | 2/2 | ✓ Complete | 2026-06-15 |
| 5. Lean Skills & SSOT | 2/2 | ✓ Complete | 2026-06-15 |
| 6. Hygiene & Orphans | 2/2 | ✓ Complete | 2026-06-15 |
| 7. Invocable Distribution | 2/2 | ✓ Complete | 2026-06-15 |

## Locked — do not regress

From the diagnosis (`.planning/research/DIAGNOSIS.md`), confirmed clean and out of scope to rebuild:
- The pipeline spine: `fase → skill → artefacto → gate-check` lines up across all 10 phases; every gated artifact has a matching key in `engine/verify/gate-check.mjs`.
- The single-sourced capability→model table in `doctrine/orchestration.md` (zero model names in agent bodies).
- Fresh-per-project referencing (no stored reference corpus in the organism).
