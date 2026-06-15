# Phase 6: Hygiene & Orphans - Context

**Gathered:** 2026-06-15
**Status:** Ready for planning
**Source:** Diagnosis H3 (dead scaffolding) + H4 (orphans) + H1 (dated primitives/research).

<domain>
## Phase Boundary

**In scope (HYG-01, HYG-02, HYG-03):**
1. **Archive build/run history out** — `docs/genesis/*` (except the load-bearing `flow-fix-no-library-bias.md`) and any run histories.
2. **De-date reference material + resolve the image-model contradiction** — `primitives/*` and `research/*` lose dated freshness-sweep prose; image-model routing collapses to ONE canonical table.
3. **Wire-or-remove orphans** — `engine/evaluator/verdict.mjs`, `scripts/genimg.ts`'s home, stale `.gitkeep` files in populated dirs.

**Explicitly NOT in scope:**
- Packaging/invocability — **Phase 7**.
- Re-touching criterion/doctrine de-historicization (Phase 4 done) or skills (Phase 5 done).
</domain>

<decisions>
## Implementation Decisions

### HYG-01 — archive genesis/run history
- `docs/genesis/`: `flow-fix-no-library-bias.md` is LOAD-BEARING (cited by CLAUDE.md/doctrine/pipeline/principles/gates) — KEEP. The other 5 (`cloud-research-brief.md`, `design-spec.md`, `plan-phase-1.md`, `plan-phase-2.md`, `RESEARCH-agentic-architecture.md`) are executed/superseded build history that no live doc reads — ARCHIVE OUT of the running harness (move to a `docs/genesis/ARCHIVE/` with a one-line README noting only flow-fix is load-bearing, OR delete — researcher recommends; prefer move-to-ARCHIVE so nothing is destroyed).
- Any run histories already moved by Phases 2-3 (state/runs was deleted); confirm none remain in-harness.

### HYG-02 — de-date references + ONE image-model table
- Strip dated freshness-sweep prose / `VERIFIED 2026-06-14`-style tags from `primitives/*` (sources.md, patterns/*) and `research/*` — keep the timeless content (WHERE-to-hunt map, the how-to-steal references), drop the dated archaeology.
- Image-model routing: `primitives/patterns/imagery-tiers.md` is the canonical, verified table. Collapse the DUPLICATE routing tables that the diagnosis found — `doctrine/principles.md:34` mini-table and `research/brand-prompting.md` table → reference imagery-tiers.md (single source). 
- THE gpt-image-1.5 CONTRADICTION: the harness's verified truth (`imagery-tiers.md`: gpt-image-1.5 unavailable on this account → flux/gpt-image-2 + `fal-ai/birefnet` for transparency) is canonical WITHIN the harness. The GLOBAL `~/CLAUDE.md` (outside this repo, the owner's personal cross-project file) still says "use gpt-image-1.5 for transparency" — that is the owner's file; DO NOT silently edit it. FLAG it to the owner for a deliberate decision (in-harness we make imagery-tiers.md the one source and ensure no in-harness file contradicts it).

### HYG-03 — wire-or-remove orphans
- `engine/evaluator/verdict.mjs` (+ test.mjs): the evaluator is described in `critique/SKILL.md` as an agent/human scoring process; no skill invokes `verdict.mjs`'s exports. Decision (researcher confirms): either WIRE it into critique as the deterministic scoring step (parallel to how `slop-detector/detect.mjs` is wired) OR REMOVE it + its test so the codebase implies no dead code path. Prefer the option that matches how the evaluator actually runs — likely keep it IF a skill will call it, else remove. Conservative default: remove dead code unless wiring is trivial and the harness genuinely needs deterministic scoring.
- `scripts/genimg.ts` (untracked): the image-gen CLI referenced only by the owner's GLOBAL `~/CLAUDE.md`, not by any harness skill, yet the harness's illustration/brand/product-photographer phases DO generate images. Decision: either ADOPT it into the harness (track it + have the image phases call it + reconcile its routing with the canonical imagery-tiers.md table) OR leave it explicitly OUT (a tool that lives with the owner's global doctrine, not the organism). Researcher recommends; flag to owner if it's a real product decision. Do not silently delete an untracked owner file.
- Stale `.gitkeep` in populated dirs: `scripts/`, `.claude/hooks/`, `primitives/patterns/`, `engine/evaluator/`, `engine/verify/`, `engine/slop-detector/` all now have real files → remove their `.gitkeep`.

### Owner-delegated decisions (2026-06-15, "elige tú")
- **verdict.mjs → REMOVE** (`engine/evaluator/verdict.mjs` + `engine/evaluator/test.mjs` + the engine/README paragraph describing it). It's tested but uninvoked; the evaluator scores as an agent/VLM process on live pixels, so deterministic rubric-scoring code doesn't match how critique runs. Recoverable from git. If `engine/evaluator/` ends up empty, drop it (or leave a `.gitkeep` ONLY if a doc still references the dir — check).
- **genimg.ts → LEAVE OUT** (no action on the file). Untracked owner global tool; adopting it imports the gpt-image-1.5 contradiction; deleting an untracked owner file is not ours to do. Just ensure no harness skill claims to call it.

### Guardrails
- Do NOT touch engine LOGIC (gate-check, state, slop-detector/detect, the test suites that are wired), the spine, the model table, or Phases 1-5 outcomes.
- Preserve the timeless CONTENT of primitives/research; strip only dates/sediment.
- Do NOT destroy anything irrecoverably without it being clearly dead — prefer archive/move over delete; surface genuine product forks (verdict.mjs, genimg.ts, global CLAUDE.md) if not clearly resolvable.

### Verifiability
- Extend the de-historicization / clean-test assertions to cover `primitives/` + `research/` (no dated freshness-sweep tags; one image-routing table referenced, not duplicated).
- links-test stays green (archiving genesis must not break a live link — confirm nothing live points at the 5 archived files; flow-fix stays).
- All suites green.
</decisions>

<canonical_refs>
## Canonical References
- `docs/genesis/*` (5 to archive + flow-fix to keep)
- `primitives/sources.md`, `primitives/patterns/*` (imagery-tiers.md = canonical image table), `research/*` (brand-prompting.md = dup table; dated foundation/sources-verified)
- `doctrine/principles.md:34` (dup mini-table + the gpt-image-1.5 line — Phase 5 fixed only the library/ token; the table collapse is here)
- `engine/evaluator/verdict.mjs` + `test.mjs`, `critique/SKILL.md` (how the evaluator runs)
- `scripts/genimg.ts` (untracked), `~/CLAUDE.md` (global — flag, don't edit)
- the 6 `.gitkeep` files
- `engine/verify/clean-test.mjs` + `links-test.mjs` (extend / keep green)
- `.planning/research/DIAGNOSIS.md` (H1 dated sediment, H3 dead scaffolding, H4 orphans + the gpt-image contradiction)
</canonical_refs>

<specifics>
## Specific Ideas
- This is the last structural cleanup before the invocability capstone (Phase 7). After it, the running harness should contain ONLY load-bearing, timeless, correct, wired material.
- Prefer archive-over-delete and surface genuine forks — several items here (verdict.mjs, genimg.ts, the global CLAUDE.md contradiction) are owner product decisions, not pure mechanics.
</specifics>

<deferred>
## Deferred Ideas
- Packaging/invocable install → Phase 7.
</deferred>

---

*Phase: 06-hygiene-orphans*
*Context gathered: 2026-06-15*
