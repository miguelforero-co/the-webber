# Diagnosis — The Webber (pre-rebuild research)

**Date:** 2026-06-15
**Method:** Four parallel investigations (scientific method, hypothesis contrast). Read-only audits with file:line evidence. This replaces GSD's generic domain/stack/features research — it is the purpose-built research for this restructure.

---

## H1 — Accumulation / contamination (CONFIRMED)

The owner's thesis holds. The harness already won the first battle (it deleted its aesthetic reference corpus and renamed `library/`→`primitives/`), but accumulation continues through a *sanctioned* channel: the retro meta-loop writes per-run learnings back into the harness by design.

**Root-cause mechanism — `retro/SKILL.md`:**
- `:11` promote process learnings into `primitives/patterns/<name>.md`
- `:12` new slop-tell → propose into `criterion/profiles/<owner>/slop-tells.md`
- `:22` owner override → add a new exemplar into `rubric.md`
- `:25` "Apply the fixes now… edit the responsible skill/agent/script/doctrine in the same session"
- `:28` update `primitives/sources.md` statuses + note contradictions in `research/`
- `:8` ENFORCEMENT: "a project is NOT done until retro runs" — accumulation is mandatory
- Git proof: `87ac627 retro(dental-kids): feed verified imagery primitive`

**Sediment inventory (bucket B = violates the zero-accumulation thesis):**
- `state/PROGRESS-*.md`, `state/runs/*`, `state/STATE.md`, `state/roadmap.md` — per-project ledgers and run logs physically inside the harness
- `criterion/profiles/miguel/{slop-tells,cases,rubric}.md` — "living documents" with per-run provenance (`RATIFIED — dental-kids/BRAVA v1, 2026-06-14`) and explicit "how to add" growth contracts; `cases.md` keyed by run number
- `research/*` — dated captures (`2026-06-11-foundation.md`, `sources-verified.md` "Date: 2026-06-11"), appended-to per run
- `docs/genesis/*` — ~1,100 lines of executed/superseded build plans; only `flow-fix-no-library-bias.md` is load-bearing
- dated war-stories incrusted into stable docs (`principles.md:8` "Proven 2026-06-14…", `direction/SKILL.md:37`, `sources.md:5`, `bench/SKILL.md:8`)
- `assets/generated/` + `.playwright-mcp/` capture detritus dumped at harness root

**Outputs-leak:** `state/PROGRESS-<slug>.md` (`webber/SKILL.md:26,58`, `direction/SKILL.md:47`), `state/runs/` (`retro/SKILL.md:31`), and `assets/generated/` write project-coupled artifacts inside the harness instead of `$WORKSPACE`.

---

## H2 — GSD benchmark (CONFIRMED on all four points)

GSD keeps the framework static while all state lives outside it:
1. Framework lives in `~/.claude/gsd-core/`; project state lives in `./.planning/` (93 distinct `.planning/` paths; zero runtime writes into the distribution).
2. Commands are thin orchestrators that `@`-include static workflow/reference files (`ship.md` body ≈ 2 include lines + 1 execute line).
3. The distribution is replaced wholesale on update (clean install); `reapply-patches` exists precisely because update overwrites everything.
4. Fresh-context subagents do heavy work (`execute-phase.md:32` "~15% orchestrator, 100% fresh per subagent").
5. State loaded via compact `gsd-tools query init.<op>` JSON, not by re-reading prose.

**The learnings question (the crux) — DEFINITIVE:** GSD does NOT pollute its distribution with per-project learnings. `extract-learnings` writes `LEARNINGS.md` to the phase dir under `.planning/` and *overwrites, never appends*; intel → `.planning/intel/`; mempalace → `.planning/graphs/` or an optional external MCP, never the framework. The framework changes only by deliberate maintainer edit, shipped as a clean release.

**Single source of truth:** model routing lives once (`references/model-profiles.md`), resolved once, `@`-included rather than copied.

---

## H3 — Redundancy / SSOT (PARTIALLY confirmed)

Core doctrine is genuinely tight (0 model names in agent bodies; pipeline/gate tables single-sourced). The rot is concentrated:

**Dead links (HIGH confidence)** — the `state/` teardown left live dangling references in: `CLAUDE.md:6,8`, `README.md:18`, `gate-guard.mjs:17,21`, `.claude/hooks/README.md:12,18`, `webber/SKILL.md:26,31,58`, `direction/SKILL.md:47`, `retro/SKILL.md:31`, `gates.md:47`, `orchestration.md:54`, `principles.md:9,16`. Plus stale `library/` paths (rename never finished): `principles.md:34`, `research/README.md:8`, `mechanic.md:23,28`.

**SSOT violations** — bench rings + 5 dimensions restated in `bench/SKILL.md:22-37` and `analyst.md:16-22` (canonical: `pipeline.md §B`); gate checklists re-listed in several skills; image-model routing table duplicated 4×.

**Hard contradiction** — `~/CLAUDE.md:10,14,31` routes transparency to `gpt-image-1.5`, but `primitives/patterns/imagery-tiers.md:11` + `principles.md:34` say `gpt-image-1.5 is unavailable on this account` (verified 2026-06-14, route via flux/gpt-image-2 + `fal-ai/birefnet`). The global file is stale.

**Dead scaffolding** — 5 of 6 `docs/genesis/` files orphaned (~1,109 lines); obsolete `.gitkeep` in populated dirs.

**Quantified:** ~1,200 of ~3,833 md lines (~31%) are dead/duplicative; ~13 dead links; 1 hard contradiction. Core doctrine clean.

---

## H4 — Wiring / coherence (PARTIALLY confirmed)

**The spine is well-wired.** Phase→skill→artifact→gate-check is internally consistent across all 10 phases; every gated artifact has a matching key in `engine/verify/gate-check.mjs`.

**The break is the `state/` substrate (CRITICAL, live now):**
- Entrypoint: `CLAUDE.md:6,8` send every new session to the deleted `state/STATE.md` / `state/PROGRESS-*.md`.
- Enforcement DECAPITATED: `gate-guard.mjs:21` does `process.exit(0)` when `state/` is absent. The only runtime-wired hook now enforces nothing — "hard gates" silently degraded to "prose gates," the exact predecessor failure `gates.md` exists to prevent.
- Conductor: `webber/SKILL.md:26,58` + `retro/SKILL.md:31` + `direction/SKILL.md:47` all write to the deleted `state/` tree.
- Location contradiction: gate-check operates on `$WORKSPACE/<slug>/` but the PROGRESS ledgers the hook reads live inside the harness — glued only by a `| <projectPath>` field.

**Orphans:**
- `engine/evaluator/verdict.mjs` — tested scoring functions (`scoreVerdict`/`selectWinner`/`DEFAULT_RUBRIC`) with no skill that invokes them (SUSPECTED orphan).
- `scripts/genimg.ts` — referenced only by `~/CLAUDE.md` (global), no harness skill calls it; untracked.
- `engine/state.mjs` is NOT dead — it analyzes `$WORKSPACE/<slug>/`, unrelated to the deleted `state/` dir (naming collision).

**Config:** every `webber.config.json` key (`activeProfile`, `workspace`, `modelTable`) is read by a human/agent eyeballing the file, never by code. Not broken, but "config that configures nothing programmatically."

---

## Synthesis → the six fronts

1. **GATE (critical, urgent):** make enforcement work regardless of run-state location; fix the entrypoint.
2. **STATE:** move all run state to `$WORKSPACE/<project>/`; pass the clean test.
3. **RETRO:** sever the write-back; learnings → project; spec edits → reviewed diffs.
4. **SPEC:** criterion as instructions that permeate; de-historicize; write the Spec-driven Design contract.
5. **LEAN:** thin skills via includes; one canonical home per fact; zero dead links.
6. **HYGIENE:** archive genesis/run-history; de-date references; fix the image-model contradiction; wire-or-remove orphans.
