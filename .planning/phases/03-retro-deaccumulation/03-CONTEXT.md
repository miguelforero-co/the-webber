# Phase 3: Retro De-accumulation - Context

**Gathered:** 2026-06-15
**Status:** Ready for planning
**Source:** Authored from the diagnosis (`.planning/research/DIAGNOSIS.md`, H1 — retro is the root-cause write-back engine).

<domain>
## Phase Boundary

**In scope:** Close the root-cause contamination channel. The `retro` skill is *designed* to write per-run learnings back into the harness; this phase severs that. After this phase, a project run can NEVER mutate the harness spec as a side effect — improvements become deliberate, owner-reviewed proposals.

**Explicitly NOT in scope (later phases):**
- Reshaping the criterion into permeating instructions / stripping per-run provenance tags from existing docs — **Phase 4**. (Phase 3 stops NEW write-back; Phase 4 cleans up the EXISTING accumulated sediment and reshapes criterion form.)
- Skill thinning / @-include / dedup — **Phase 5**.
- Packaging — **Phase 7**.

The line: Phase 3 changes the **behavior** of `retro` (and any doctrine that *mandates* accumulation) so nothing writes back. Phase 4 changes the **existing content** (de-historicize, reshape criterion).
</domain>

<decisions>
## Implementation Decisions

### RETRO-01 — learnings go to the project, never into the harness
- `retro/SKILL.md` writes per-run learnings ONLY to `$WORKSPACE/<project>/RETRO.md` (the run-log location was already moved in Phase 2).
- Remove/rewrite every step that appends/promotes/edits INTO the harness:
  - `:11` "promote process learnings to `primitives/patterns/<name>.md`" — REMOVE (no write into primitives/).
  - `:12` new slop-tell → "propose into `criterion/.../slop-tells.md`" — REMOVE the auto-write (becomes a reviewed proposal, see RETRO-02).
  - `:22` owner override → "add exemplar to `rubric.md`" — REMOVE the auto-append.
  - `:25` "Apply the fixes now… edit the responsible skill/agent/script/doctrine in the same session" — REMOVE the auto-apply. (Deliberate spec edits are a separate, owner-driven act — not a retro side effect.)
  - `:28` "update `primitives/sources.md` statuses; note contradictions in `research/`" — REMOVE the write into primitives/research.
- Net: after this phase, `retro/SKILL.md` contains NO instruction to write/append/promote/edit into `primitives/`, `criterion/`, `doctrine/`, or `research/`.

### RETRO-02 — improvements become reviewed proposals, never auto-write-back
- When a run surfaces a genuine harness-spec improvement, retro captures it as a PROPOSAL in `$WORKSPACE/<project>/RETRO.md` (a clearly-marked "Proposed harness changes" section: what to change, where, why). It does NOT edit the harness.
- The owner reviews proposals out-of-band and edits the spec deliberately (in-place spec edit, the only sanctioned way the harness changes — consistent with the zero-accumulation invariant and how this very rebuild works).

### Reframe the "retro must mutate the harness" enforcement
- `:8` "a project is NOT done until retro runs" + `:25` "a retro that only documents is a failed retro" — REFRAME so a **no-change retro is valid**: retro is done when it has written the project's `RETRO.md` (learnings + any proposals). It is NOT required to mutate the harness. Producing zero proposals is a perfectly successful retro.
- Reconcile doctrine that mandates growth: `doctrine/principles.md` (the "It grows: every critique may propose new tells" / "the harness learns or it decays" framing). Update the wording so the harness does NOT auto-grow; it changes only by deliberate owner-reviewed edit. (Scope: only the accumulation-mandate lines — the broader de-historicization is Phase 4.)

### Guardrails (do NOT regress)
- Keep retro's legitimate, non-accumulating duties: producing the project's `RETRO.md`, reindexing primitives is NOT a learning write-back IF it's deterministic regeneration — BUT verify: `scripts/primitives-index.ts` regenerates `primitives/INDEX.md` from `primitives/patterns/`. Since Phase 3 stops retro from ADDING pattern files, the reindex becomes a no-op in practice; decide whether retro still calls it (it may, harmlessly) or drops it. Prefer: retro does not write into primitives at all, including not regenerating INDEX as part of a run.
- Do NOT touch engine code, gate-guard, CLAUDE.md, the spine, the model table.
- Do NOT reshape criterion content or strip provenance tags (Phase 4).

### Verifiability
- Extend the clean-test (or add a focused check) asserting `retro/SKILL.md` contains NO harness-write-back instruction: no directive to write/append/promote/edit into `primitives/`, `criterion/`, `doctrine/`, `research/`. And that it writes to `$WORKSPACE/<slug>/RETRO.md`.
- Assert the "no-change retro is valid" reframing is present (grep for the removal of "failed retro"/"not done until it changes the harness" mandates, or presence of the new reviewed-proposal language).
</decisions>

<canonical_refs>
## Canonical References
- `.claude/skills/retro/SKILL.md` (THE file to rewrite — steps :8,11,12,22,25,28)
- `doctrine/principles.md` (the accumulation-mandate lines: "It grows", "the harness learns or it decays")
- `scripts/primitives-index.ts` (the reindex — decide if retro still calls it)
- `engine/verify/clean-test.mjs` (the place to add the retro-write-back assertion, existing idiom)
- `.planning/research/DIAGNOSIS.md` (H1 §3 "The accumulation mechanisms ranked by severity" — retro is #1)
- `.planning/phases/02-state-externalization/02-02-SUMMARY.md` (Phase 2 already moved retro's run-log LOCATION; Phase 3 changes its CONTENT behavior)
</canonical_refs>

<specifics>
## Specific Ideas
- The diagnosis is blunt: "This single skill is the contamination engine the thesis describes." Severing it is the highest-leverage change in the whole rebuild.
- Retro keeps its VALUE (capturing what was learned) — it just writes that value to the PROJECT, and proposes (never imposes) harness changes.
</specifics>

<deferred>
## Deferred Ideas
- De-historicizing the EXISTING provenance tags / reshaping criterion into permeating instructions → Phase 4.
- The broader principles.md/doctrine rewrite beyond the accumulation-mandate lines → Phase 4.
</deferred>

---

*Phase: 03-retro-deaccumulation*
*Context gathered: 2026-06-15 (authored from diagnosis + Phase 2 outcome)*
