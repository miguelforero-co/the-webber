# Phase 4: Spec-driven Design Contract - Context

**Gathered:** 2026-06-15
**Status:** Ready for planning
**Source:** Owner decision (criterion = instructions that permeate; "GSD = Spec-driven Development → The Webber = Spec-driven Design") + diagnosis (H1 — the criterion files are run-keyed living documents).

<domain>
## Phase Boundary

**In scope:**
1. **Reframe the criterion as do/don't instruction LAW that permeates the spec** — not a passive, siloed, accumulating folder. The criterion content stays canonical (single home) but is framed as active design instructions the pipeline applies, and the entrypoint/contract make clear it shapes every phase.
2. **De-historicize the criterion AND doctrine** — strip per-run provenance tags, dated case logs, "living document" / "how to add" growth contracts, and dated war-stories. A rule reads as the current rule, edited in place.
3. **Write the single "Spec-driven Design" contract** — one doc stating the loop and the zero-accumulation invariant, referenced from `CLAUDE.md`.

**THE OVERRIDING GUARDRAIL: preserve every actual taste rule.** This phase changes FORM and strips HISTORY. It must NOT lose a single real do/don't (every slop-tell, color rule, type rule, criterion statement survives as current law). If in doubt, keep the rule and drop only its dated provenance.

**Explicitly NOT in scope (later phases):**
- Wiring skills to @-include/reference the criterion + the broad dedup / dead-link sweep — **Phase 5** (Phase 4 makes the criterion the clean canonical thing; Phase 5 wires everyone to it).
- De-dating PRIMITIVES and RESEARCH reference material + the image-model contradiction — **Phase 6** (Phase 4 de-historicizes CRITERION + DOCTRINE only; primitives/research are Phase 6).
- Packaging/invocability — **Phase 7**.
</domain>

<decisions>
## Implementation Decisions

### SPEC-01 — criterion as permeating instruction law (form, not deletion)
- The criterion stays as LAW with a single canonical home (do NOT scatter copies into every skill — that would break single-source-of-truth, which Phase 5 enforces). What changes is FRAMING: the criterion files read as active do/don't instructions ("Do X. Never Y."), and `CLAUDE.md` + the new contract state that the criterion is design law that shapes every pipeline phase (it permeates by being referenced where it applies — the actual wiring is Phase 5).
- Resolve "siloed accumulating folder": the folder may remain as the canonical home, but it must stop being an ARCHIVE that grows per run. The reshape removes the growth/living-document framing and presents current law only.

### SPEC-02 — de-historicize criterion + doctrine (strip the sediment, keep the rule)
Strip from `criterion/profiles/miguel/*` and `doctrine/*`:
- Per-run provenance tags: `(RATIFIED — dental-kids/BRAVA v1, 2026-06-14)`, `VERIFIED 2026-06-14 (dental-kids run)`, "Origin: cafe-la-pepita retro", etc.
- "Status: **living document**" headers and "How to add a tell" / "add the case here as a new exemplar" growth contracts.
- Run-keyed case logs: `cases.md` entries like "Caso Lukas (harness run 4)", "harness run 2" — convert the durable taste signal into timeless do/don't rules / illustrative examples WITHOUT run numbers or dates, or fold into slop-tells/rubric if redundant. (Planner/researcher decides per-content; the SIGNAL is preserved, the run-history framing is dropped.)
- Dated war-stories in doctrine: `principles.md` "Proven 2026-06-14: a giant footer wordmark…", and similar dated proof embedded in stable doctrine — keep the PRINCIPLE, drop the dated proof.
- Note: `retro/SKILL.md` and `webber/SKILL.md` mandate lines were already handled in Phase 3; `principles.md:25` accumulation clause was already reconciled in Phase 3. Phase 4 handles the REMAINING historical sediment in criterion + doctrine.

### SPEC-03 — the one contract
- Create a single "Spec-driven Design" contract doc (e.g., `doctrine/spec-driven-design.md`) stating: (a) the loop (the pipeline at a glance), (b) the zero-accumulation invariant (the harness holds only its current spec; state + learnings live in `$WORKSPACE/<project>/`; improvements MODIFY the spec in place, never APPEND history), (c) that criterion is design law that permeates the pipeline.
- Reference it from `CLAUDE.md` (edited deliberately — never regenerated). One link, not a duplication.

### Guardrails (do NOT regress / lose)
- PRESERVE every actual taste rule (the content). Verifiable: the set of slop-tell names, color rules, type rules, and criterion statements present BEFORE must all be present AFTER (only their dated provenance removed).
- Do NOT touch engine/, hooks, gate-check, state.mjs, the spine, the model table.
- Do NOT de-date primitives/research (Phase 6). Do NOT wire skills/dedup (Phase 5).
- `criterion/profiles/miguel/intake.md` is the owner's raw intake — preserve as-is unless it carries pure dated provenance.

### Owner WIP + "why" (decided 2026-06-15)
- **Absorb the owner's uncommitted criterion/doctrine edits INTO Phase 4.** The owner has substantive new taste rules in the working tree (`criterion.md`, `slop-tells.md`, `principles.md` — e.g. ghosting text-scrim, redundant decorative line, cross-sibling convergence, brand-logos-always-generated). Preserve EVERY rule; strip the dated provenance (`RATIFIED — Miguel, 2026-06-14`, `Proven 2026-06-14`, `owner-approved 2026-06-13`, `three-site batch`). The owner chose to NOT commit the dated form separately — Phase 4's commits contain only the de-historicized result. (Stage carefully: these files mix owner hunks with the reshape; the de-historicized end-state is what gets committed.)
- **Keep the "why" / rationale of each tell** (e.g. "**Why:** hand-authored SVG brand marks read vibe-coded"). The rationale is living law, not history. Strip only dates, run-tags, "RATIFIED —" provenance, "living document", "how to add", "harness run N". A tell reads: the rule + its why, no archaeology.

### Verifiability
- Extend `engine/verify/clean-test.mjs` (or add a focused check) asserting: no provenance/growth-contract patterns remain in `criterion/` + `doctrine/` (e.g., no `RATIFIED —`, no `living document`, no `How to add`, no `harness run [0-9]`, no dated `Proven [0-9]{4}-` in criterion/doctrine). And: the Spec-driven Design contract doc exists AND is referenced from `CLAUDE.md`.
- Content-preservation proxy: assert the count/names of actual slop-tells (and key rule headers) are unchanged — a grep that the rule identifiers still exist.
</decisions>

<canonical_refs>
## Canonical References
- `criterion/profiles/miguel/` — `slop-tells.md` (living doc + provenance + "how to add"), `cases.md` (run-keyed case log), `rubric.md` (override-append growth contract + dated exemplars), `criterion.md`, `color-rules.md`, `type-rules.md`, `intake.md`
- `doctrine/principles.md` (dated war-stories; note :25 already done in Phase 3), `doctrine/` (scan for dated proof embedded in stable doctrine)
- `CLAUDE.md` (entrypoint — add the contract reference; line 15 already calls criterion "LAW")
- `engine/verify/clean-test.mjs` (extend with de-historicization + contract assertions)
- `.planning/research/DIAGNOSIS.md` (H1 §2 sediment inventory — the exact provenance examples; H3 SSOT)
</canonical_refs>

<specifics>
## Specific Ideas
- Owner's framing is the north star: criterion = do/don't INSTRUCTIONS that permeate the system, not a folder off to the side that accumulates. The reshape should make the criterion read like law you obey, not a logbook you append to.
- The "Spec-driven Design" name is the owner's — use it in the contract doc title.
</specifics>

<deferred>
## Deferred Ideas
- Wiring every skill to reference the criterion via progressive disclosure + the full dedup/dead-link sweep → Phase 5.
- De-dating primitives/research + the gpt-image-1.5 contradiction → Phase 6.
</deferred>

---

*Phase: 04-spec-driven-design-contract*
*Context gathered: 2026-06-15*
