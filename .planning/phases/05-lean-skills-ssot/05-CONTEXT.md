# Phase 5: Lean Skills & SSOT - Context

**Gathered:** 2026-06-15
**Status:** Ready for planning
**Source:** Diagnosis H3 (redundancy/SSOT) + the now-clean criterion (Phase 4) skills can reference.

<domain>
## Phase Boundary

**In scope (LEAN-01, LEAN-02):**
1. **Thin skills via progressive disclosure** — skills stop restating pipeline/gate/dimension definitions and instead reference the canonical home (GSD's @-include / "see doctrine/X" pattern).
2. **One canonical home per fact** — collapse the SSOT violations the diagnosis listed to single sources.
3. **Zero dead links** — every cross-reference in skills/agents/doctrine/criterion resolves to an existing file, verifiable by a link check. (Phases 1-2 fixed the `state/` dangling refs; the `library/`→`primitives/` leftovers and any others remain.)

**Explicitly NOT in scope (later phases):**
- De-dating PRIMITIVES + RESEARCH reference material and the gpt-image-1.5 contradiction — **Phase 6**. (Phase 5 may fix a dead `library/` PATH that points into research/primitives, but does NOT de-date their content.)
- Archiving docs/genesis, orphan code (verdict.mjs, genimg.ts), stale .gitkeep — **Phase 6**.
- Packaging/invocability — **Phase 7**.
</domain>

<decisions>
## Implementation Decisions

### LEAN-01 — skills reference, don't restate (the diagnosis H3 SSOT list)
Collapse each duplicated fact to its canonical home, leaving a pointer in the skill:
- bench rings (in-industry · adjacent-premium · same-use-case) + the 5 ingestion dimensions: canonical = `doctrine/pipeline.md §B`. Restated in `bench/SKILL.md` (~:22-37) and `.claude/agents/analyst.md` (~:16-22) → replace with a reference (analyst may keep a one-line working note).
- the build-dimension menu: canonical = `doctrine/pipeline.md` → `bench/SKILL.md` references it.
- gate closure checklists (GATE 1/2/4): canonical = `doctrine/gates.md` → `bench`/`direction`/`critique` skills reference, not re-list.
- mark-generation law (generate-then-trace): canonical = `criterion/.../slop-tells.md` + `doctrine/principles.md` → `brand/SKILL.md` references.
- cross-sibling divergence rationale: canonical = `doctrine/principles.md` → `direction/SKILL.md` keeps the PROCEDURE, references the rationale.
- the criterion is now clean (Phase 4) — wire the skills that apply taste (bench/direction/brand/critique/build) to REFERENCE `criterion/profiles/<active>/` rather than inlining tell names where practical (this is the "criterion permeates via reference" wiring promised in Phase 4).
- PRESERVE each skill's actual procedure — only remove DUPLICATED definitions, not the skill's own steps.

### LEAN-02 — zero dead links (verifiable)
- Fix every remaining dangling reference: the `library/`→`primitives/` leftovers (`doctrine/principles.md` imagery-tiers path, `mechanic.md` "library" prose, `research/README.md` `library/sources.md`, `criterion/.../intake.md` `library/` preamble, any `library/slop-tells.md`/`decisions-log` refs), plus any other pointer that doesn't resolve.
- Add a deterministic LINK CHECK (extend clean-test or a new `*.test.mjs`) that scans skills/agents/doctrine/criterion for referenced repo paths and asserts each exists — the standing guard against dead links.

### Guardrails (do NOT regress)
- Do NOT change the MEANING of any skill — only de-duplicate + repoint. The pipeline spine, gates, model table stay.
- Do NOT de-date primitives/research content (Phase 6); only fix a dead PATH if it points there.
- Do NOT touch engine logic / hooks / gate-check / state.mjs.
- Preserve Phase 1-4 outcomes (clean-test assertions, contract, de-historicized criterion).

### Verifiability
- A link-check test: zero dead links across skills/agents/doctrine/criterion (and CLAUDE.md/README).
- An SSOT proxy: the duplicated definitions the diagnosis named no longer appear verbatim in the skills (they reference instead) — grep that the canonical home holds the fact and the skill holds a pointer.
- All prior suites stay green.
</decisions>

<canonical_refs>
## Canonical References
- `.claude/skills/{bench,direction,brand,critique,build}/SKILL.md`, `.claude/agents/analyst.md`
- `doctrine/pipeline.md` (§B rings + dimensions — the canonical home), `doctrine/gates.md`, `doctrine/principles.md`
- `criterion/profiles/miguel/*` (now clean — the reference target)
- `.claude/skills/mechanic.md`? (it's an agent: `.claude/agents/mechanic.md`), `research/README.md`, `criterion/profiles/miguel/intake.md` (library/ leftovers)
- `engine/verify/clean-test.mjs` + `.claude/hooks/entrypoint-links.test.mjs` (the link-check idiom)
- `.planning/research/DIAGNOSIS.md` (H3 — the exact SSOT table + dead-link list)
</canonical_refs>

<specifics>
## Specific Ideas
- The diagnosis found core doctrine is already clean (0 model-name dup, single-sourced pipeline/gates tables). The real dedup targets are the SKILLS restating doctrine, and the `library/` rename leftovers. Keep it surgical.
- This is the phase that delivers the "criterion permeates via reference" wiring — the skills point at the clean criterion rather than carrying copies.
</specifics>

<deferred>
## Deferred Ideas
- De-dating primitives/research + gpt-image-1.5 contradiction + archive genesis + orphans → Phase 6.
- Packaging → Phase 7.
</deferred>

---

*Phase: 05-lean-skills-ssot*
*Context gathered: 2026-06-15*
