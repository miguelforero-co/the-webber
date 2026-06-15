# Phase 3: Retro De-accumulation - Research

**Researched:** 2026-06-15
**Domain:** Markdown-spec instruction surgery (rewrite a Claude skill so a project run can never mutate the harness) + a deterministic node grep-assertion to lock it
**Confidence:** HIGH (all targets read live; every line number re-verified post-Phases 1-2)

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**RETRO-01 — learnings go to the project, never into the harness.** `retro/SKILL.md` writes per-run learnings ONLY to `$WORKSPACE/<project>/RETRO.md` (run-log location already moved in Phase 2). Remove/rewrite every step that appends/promotes/edits INTO the harness:
- `:11` "promote process learnings to `primitives/patterns/<name>.md`" — REMOVE (no write into primitives/).
- `:12` new slop-tell → "propose into `criterion/.../slop-tells.md`" — REMOVE the auto-write (becomes a reviewed proposal, RETRO-02).
- `:22` owner override → "add exemplar to `rubric.md`" — REMOVE the auto-append.
- `:25` "Apply the fixes now… edit the responsible skill/agent/script/doctrine in the same session" — REMOVE the auto-apply.
- `:28` "update `primitives/sources.md` statuses; note contradictions in `research/`" — REMOVE the write into primitives/research.
- Net: after this phase, `retro/SKILL.md` contains NO instruction to write/append/promote/edit into `primitives/`, `criterion/`, `doctrine/`, or `research/`.

**RETRO-02 — improvements become reviewed proposals, never auto-write-back.** A genuine harness-spec improvement is captured as a PROPOSAL in `$WORKSPACE/<project>/RETRO.md` (a clearly-marked "Proposed harness changes" section: what to change, where, why). Retro does NOT edit the harness. The owner reviews proposals out-of-band and edits the spec deliberately (in-place spec edit — the only sanctioned way the harness changes).

**Reframe the "retro must mutate the harness" enforcement.** `:8` "a project is NOT done until retro runs" + `:25` "a retro that only documents is a failed retro" — REFRAME so a no-change retro is valid: retro is done when it has written the project's `RETRO.md` (learnings + any proposals). Producing zero proposals is a perfectly successful retro. Reconcile `doctrine/principles.md` accumulation-mandate lines so the harness does NOT auto-grow — only the accumulation-mandate lines (broader de-historicization is Phase 4).

### Claude's Discretion

- **primitives-index reindex decision:** Since Phase 3 stops retro from ADDING pattern files, the reindex becomes a no-op in practice. Decide whether retro still calls it (it may, harmlessly) or drops it. **Stated preference in CONTEXT:** retro does not write into primitives at all, including not regenerating INDEX as part of a run.
- Whether the verification lives in `clean-test.mjs` (extend) or a new focused check.

### Deferred Ideas (OUT OF SCOPE)

- De-historicizing EXISTING provenance tags / reshaping criterion into permeating instructions → **Phase 4**.
- The broader `principles.md`/doctrine rewrite beyond the accumulation-mandate lines → **Phase 4**.
- Skill thinning / @-include / dedup → **Phase 5**.
- Packaging → **Phase 7**.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| RETRO-01 | Retro writes per-run learnings only to `$WORKSPACE/<project>/RETRO.md`; never appends into harness `primitives/`, `criterion/`, `doctrine/`, `research/` | Verified write-back map below (every harness-write line in `retro/SKILL.md` enumerated with exact replacement: removal vs rewrite). Verification regex designed in Validation Architecture. |
| RETRO-02 | Harness spec improvements happen as deliberate, owner-reviewed edits (a proposed diff), never as automatic write-back from a run | "Proposed harness changes" section pattern for `RETRO.md` defined; `:25` auto-apply removal + conductor-enforcement reframe specified. |
</phase_requirements>

## Summary

The retro skill is the harness's designed contamination engine: six numbered sections plus a header ENFORCEMENT block instruct a project run to append learnings into `primitives/`, `criterion/`, `research/`, and to edit `doctrine/`/skills/scripts in-session — then mandate it as blocking ("a retro that changes nothing is a failed retro"). Phase 3 is a surgical rewrite of one skill file (`retro/SKILL.md`) plus one reconciling edit each in `doctrine/principles.md` and `.claude/skills/webber/SKILL.md`, locked by a deterministic grep-assertion in the existing `engine/verify/clean-test.mjs` idiom.

The work is almost entirely Markdown instruction surgery — there is no library, no API, no version to verify. The single piece of executable code in scope is the verification check, which follows an already-proven local idiom: an explicit-allowlist static grep over LIVE instruction files with a `check(name, cond)` helper and `process.exit(pass?0:1)` (exactly how `clean-test.mjs` already asserts STATE-02). The reindex script (`scripts/primitives-index.ts`) is NOT modified — it is correct and still legitimately called by the `mechanic` agent; Phase 3 only drops retro's *call* to it (`:31`).

The critical, easily-missed finding: there is a **second enforcement site**. `.claude/skills/webber/SKILL.md:55` (the conductor's Finish step) independently asserts "the harness must improve… Retro is part of done, not optional." If only `retro/SKILL.md` is reframed, the conductor still mandates a harness mutation and re-opens the loop. Both sites must be reframed in lockstep, and the verification should cover the conductor too.

**Primary recommendation:** Rewrite `retro/SKILL.md` to a project-only learnings-capture skill with an optional "Proposed harness changes" section in `RETRO.md`; reframe both enforcement sites (`retro:8/:25` and `webber:55`) so a no-change retro is valid; do the single minimal `principles.md:25` edit ("It grows… ratifies them in retro" → reviewed-proposal framing); drop retro's `:31` index call; lock it all with an extended `clean-test.mjs` assertion using a write-verb-scoped regex (not a bare directory-name match, to avoid false-positives on descriptive prose).

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Capturing per-run learnings | Project workspace (`$WORKSPACE/<slug>/RETRO.md`) | — | Learnings are project CONTENT; per principle #8 they belong in the project, never restated in the harness. |
| Proposing harness improvements | Project workspace (proposal section in `RETRO.md`) | Owner (out-of-band review) | A proposal is data the owner consumes; it never executes against the harness. |
| Mutating the harness spec | Owner (deliberate in-place edit) | — | The ONLY sanctioned harness-change channel post-Phase-3; consistent with the zero-accumulation invariant. |
| Enforcing "retro ran" | Instruction skills (`retro/SKILL.md` header + `webber/SKILL.md` Finish) | — | Reframed: completion = `RETRO.md` written, NOT a harness mutation. Two co-located enforcement sites must agree. |
| Regenerating `primitives/INDEX.md` | `mechanic` agent (on actual primitive change) | `scripts/primitives-index.ts` | Deterministic regeneration stays valid; it just no longer fires from a retro, because retro no longer adds primitives. |

## Standard Stack

No external libraries. This phase edits Markdown instruction files and one `.mjs` verification script, using only the Node stdlib already used by the existing tests.

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Node `node:fs` / `node:path` / `node:url` | bundled (Node ≥23, `package.json:engines`) | Static grep over LIVE instruction files in the verification check | Already the exact idiom of `clean-test.mjs`, `entrypoint-links.test.mjs`, `gate-guard.test.mjs` [VERIFIED: read live, all three use plain-node + `check()` + `process.exit`] |

**Installation:** none — no new dependency. `package.json` has no `scripts` block; tests are invoked directly (`node engine/verify/clean-test.mjs`) per `engine/README.md:3` [VERIFIED: read live].

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Extend `clean-test.mjs` | New `engine/verify/retro-deaccumulation.test.mjs` | A new file isolates RETRO assertions and keeps `clean-test` semantically "STATE"; but the project already treats `clean-test.mjs` as the cumulative "harness can't re-accumulate" contract (its header: "Any future reintroduction… turns this test red"). Extending it keeps one enforced clean-contract surface. **Recommend: extend `clean-test.mjs`** (matches its stated charter), OR add a sibling test run in the same no-regression suite. Either is acceptable per CONTEXT discretion. |

## Architecture Patterns

### System Architecture Diagram (the de-accumulated retro flow)

```
 Checkpoint 3 approval / project ships
            │
            ▼
   ┌─────────────────────────┐
   │  retro/SKILL.md          │   reads: critique reports, evaluator
   │  (project-only capture)  │          overrides, pipeline friction
   └───────────┬─────────────┘
               │ writes ONLY ↓                 (NEVER writes ↓)
               ▼                                ✗ primitives/
   $WORKSPACE/<slug>/RETRO.md                   ✗ criterion/
   ├─ Learnings (what was learned this run)     ✗ doctrine/
   └─ Proposed harness changes (optional)       ✗ research/
        what · where · why                      ✗ skills / scripts
               │
               ▼
   Owner reviews proposals OUT OF BAND
               │
               ▼
   Owner edits the harness spec IN PLACE   ← the ONLY harness-mutation channel
   (deliberate, reviewed, separate act)
```

A run's only persistent output is in `$WORKSPACE/<slug>/`. The harness is read-only from a run's perspective. The arrow into the harness exists only via the owner, never via the retro skill.

### Pattern 1: "Proposed harness changes" section in RETRO.md (RETRO-02)
**What:** A clearly-marked, optional section the owner can scan and act on. Proposals are described, never applied.
**When to use:** When a run genuinely surfaces a harness-spec improvement.
**Shape (for the planner to specify verbatim in the skill):**
```markdown
## Proposed harness changes (owner-review — NOT auto-applied)
> Optional. Zero proposals is a valid, successful retro. The owner edits the
> spec deliberately, out of band; a run never mutates the harness.

- **What:** <the change> · **Where:** <file/section> · **Why:** <evidence from this run>
```

### Pattern 2: Lockstep enforcement reframe (two sites)
**What:** Both `retro/SKILL.md:8`+`:25` AND `webber/SKILL.md:55` define "retro is done." They must encode the SAME new completion test: `RETRO.md` written ⇒ done; harness mutation NOT required.
**When to use:** This phase, mandatory — see Pitfall 1.

### Anti-Patterns to Avoid
- **Reframing only `retro/SKILL.md` and forgetting `webber/SKILL.md:55`:** the conductor still says "the harness must improve… not optional," silently re-mandating accumulation in unattended runs.
- **Deleting the `mechanic` reindex duty:** `mechanic.md:5,15,23` legitimately reindexes on real primitive changes (e.g. an owner deliberately adds a primitive). Phase 3 drops *retro's* call (`:31`), not the script and not the mechanic's duty.
- **Using a bare `/primitives/|/criterion/` regex in the test:** false-positives on descriptive prose (e.g. retro can still legitimately *mention* "do NOT write into primitives/"). The regex must be write-verb-scoped — see Validation Architecture.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Regenerating `primitives/INDEX.md` | A new indexer / inline retro logic | Existing `scripts/primitives-index.ts` (called by `mechanic`) | It already deterministically regenerates INDEX from `primitives/patterns/`; it is correct and out of scope to touch [VERIFIED: read live]. |
| The verification harness | A test framework, assertion lib | The in-repo plain-node `check()` idiom | Three existing tests already use it; matching it keeps the no-regression suite uniform [VERIFIED: read all three live]. |

**Key insight:** This phase is deletion + reframing, not construction. The only thing built is one grep assertion that mirrors an existing one.

## Live Write-Back Map — every harness-mutation line in `retro/SKILL.md`

> Verified live 2026-06-15. Line numbers are POST-Phase-2 (Phase 2 changed only the run-log location line `:25`-area, numstat 1/1; the write-back lines were intentionally left for this phase per `02-02-SUMMARY.md:68`). The CONTEXT/DIAGNOSIS cite the same `:8,11,12,22,25,28` and they still match live.

| Line | Live text (quoted) | Target dir | Action | Replacement |
|------|--------------------|-----------|--------|-------------|
| `:3` (frontmatter `description`) | "…to feed the neutral primitives and fix the harness — the meta-loop" | primitives/, harness | **REWRITE** | "…to capture what the run taught and propose (not apply) any harness improvements — learnings live with the project." |
| `:6` (H1 title) | "# Retro — the harness learns or it decays" | doctrine framing | **REWRITE** | e.g. "# Retro — capture the run's learnings (the harness changes only by deliberate owner edit)". |
| `:8` (ENFORCEMENT block) | "a project is NOT done until retro runs… the harness improved in at least one concrete way — a new/updated NEUTRAL primitive… A retro that changes nothing is a failed retro." | primitives/, criterion/, skills | **REWRITE (reframe)** | Keep "retro runs as part of done"; change the completion test to "retro is done when `$WORKSPACE/<slug>/RETRO.md` is written (learnings + any proposals). A retro that surfaces zero harness changes is a valid, successful retro." Keep the "Forbidden: promoting aesthetic findings" clause (still true, neutral). |
| `:10-11` (§1 Feed the primitives) | "Promote only aesthetically-neutral process learnings to `primitives/patterns/<name>.md`…" | primitives/ | **REMOVE** the promote-into-primitives directive | Recast §1 as "record neutral process learnings IN `RETRO.md`"; if a learning is reusable harness-wide, list it under "Proposed harness changes" — do not write a file into `primitives/`. |
| `:12` (§1) | "A new slop-tell discovered this run → propose it in `criterion/profiles/<owner>/slop-tells.md` (ratified in §2)." | criterion/ | **REMOVE** the auto-write | "A new slop-tell candidate → record it under 'Proposed harness changes' in `RETRO.md`; the owner ratifies it into `slop-tells.md` deliberately." |
| `:13` (§1) | "Do NOT create a corpus of 'palettes / pairings / heroes that worked.'…" | (descriptive, anti-accumulation) | **KEEP** (neutral; reinforces the thesis) | unchanged |
| `:15-16` (§2 Ratify slop tells) | "Collect `proposed` entries from `criterion/.../slop-tells.md`… Present to the owner: ratify (flag removed) or reject (delete)." | criterion/ | **REWRITE** | The skill should no longer instruct the run to edit `slop-tells.md`. Ratification is the owner's deliberate edit. Recast §2 as "surface slop-tell candidates to the owner as proposals" (no harness write). |
| `:18-19` (§3 Convergence check) | "…propose it as a slop-tell (§2). There is no cross-project decisions-log to update…" | (mostly descriptive) | **KEEP w/ minor rewrite** | Route the proposal to `RETRO.md`'s proposal section instead of §2's (now-removed) write. The "no decisions-log" paragraph is correct anti-accumulation prose — keep. |
| `:21-22` (§4 Calibration feedback) | "Any place the owner overrode an evaluator verdict → add it as a new exemplar in `criterion/.../rubric.md`…" | criterion/ | **REMOVE** the auto-append | "Note the override (with reasoning) under 'Proposed harness changes'; the owner adds the rubric exemplar deliberately." |
| `:24-25` (§5 Harness fixes) | "Write `$WORKSPACE/<project>/RETRO.md`: …**Apply the fixes now, not later** — edit the responsible skill/agent/script/doctrine in the same session, commit each separately. A retro that only documents is a failed retro." | doctrine/, skills, scripts | **PART KEEP / PART REMOVE** | KEEP "Write `$WORKSPACE/<project>/RETRO.md`: what the harness got wrong…". **REMOVE** the "Apply the fixes now… edit the responsible skill/agent/script/doctrine" auto-apply AND the "a retro that only documents is a failed retro" mandate. Replace with: "Capture each fix as a proposal; the owner applies harness edits deliberately. Documenting is the success condition." |
| `:27-28` (§6 Freshness upkeep) | "Update `primitives/sources.md` statuses touched this run; note in the relevant `research/` doc anything that contradicted it…" | primitives/, research/ | **REMOVE** the writes | Recast as "if a source's status changed or contradicted, note it under 'Proposed harness changes' in `RETRO.md`." The "scaffold-became-dead-weight on model upgrade" observation can remain as a proposal too (it currently says "remove it" → reframe to "propose removing it"). |
| `:30-31` (§7 Close) | "`node scripts/primitives-index.ts` · commit everything · if a meta-loop test run, record results… in `$WORKSPACE/<slug>/`" | primitives/ (via reindex) | **REMOVE the reindex call** (per CONTEXT preference) | Drop `node scripts/primitives-index.ts` (retro no longer adds primitives, so it is a no-op; CONTEXT prefers retro not touch primitives at all). KEEP "commit everything" (commits the project workspace) and the meta-loop-results-to-`$WORKSPACE` clause. Reindex stays the `mechanic`'s job on real primitive edits. |

**Removals vs rewrites summary:**
- Pure REMOVE (delete the harness-write directive): `:11` promote, `:12` slop-tell write, `:22` rubric append, the `:25` auto-apply + "failed retro" mandate, `:28` sources/research write, `:31` reindex call.
- REWRITE (keep the intent, reroute to `RETRO.md`/owner): `:3`, `:6`, `:8` (reframe), `:15-16`, `:18-19` (route to proposals), `:24` (keep RETRO.md write), `:27-28` (route to proposals).
- KEEP unchanged: `:13` (anti-corpus prose), the "Forbidden: aesthetic findings" clause in `:8`.

## The Two Enforcement Sites (reframe BOTH)

| Site | Live text | Action |
|------|-----------|--------|
| `retro/SKILL.md:8` | "a project is NOT done until retro runs… A retro that changes nothing is a failed retro." | Reframe (see map above): done = `RETRO.md` written; no-change retro valid. |
| `retro/SKILL.md:25` | "A retro that only documents is a failed retro." | Remove this clause; documenting IS the success condition. |
| **`.claude/skills/webber/SKILL.md:55`** | "Confirm `retro` ran (**the harness must improve** — a neutral primitive, a ratified tell, or a profile/skill fix; …). Retro is part of done, not optional." | **Reframe** to: "Confirm `retro` ran and wrote `$WORKSPACE/<slug>/RETRO.md` (learnings + any proposed harness changes). Retro is part of done; surfacing zero harness changes is valid." Keep "not optional" (retro must RUN), drop "the harness must improve" (it must not auto-mutate). |

[VERIFIED: grep across harness — these are the ONLY two enforcement sites. `gates.md` has no retro mandate (`GATE 5` is the PROGRESS ledger). `orchestration.md` has zero retro mentions.]

## principles.md Reconciliation — the precise Phase 3 / Phase 4 boundary

The DIAGNOSIS/CONTEXT name two framings ("It grows: every critique may propose new tells" and "the harness learns or it decays"). Verified live:

- **"the harness learns or it decays"** lives in `retro/SKILL.md:6` (the H1), NOT in principles.md. It is handled by the `:6` rewrite above.
- **"It grows: every critique may propose new tells; the owner ratifies them in retro."** lives at **`doctrine/principles.md:25`** (inside the slop-tells "living blocklist" bullet) [VERIFIED: grep]. This is the ONE principles.md edit in Phase 3 scope.

**The Phase 3 minimal edit (principles.md:25):** change the growth-mandate clause "It grows: every critique may propose new tells; the owner ratifies them in retro" → a non-auto-grow framing, e.g. "The owner edits this blocklist deliberately; a critique may surface a candidate tell as a proposal (captured in the project's `RETRO.md`), never an automatic write-back." Leave the rest of the bullet (the tell examples, "A ratified tell in a final preview is a critical, blocking issue") intact.

**Explicitly OUT of Phase 3 (→ Phase 4):**
- The word "living" / "living blocklist" framing of `slop-tells.md` as a concept — that is the criterion-as-permeating-instructions reshape (SPEC-01).
- De-historicizing principle #3's dated war-story ("Proven 2026-06-14…") and any other dated provenance — that is SPEC-02 / HYG-02.
- Any broader rewrite of principles.md beyond the single `:25` accumulation-mandate clause.

The boundary in one line: **Phase 3 changes principles.md ONLY where it MANDATES auto-growth (`:25`); Phase 4 changes how the criterion is SHAPED and de-dates it.**

## primitives-index Reindex Decision

**Recommendation: drop retro's `:31` `node scripts/primitives-index.ts` call.** Rationale:
- Retro no longer ADDS files to `primitives/patterns/` (RETRO-01), so the reindex is a guaranteed no-op inside a run.
- CONTEXT states the preference explicitly: "retro does not write into primitives at all, including not regenerating INDEX as part of a run."
- The script itself is NOT modified. The legitimate reindex owner remains the `mechanic` agent: `mechanic.md:5` (job), `:15` ("Reindex… after any PRIMITIVE change"), `:23` ("After ANY primitive write… run `primitives-index.ts`") [VERIFIED: read live]. A future *deliberate, owner-driven* primitive edit triggers a mechanic reindex — that path is untouched and must not break.

**Do not break:** `scripts/primitives-index.ts`, `mechanic.md` reindex duty, `primitives/INDEX.md` (its "do not edit by hand" generated header). Only the retro→script edge is severed.

## Runtime State Inventory

> This is an instruction-surgery phase, not a data migration. There is no stored runtime state to migrate — but there IS accumulated harness sediment, and the boundary on it matters.

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | None — Phase 3 changes future BEHAVIOR, not existing data. The already-accumulated sediment (`criterion/profiles/miguel/{slop-tells,cases,rubric}.md` with provenance tags, `research/` dated captures) is real but its cleanup is **Phase 4** (SPEC-02). | None in Phase 3. Do NOT strip existing provenance tags now. |
| Live service config | None — no external service holds the retro write-back. | None. |
| OS-registered state | None. | None. |
| Secrets/env vars | None referenced by retro. | None. |
| Build artifacts | `primitives/INDEX.md` is a generated artifact, but Phase 3 does not change its generator and does not require regenerating it. | None — leave INDEX.md as-is; mechanic regenerates on real primitive changes. |

**The one trap:** a tempting "while I'm here" cleanup of the existing provenance-tagged criterion files is **Phase 4 scope, not Phase 3**. Phase 3 stops NEW write-back; it does not clean EXISTING sediment.

## Common Pitfalls

### Pitfall 1: Reframing one enforcement site, not both
**What goes wrong:** Only `retro/SKILL.md` is reframed; `webber/SKILL.md:55` still says "the harness must improve… not optional," so unattended (`/webber`) runs keep mandating a harness mutation and the loop is not actually severed.
**Why it happens:** The conductor's enforcement is a *separate file* and the obvious target is only the retro skill.
**How to avoid:** Treat `webber:55` as a co-equal target; the verification asserts BOTH.
**Warning signs:** grep for "harness must improve"/"failed retro"/"not done until" returns any hit after the edits.

### Pitfall 2: A bare directory-name regex false-positives on descriptive prose
**What goes wrong:** A check like `/primitives\/|criterion\//.test(retroSkill)` fails GREEN because the de-accumulated skill legitimately still *mentions* those dirs descriptively (e.g. "do NOT write into `primitives/`", "the owner ratifies into `slop-tells.md`").
**Why it happens:** The thing being banned is the WRITE VERB toward those dirs, not the dir name appearing at all.
**How to avoid:** Scope the regex to write/append/promote/edit verbs that target the harness dirs (see Validation Architecture). This is the same class of mitigation the existing `clean-test.mjs` header documents ("RESEARCH Pitfall 1… would flag historical/diagnosis text rather than live instructions").
**Warning signs:** The check goes RED on a correctly-de-accumulated skill, tempting you to weaken it.

### Pitfall 3: Touching out-of-scope files
**What goes wrong:** Editing engine code, `gate-guard`, `CLAUDE.md`, the spine, the model table, or reshaping criterion content — all explicitly out of scope (CONTEXT Guardrails; ROADMAP "Locked — do not regress").
**How to avoid:** Phase 3 touches exactly: `retro/SKILL.md` (rewrite), `webber/SKILL.md` (one reframe), `principles.md:25` (one clause), `clean-test.mjs` (extend the assertion). Nothing else.
**Warning signs:** A diff that touches `criterion/`, `research/`, `primitives/`, `engine/` (other than the test), `doctrine/orchestration.md`, or `CLAUDE.md`.

### Pitfall 4: Committing the owner's unrelated working-tree edits
**What goes wrong:** `git status` shows ~13 modified files the owner is editing (criterion, doctrine, primitives, research, scripts/genimg.ts, deleted state/*). A `git add -A` sweeps them into a Phase 3 commit.
**Why it happens:** Adjacent edits and broad staging. Phase 2's `02-02-SUMMARY.md:118-120` documents the exact same hazard and its mitigation.
**How to avoid:** Stage ONLY Phase 3's own files/hunks. Phase 2 established the technique: per-file `git diff --cached --numstat` verification, and a restore-HEAD → re-apply-only-my-edit → stage → restore-working dance when the owner's hunk is adjacent. Never `git add -A`/`-am`.
**Warning signs:** `git diff --cached --name-only` lists anything beyond the four Phase 3 files.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Retro as the harness's auto-learning meta-loop (write learnings back into the spec) | Retro as project-only capture + owner-reviewed proposals; harness changes only by deliberate in-place edit | This phase | Severs the #1 accumulation channel the DIAGNOSIS ranks as the contamination engine |
| Two enforcement sites mandate "harness must improve / failed retro" | Both reframed: completion = `RETRO.md` written; no-change retro valid | This phase | A clean run can finish without mutating the spec |

**Deprecated/outdated by this phase:**
- The "feed the primitives" / "ratify into slop-tells in retro" / "apply fixes now in-session" model — replaced by proposals.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Extending `clean-test.mjs` (vs a new test file) is the preferred home for the assertion | Standard Stack / Validation | Low — CONTEXT leaves this to discretion; either works. Planner picks. |
| A2 | The exact new wording for the reframed enforcement and the proposal section is the planner's to finalize; this research specifies intent + shape, not final prose | Write-Back Map / Patterns | Low — the planner writes the literal replacement text; the constraints (no harness write, no-change valid) are locked. |

**Note:** No `[ASSUMED]` factual claims about external tools/versions exist — every line number, file, and caller was verified live this session. The two items above are scope/style choices, not unverified facts.

## Open Questions

1. **Should the reframed `retro/SKILL.md` still RUN as a mandatory pipeline step?**
   - What we know: CONTEXT keeps retro running ("retro is done when RETRO.md is written"); `webber:55` says "Retro is part of done, not optional."
   - What's unclear: Only the *mutation* mandate is dropped, not the *run* mandate — confirmed by CONTEXT. So: retro still runs; it just can't mutate the harness.
   - Recommendation: Keep "retro runs as part of done" in both sites; drop only "must improve / failed retro."

2. **Does the verification need to assert the `webber:55` reframe, or only `retro/SKILL.md`?**
   - What we know: `webber:55` is a real second enforcement site.
   - Recommendation: Assert both — add `webber/SKILL.md` to the checked set and grep for the absence of "harness must improve"/"failed retro"/"not done until it changes" mandates plus presence of the `RETRO.md` write-completion language. Prevents Pitfall 1 from silently regressing.

## Environment Availability

> External dependencies: none beyond Node (already required, ≥23, present — the existing tests run). No DB, no network, no service.

Step 2.6: effectively N/A — pure code/instruction changes. Node ≥23 is present (Phase 1-2 tests ran green).

## Validation Architecture

> `workflow.nyquist_validation` is `true` in `.planning/config.json` — section included.

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Plain Node, no runner — `check(name, cond)` helper + `process.exit(pass?0:1)` idiom [VERIFIED: `clean-test.mjs`, `entrypoint-links.test.mjs`, `gate-guard.test.mjs`] |
| Config file | none — `package.json` has no `scripts` block; tests run directly |
| Quick run command | `node engine/verify/clean-test.mjs` |
| Full suite command | `node engine/verify/clean-test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs` (the exact no-regression suite Phase 2 ran — `02-02-SUMMARY.md:112`) |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| RETRO-01 | `retro/SKILL.md` has zero harness-write-back directives toward `primitives/`/`criterion/`/`doctrine/`/`research/`; writes to `$WORKSPACE/<slug>/RETRO.md` | static grep assertion | `node engine/verify/clean-test.mjs` (extended) | ✅ extend existing |
| RETRO-02 | No-change-retro-valid reframe present in BOTH `retro/SKILL.md` and `webber/SKILL.md`; "failed retro"/"must improve" mandates absent | static grep assertion | `node engine/verify/clean-test.mjs` (extended) | ✅ extend existing |

### The verification check — precise design

Add to `clean-test.mjs` (its charter is "any future re-accumulation turns this red" — RETRO write-back is exactly that). Mirror the existing allowlist + `check()` pattern. Two new banned-pattern groups, deliberately write-verb-scoped so they do NOT false-positive on descriptive prose (Pitfall 2):

```js
// --- Assertion 4: retro/SKILL.md has ZERO harness-write-back directives ---
// Ban a WRITE VERB pointed at a harness dir on the same instruction. Verb-scoped so the
// skill can still DESCRIBE the dirs (e.g. "do NOT write into primitives/") without flagging.
const retro = readFileSync(join(ROOT, ".claude/skills/retro/SKILL.md"), "utf8");
const WRITE_VERB = "(?:promote|append|add|write|edit|update|propose it in|propose into)";
const HARNESS_DIR = "(?:primitives|criterion|doctrine|research)/";
// verb ... harness-dir within a short window (same clause), case-insensitive
const WRITEBACK = new RegExp(WRITE_VERB + "[^.\\n]{0,80}`?" + HARNESS_DIR, "i");
check("retro/SKILL.md has no harness-write-back directive", !WRITEBACK.test(retro));

// retro must route learnings to the project workspace
check("retro/SKILL.md writes to $WORKSPACE/<slug>/RETRO.md",
  /\$WORKSPACE\/<(?:slug|project)>\/RETRO\.md/.test(retro));

// --- Assertion 5: the no-change-retro-valid reframe (both enforcement sites) ---
const FAILED_MANDATE = /(failed retro|harness must improve|NOT done until retro|must change the harness)/i;
check("retro/SKILL.md drops the 'failed retro / must mutate' mandate", !FAILED_MANDATE.test(retro));
const webber = readFileSync(join(ROOT, ".claude/skills/webber/SKILL.md"), "utf8");
check("webber/SKILL.md drops the 'harness must improve' retro mandate", !FAILED_MANDATE.test(webber));

// --- Assertion 6: principles.md no longer mandates auto-growth (the :25 clause) ---
const principles = readFileSync(join(ROOT, "doctrine/principles.md"), "utf8");
check("principles.md drops the 'It grows: every critique may propose new tells' auto-grow mandate",
  !/It grows:\s*every critique may propose new tells/i.test(principles));
```

**Regex notes (anti-false-positive, the load-bearing detail):**
- `WRITEBACK` requires a write VERB within ~80 non-period chars BEFORE a harness dir — so "do NOT **write** into `primitives/`" WOULD still match (it contains write+primitives). **Therefore the de-accumulated skill must phrase its descriptive mentions WITHOUT a write-verb-then-dir on one clause** — e.g. say "learnings stay in `RETRO.md`, never in the harness `primitives/` folder" (no write verb adjacent to the dir). The planner must write the skill prose to satisfy this. Alternative if that proves too brittle: tighten the window to ~25 chars, or whitelist the specific negated phrasing. The planner should choose and the RED→GREEN cycle will prove it.
- `FAILED_MANDATE` matches the exact live mandate strings; their absence proves the reframe.
- Keep these as ADDITIONS — the existing STATE-02 assertions (1-3b) must stay GREEN.

### Sampling Rate
- **Per task commit:** `node engine/verify/clean-test.mjs` (now also covers RETRO).
- **Per wave/phase merge:** the full no-regression suite above.
- **Phase gate:** full suite green before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] Extend `engine/verify/clean-test.mjs` with Assertions 4-6 (RED-first: they must FAIL against the current `retro/SKILL.md`/`webber/SKILL.md`/`principles.md` before the rewrite, GREEN after) — mirrors Phase 2's RED→GREEN two-plan structure (`02-02-SUMMARY.md:122-124`).
- No new fixtures or framework install needed — Node ≥23 present, idiom established.

*(If TDD: ship the extended assertions as the RED commit first, then the rewrites as the GREEN commit, exactly as Phase 2 did.)*

## Security Domain

> `security_enforcement` not set in config. This phase touches no auth, input, crypto, network, or data path — it edits Markdown instruction files and one static-grep test. No ASVS category applies. STRIDE: the only relevant pattern is Tampering — re-introduction of a write-back directive — which is precisely what Assertions 4-6 deterministically detect (same Tampering-mitigation framing the existing `clean-test.mjs` header documents for T-02-01).

## Sources

### Primary (HIGH confidence — all read live this session)
- `.claude/skills/retro/SKILL.md` — every write-back line quoted & mapped (`:3,6,8,10-13,15-19,21-22,24-25,27-28,30-31`)
- `.claude/skills/webber/SKILL.md:55` — the second enforcement site
- `doctrine/principles.md:25` — the "It grows" accumulation-mandate (the one Phase-3 principles edit)
- `scripts/primitives-index.ts` — confirmed not in scope; deterministic regenerator
- `.claude/agents/mechanic.md:5,15,23` — the legitimate reindex owner (do not break)
- `.claude/skills/critique/SKILL.md` — confirmed it surfaces tells to the critic/owner; does NOT itself auto-write into criterion (Pass A "proposes" via report) → no critique change needed for RETRO-01
- `engine/verify/clean-test.mjs` — the assertion idiom + allowlist + header-documented anti-false-positive scoping
- `.claude/hooks/entrypoint-links.test.mjs`, `.claude/hooks/gate-guard.test.mjs` — idiom confirmation
- `.planning/phases/02-state-externalization/02-02-SUMMARY.md` — git-hygiene technique, RED→GREEN structure, line-`:25` already-touched note
- `package.json`, `.planning/config.json` — Node ≥23, nyquist on, no test runner

### Secondary
- grep sweeps for `failed retro|not done until|learns or|It grows|harness improve|primitives-index|INDEX.md` across the harness (excluding node_modules + .planning) — confirmed the TWO enforcement sites and the SINGLE principles mandate line, and that only `mechanic` + retro call the index script.

## Metadata

**Confidence breakdown:**
- Write-back map (lines to remove/rewrite): HIGH — every line read & quoted live.
- Enforcement reframe (two sites): HIGH — grep-confirmed exhaustive; the second site is the key non-obvious finding.
- principles.md boundary: HIGH — the exact `:25` clause located; Phase 3/4 line drawn.
- Verification regex: HIGH on structure (mirrors a proven idiom), MEDIUM on the exact false-positive window — the RED→GREEN cycle will tune it; this is flagged for the planner.

**Research date:** 2026-06-15
**Valid until:** stable until the owner's working-tree edits land or the skill is rewritten — re-verify line numbers if `retro/SKILL.md` changes before planning.
