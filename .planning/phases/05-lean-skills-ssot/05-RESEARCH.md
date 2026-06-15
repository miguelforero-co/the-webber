# Phase 5: Lean Skills & SSOT - Research

**Researched:** 2026-06-15
**Domain:** Documentation SSOT / progressive-disclosure refactor of a Markdown-driven agent harness (brownfield, surgical)
**Confidence:** HIGH (everything verified live against the post-Phase-4 working tree)

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions (LEAN-01 / LEAN-02)
- **Thin skills via progressive disclosure** — skills stop restating pipeline/gate/dimension definitions; they reference the canonical home (the "see doctrine/X" pattern; GSD's `@`-include equivalent). PRESERVE each skill's own procedure — only remove DUPLICATED definitions.
- **One canonical home per fact** — collapse the diagnosis-H3 SSOT violations to single sources, leaving a pointer in the skill.
  - bench rings (in-industry · adjacent-premium · same-use-case) + 5 ingestion dimensions → canonical `doctrine/pipeline.md §B`; restated in `bench/SKILL.md` and `.claude/agents/analyst.md` (analyst may keep a one-line working note).
  - build-dimension menu → canonical `doctrine/pipeline.md §B` → `bench/SKILL.md` references it.
  - gate closure checklists (GATE 1/2/4) → canonical `doctrine/gates.md` → `bench`/`direction`/`critique` reference, not re-list.
  - mark-generation law (generate-then-trace) → canonical `criterion/.../criterion.md` + `criterion/.../slop-tells.md` + `doctrine/principles.md` → `brand/SKILL.md` references.
  - cross-sibling divergence rationale → canonical `doctrine/principles.md` #3 → `direction/SKILL.md` keeps the PROCEDURE, references the rationale.
  - wire the taste-applying skills (bench/direction/brand/critique/build) to REFERENCE `criterion/profiles/<active>/` rather than inlining tell names where practical.
- **Zero dead links (verifiable)** — fix every remaining dangling reference (the `library/`→`primitives/` leftovers + any other), and add a deterministic LINK CHECK (extend `clean-test` or a new `*.test.mjs`).

### Claude's Discretion
- Exact pointer wording left in each skill (be conservative; don't over-strip).
- Whether the link check extends `engine/verify/clean-test.mjs` or lands as a new sibling test (recommendation below: NEW sibling test — rationale in Validation Architecture).
- Which `criterion/.../*` references are "where practical" to convert from inlined tell-names to pointers.

### Deferred Ideas (OUT OF SCOPE — Phase 6 / Phase 4)
- De-dating PRIMITIVES + RESEARCH reference material → **Phase 6** (Phase 5 may fix a dead `library/` PATH that points into research/primitives, but does NOT de-date their content).
- The `gpt-image-1.5` transparency contradiction → **Phase 6**.
- Archiving `docs/genesis/`, orphan code (`verdict.mjs`, `genimg.ts`), stale `.gitkeep` → **Phase 6**.
- Packaging/invocability → **Phase 7**.
- Per-run provenance/date war-stories already in criterion/doctrine = **Phase 4 SPEC-02** (already done); new dated war-stories the owner just added in WIP are NOT Phase 5's to strip (see Pitfall 4).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| LEAN-01 | Skills are thin orchestrators that reference shared doctrine/criterion (progressive disclosure) instead of restating pipeline/gate/dimension definitions | §"SSOT Dedup Map" — exact canonical home (file:line), each restatement (file:line), and pointer text to leave; §"Criterion-Reference Wiring" |
| LEAN-02 | Every fact has exactly one canonical home and every cross-reference resolves to an existing file (zero dead links, verifiable) | §"Authoritative Dead-Link Inventory" (exactly 2 dead paths remain); §"Validation Architecture" (the link-check test design) |
</phase_requirements>

## Summary

The diagnosis (H3) called the **core doctrine already tight** and the rot **concentrated** — and that is now even more true post-Phases-1-4. Phases 1-3 fixed every `state/` dangling reference; Phase 4 de-historicized criterion + doctrine and added a single contract. What remains for Phase 5 is genuinely small and surgical:

1. **Dead links: exactly TWO remain** (both `library/`→`primitives/` rename leftovers), not the ~13 the diagnosis listed. The other ~11 were `state/` refs already repaired in Phases 1-2 — **do not re-touch them**. `[VERIFIED: grep + existsSync over all backtick paths in skills/agents/doctrine/criterion/README/CLAUDE.md]`
2. **SSOT dedup is concentrated in `bench/SKILL.md` + `.claude/agents/analyst.md`** restating the 3 rings, the 5 dimensions, and the build-dimension menu — all canonically defined in `doctrine/pipeline.md §B`. Gate checklists are lightly re-listed in `bench/SKILL.md:51`. `direction/SKILL.md` already correctly keeps its procedure and references the rationale (Phase 4 WIP did this), so it needs little or no change. The image-model routing table is the only fact still genuinely duplicated 4× — but its dedup is entangled with the Phase-6 `gpt-image-1.5` contradiction, so Phase 5 should only fix the dead PATH inside it, not collapse the table (see Scope Boundaries).
3. **The link-check test has a ready-made idiom to generalize**: `.claude/hooks/entrypoint-links.test.mjs` already extracts backtick paths, splits on whitespace, filters `looksLikePath`, strips `<placeholder>` segments, skips `$WORKSPACE`/slash-commands, and `existsSync`-checks — but scoped only to CLAUDE.md's session-start block. Phase 5 generalizes that exact code to the full skills/agents/doctrine/criterion/README/CLAUDE.md surface, adding `<owner>`/`<active>` → active-profile resolution.

**Primary recommendation:** Two waves. Wave 0 = a new RED-first `engine/verify/links-test.mjs` (generalize the entrypoint-links idiom) that fails on the 2 dead `library/` paths. Wave 1 = fix the 2 dead paths + collapse the bench/analyst restatements to pointers + (conservatively) wire the criterion references — turning the link test GREEN while keeping every prior suite green and every skill's distinctive procedure intact.

## Architectural Responsibility Map

This is a docs/SSOT phase — the "tiers" are the canonical-home layers of the harness, not runtime tiers.

| Capability (fact owned) | Primary Tier (canonical home) | Secondary Tier | Rationale |
|------------------------|-------------------------------|----------------|-----------|
| Pipeline phases + 3 rings + 5 dimensions + build-dimension menu | `doctrine/pipeline.md` (§B) | — | pipeline.md:3 self-declares "the ONE place the pipeline is defined"; skills/README/CLAUDE.md link, never restate |
| Hard gates + closure checklists (GATE 0-5) | `doctrine/gates.md` | — | gates.md:1 self-declares "the ONE place the gates are defined" |
| Founding principles + anti-convergence rationale (incl. cross-sibling) | `doctrine/principles.md` | — | principles.md #3 owns the orchestrator-default-convergence rationale |
| Owner taste law (mark-gen, hero law, slop tells, palette/type rules) | `criterion/profiles/<active>/` | `doctrine/principles.md` (imagery/icon hard rules cite it) | the now-clean (Phase 4) criterion is the reference target the skills wire to |
| Capability→model table | `doctrine/orchestration.md#capability-model-table` | — | diagnosis: zero model names in agent bodies — already single-sourced, **do not regress** |
| Image-model routing table | (contended — Phase 6 resolves to one home) | `doctrine/principles.md:34`, `~/CLAUDE.md`, `primitives/patterns/imagery-tiers.md`, `research/brand-prompting.md` | Phase 5 fixes only the dead PATH; the SSOT collapse + `gpt-image-1.5` contradiction is Phase 6 (HYG-02) |
| Project DECISIONS/CONTENT (brief, direction, SOURCES…) | `$WORKSPACE/<slug>/` | — | principles.md #8 — never restate harness law in project artifacts (already enforced) |

## Authoritative Dead-Link Inventory (post-Phase-4)

Method: extracted every backtick-quoted path token from `.claude/skills/*/SKILL.md`, `.claude/agents/*.md`, `doctrine/*.md`, `criterion/profiles/miguel/*.md`, `README.md`, `CLAUDE.md`, `research/README.md`; resolved each repo-root-anchored path with `existsSync`. `[VERIFIED: Bash grep + existsSync loop, 2026-06-15]`

### DEAD — Phase 5 MUST fix (exactly 2)

| # | file:line | Dead reference | Correct target | Fix |
|---|-----------|----------------|----------------|-----|
| D1 | `doctrine/principles.md:34` | `library/patterns/imagery-tiers.md` | `primitives/patterns/imagery-tiers.md` (exists) | rename `library/`→`primitives/` in the path. **CAUTION:** this same line carries the `gpt-image-1.5 is unavailable` contradiction — fix ONLY the path token, leave the content for Phase 6. |
| D2 | `research/README.md:8` | `library/sources.md` | `primitives/sources.md` (exists) | the prose `(``library/sources.md`` points here)` is a stale rename leftover. Fix path to `primitives/sources.md`. Note the prose is slightly muddled (it claims the hunt map points at `sources-verified.md`); Phase 5 fixes the dead PATH only — do not rewrite research/ content (Phase 6). |

### "library" as PROSE — conceptually stale, NOT dead links (classify, do NOT necessarily edit)

These are bare-word "library" mentions, not paths. They don't break a link check. They are mild conceptual residue of the old `library/` framing. Recommendation: **leave them to Phase 6's HYG-03 `library/`-leftover sweep** unless the plan explicitly scopes them in — they carry no broken pointer and editing them risks touching de-dating-adjacent prose.

| file:line | Text | Note |
|-----------|------|------|
| `.claude/agents/mechanic.md:23` | "Bench captures are project writes, not **library** writes" | conceptual; harmless |
| `.claude/agents/mechanic.md:28` | "deleting **library** or project directories unbidden" | conceptual; harmless |
| `criterion/profiles/miguel/intake.md:3` | "rewrites … the **library's** criterion files" | conceptual; `calibrate`-skill prose. Also note intake.md:38 "webflow **library**" is a quoted user answer (NOT residue — leave). |

### ALREADY FIXED in Phases 1-3 — do NOT re-flag or re-touch

The diagnosis H3 list of ~13 dead links was dominated by `state/` refs the `state/` teardown left dangling. Verified gone from live instruction surfaces (the surviving `state/` mentions are all legitimate: test files asserting absence, `principles.md:9,16` describing the *rule* that state lives in `$WORKSPACE`, `docs/genesis/` historical text excluded by every suite, and `.planning/`). `[VERIFIED: grep state/ across repo minus docs/genesis,.planning,engine/state]`

- `CLAUDE.md:6,8` · `README.md:18` · `gate-guard.mjs:17,21` · `.claude/hooks/README.md:12,18` · `webber/SKILL.md:26,31,58` · `direction/SKILL.md:47` · `retro/SKILL.md:31` · `gates.md:47` · `orchestration.md:54` · `principles.md:9,16` → **all repaired (Phases 1-3).** The current `direction/SKILL.md:47` and `gates.md:47` now point at `$WORKSPACE/<slug>/PROGRESS.md`, which is the correct externalized home.

### CONFIRMED LIVE (sampled high-risk targets, all resolve)

`scripts/{extract,hunt,motion-capture,capture,primitives-index,mech-check}.ts/.mjs` all exist; `criterion/profiles/miguel/{slop-tells,criterion,rubric,intake,color-rules,type-rules,cases}.md` all exist; `doctrine/{pipeline,gates,principles,orchestration,spec-driven-design}.md` all exist; `primitives/{INDEX,sources}.md` + `primitives/patterns/{imagery-tiers,commerce-presence,product-photography}.md` all exist; `docs/genesis/flow-fix-no-library-bias.md` exists (it is the ONE load-bearing genesis doc, intentionally kept). `[VERIFIED: existsSync]`

**Net: the entire LEAN-02 dead-link fix is 2 one-token path edits.** The bulk of Phase 5's value is LEAN-01 (dedup) + the standing link-check guard.

## SSOT Dedup Map

For each duplicated fact: the canonical home (confirmed to still hold the fact post-Phase-4), the restatement(s) to collapse, and conservative pointer text. **All line numbers are against the current working tree INCLUDING owner WIP** (the Read tool surfaced the uncommitted versions — see Pitfall 4 / Owner WIP).

### SSOT-1 — The 3 concentric rings (in-industry · adjacent-premium · same-use-case)

- **Canonical home:** `doctrine/pipeline.md §B` — line 35 ("The hunt is WIDE and runs in 3 concentric rings: (1) in-industry, (2) adjacent-premium, (3) same use-case / different industry / state-of-the-art") AND the phase-3 row at pipeline.md:14. `[VERIFIED: still present]`
- **Restated in:**
  - `bench/SKILL.md:22-28` — section "## 2. The 3-ring hunt", a full numbered list re-explaining all three rings with examples.
  - `.claude/agents/analyst.md` — does NOT restate the rings (it restates the 5 dimensions instead; see SSOT-2). No action for rings in analyst.
- **Pointer to leave (bench):** keep the section header and the *procedure* (skim dozens cheaply → ingest 6-8 winners covering required dimensions, owner's loved refs always enter); replace the three ring definitions with: `The three rings (in-industry · adjacent-premium · same-use-case-cross-industry) are defined in ``doctrine/pipeline.md`` §B — hunt all three.` The "steal structure/copy" vs "steal by sensation" nuance per ring is bench-specific PROCEDURE and may stay if conservative; but the ring *names + what each ring IS* belong to §B.

### SSOT-2 — The 5 ingestion dimensions (layout · motion/code · type · color · brand/construction)

- **Canonical home:** `doctrine/pipeline.md §B` lines 37-43 (the numbered 5-dimension list, "the standard for any site you ingest, never optional"). `[VERIFIED: still present]`
- **Restated in:**
  - `bench/SKILL.md:31-37` — section "## 3. Ingest each winner — 5 dimensions" (the header names "5 dimensions"; the dimension MECHANICS here — capture/extract/designlang/code-theft/analyst dispatch — are bench PROCEDURE, NOT the dimension definitions, so most of this section STAYS).
  - `.claude/agents/analyst.md:16-22` — section "## The five dimensions (the standard — never optional)", a full re-definition of all five. This is the **clearest duplication** and the diagnosis's named target.
- **Pointer to leave (analyst):** the CONTEXT.md grants "analyst may keep a one-line working note." Recommended: replace the 5-line block with a pointer + the one detail that is analyst-load-bearing and NOT in §B at the same depth — the Code-theft requirement. e.g.: `The five dimensions you cover (layout · motion/code · type · color · brand/construction) are defined in ``doctrine/pipeline.md`` §B — every analysis covers all five, desktop AND mobile. Dimension 2 (motion) REQUIRES a ``## Code theft`` section: identify the stack and extract the rebuildable technique; screenshots can't steal motion.` (Preserve the Code-theft emphasis — it is the analyst's distinctive contract and §B states it only briefly.)
- **Pointer to leave (bench):** keep section 3's mechanics; ensure the header references §B for the dimension definitions rather than implying bench defines them. Bench already cites `doctrine/pipeline.md §B` at line 36 (code-theft) and line 10 (contract) — extend that referencing posture.

### SSOT-3 — The build-dimension menu (branding · photography · packaging · …)

- **Canonical home:** `doctrine/pipeline.md §B:44` (the parenthetical menu "branding · photography · packaging · product-photography · web design · motion · typography · color · voice · illustration — only those this project needs"). `[VERIFIED]`
- **Restated in:** `bench/SKILL.md:15` — the inline menu "`branding` · `photography (art direction)` · `packaging` · `product-photography` · `web design (layout/UI)` · `motion` · `typography` · `color` · `voice/copy` · `illustration`" in section 0.
- **Pointer to leave (bench):** the section-0 PROCEDURE (derive required dimensions from brief+assessment, write the required list atop `bench-directions.md`, conditional-on-project) is bench's own job and STAYS. Replace the verbatim menu with: `the build-dimension menu is defined in ``doctrine/pipeline.md`` §B; choose only the dimensions this project's downstream phases consume.` (Conservative: the bench version adds clarifying suffixes like "(art direction)" — acceptable to keep one canonical menu and drop the duplicate; the suffixes are not load-bearing facts.)

### SSOT-4 — Gate closure checklists (GATE 1 / 2 / 4)

- **Canonical home:** `doctrine/gates.md` — GATE 1 closure bullets (gates.md:24-30), GATE 2 (gates.md:32-36), GATE 4 (gates.md:43-44). `[VERIFIED: still present]`
- **Restated in:**
  - `bench/SKILL.md:51` — "## Gate — GATE 1 then Checkpoint 1" re-lists the closure conditions ("fresh 3-ring hunt + ≥6 winners ingested … + ≥1 finding per required build-dimension + the per-section/per-dimension steal map"). This **partially re-lists** gates.md:24-30.
  - `direction/SKILL.md:46-47` — "## Gate — GATE 2 then Checkpoint 2" — already mostly procedural (render specimen, capture, look, present to owner); references `doctrine/gates.md GATE 2` at line 10. Light touch only.
  - `critique/SKILL.md:8` — already references `doctrine/gates.md GATE 4` and does NOT re-list the closure bullets; it describes the PASS procedure (A0-E). **No dedup needed** — critique is already correctly referencing. Confirm and leave.
- **Pointer to leave (bench):** keep "## Gate — GATE 1 then Checkpoint 1" and the Checkpoint-1 presentation procedure (present shortlist + 2-3 directions, owner picks). Replace the re-listed closure conditions with: `GATE 1 closure conditions are law in ``doctrine/gates.md`` (build is BLOCKED until they pass).` bench already cites `doctrine/gates.md` at lines 10 and 51 — strengthen, don't re-list.
- **CAUTION:** do NOT delete the Checkpoint (human-handoff) procedure — that is skill-owned, not a gate definition.

### SSOT-5 — Mark-generation law (brand marks ALWAYS generated, never hand-drawn SVG → trace)

- **Canonical home:** `criterion/profiles/miguel/criterion.md:68-81` ("Brand logos are ALWAYS generated, never hand-drawn SVG" — the full law incl. by-mark-type breakdown) + `criterion/profiles/miguel/slop-tells.md:15` (the ratified tell) + `doctrine/principles.md:32-33` (the imagery/icon hard rule). `[VERIFIED: all present post-Phase-4]`
- **Restated in:** `brand/SKILL.md:18-22` — full re-statement of the law incl. the by-mark-type breakdown (vectorial → gpt-image-2 → vectorize → hand-clean; illustrative → Flux; UI icons → hand SVG; stub forbidden). This is near-verbatim with criterion.md:76-81.
- **Pointer to leave (brand):** keep the brand PROCEDURE (sections 1-5: wordmark/isotype options citing reference lineage, icon system, palette/type, packaging, BRAND.md output). Replace the law re-statement at 18-22 with: `Marks are ALWAYS generated, never hand-authored SVG — the generate→vectorize→trace law and the by-mark-type routing live in ``criterion/profiles/<active>/criterion.md`` (a hand-drawn SVG mark is a ratified tell, ``slop-tells.md``).` brand already references `criterion/profiles/<owner>/criterion.md` at lines 10/16/18 — lean on it instead of duplicating.

### SSOT-6 — Cross-sibling divergence rationale

- **Canonical home:** `doctrine/principles.md:8` (#3 — the full orchestrator-default-convergence rationale, "shared requirement ≠ shared solution", the giant-footer-wordmark canonical instance) + the ratified recurrence tell at `criterion/profiles/miguel/slop-tells.md:59`. `[VERIFIED]`
- **Restated in:** `direction/SKILL.md:39-44` — "## Cross-sibling divergence check" (owner WIP, uncommitted). This is the PROCEDURE (list signature devices → read siblings → re-derive repeats) and it ALREADY references `doctrine/principles.md #3b` at line 39. **This is the correct shape per CONTEXT.md** ("direction keeps the PROCEDURE, references the rationale"). 
- **Action:** minimal. The procedure stays. Only verify the in-text rationale recap at line 40 ("Fresh referencing does NOT stop the orchestrator…") isn't re-explaining what principles.md #3 owns — a one-line trim referencing #3 for the *why* is enough; the numbered steps are direction-owned PROCEDURE and STAY. Do NOT over-strip — this is the explicit "preserve the procedure" example.

### SSOT-7 — Image-model routing table (the 4× duplication the diagnosis named)

- **Status:** the four copies are `~/CLAUDE.md` (global, out of repo), `primitives/patterns/imagery-tiers.md:11`, `doctrine/principles.md:34`, `research/brand-prompting.md`. Collapsing these to one canonical home is **HYG-02 (Phase 6)** and is entangled with the `gpt-image-1.5` contradiction.
- **Phase 5 action:** ONLY fix the dead PATH (D1: `library/`→`primitives/` at principles.md:34). Do NOT collapse the table, do NOT touch the `gpt-image-1.5` wording. `[CITED: 05-CONTEXT.md "Phase 5 may fix a dead library/ PATH that points there but does NOT de-date / resolve the contradiction"]`

### Already-clean — confirm and DON'T touch

- **Capability→model table** — single-sourced in `doctrine/orchestration.md#capability-model-table`; every agent body says "bound once … this contract never names it." Diagnosis confirmed 0 model names in bodies. **Locked — do not regress** (ROADMAP "Locked — do not regress").
- **`build/SKILL.md`** — already references `doctrine/principles.md`, `primitives/patterns/*`, `criterion/.../criterion.md §13`; its checklists are build-owned QA (favicon/descenders/ticker), not duplicated doctrine. Light/no touch.

## Criterion-Reference Wiring

Which taste-applying skills reference the now-clean criterion, and how to wire each WITHOUT losing its steps. The convention in the repo is `criterion/profiles/<owner>/…` (16 uses) and `criterion/profiles/<active>/…` (2 uses); `activeProfile` in `webber.config.json` = `criterion/profiles/miguel`. `[VERIFIED]` Recommendation: standardize new pointers on `<active>` (matches `webber.config.json`'s key name and `webber/SKILL.md:34,38` usage) OR leave existing `<owner>` as-is to avoid churn — **do not hardcode `miguel`** in skills/agents (only `brand/SKILL.md:37` hardcodes it today, in owner WIP — flag for normalization to placeholder).

| Skill | Applies taste via | Current state | Phase-5 wiring (conservative) |
|-------|-------------------|---------------|-------------------------------|
| `bench` | slop-tells audit before a steal enters; sources | references `primitives/sources.md`, `slop-tells.md` (bench:39) | already wired; just ensure the bare `slop-tells.md` token is qualified enough for the link check (it's a project-relative artifact name in some spots — see Pitfall 3) |
| `direction` | type love/ban + palette + hero law + slop-check | references `criterion/profiles/<owner>/{criterion,type-rules,color-rules}.md` (direction:10) | already correctly wired (Phase 4 WIP). The Anti-list-not-recitation rule (direction:12) is the SSOT-correct pattern — keep. No inlining to strip. |
| `brand` | mark-gen law, isotype style | references `criterion/profiles/<owner>/criterion.md` (10/16/18) but ALSO re-states the mark-gen law verbatim (18-22) | collapse per SSOT-5 → pointer; normalize the hardcoded `criterion/profiles/miguel/...` at brand:37 to `<active>`/`<owner>` |
| `critique` | slop-tells + rubric (the evaluator) | references `criterion/profiles/<owner>/{slop-tells,rubric,criterion}.md` (16/19/30) | already wired correctly — Pass A dispatches with `slop-tells.md`, Pass B scores `rubric.md`. No inlined tell-names to strip. Confirm + leave. |
| `build` | completeness law §13, imagery rules | references `criterion/profiles/<owner>/criterion.md §13` (build:30) + `doctrine/principles.md` (build:28) | already wired; the Copy-QA owner-WIP addition (build:32) is procedure, not a tell re-definition. Light/no touch. |

**Key insight:** the Phase-4 de-historicization already made criterion a clean reference target, and most skills ALREADY reference it correctly. The only skill inlining a criterion FACT verbatim is `brand` (the mark-gen law). "Wire the skills to reference the criterion" is therefore ~90% already done — Phase 5 mostly *confirms* it and fixes the one brand restatement. **Do not manufacture dedup work that isn't there** (over-stripping risk, Pitfall 5).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Parse repo-path references out of Markdown | A new regex/AST parser from scratch | Generalize `.claude/hooks/entrypoint-links.test.mjs:49-61` (backtick-token → split whitespace → `looksLikePath` → strip `<…>` → `existsSync`) | It already solves the exact extraction problem including placeholder stripping and `$WORKSPACE`/slash-command exclusion; the discipline is proven and reviewed |
| Decide what counts as a "repo path" vs a runtime artifact | A bespoke allow/deny heuristic | Reuse the entrypoint-links predicates + clean-test's EXPLICIT allowlist discipline (clean-test header lines 13-23) | Glob-over-repo false-positives on `.planning/`, `docs/genesis/`, quoted user answers — the allowlist mitigation is the established pattern |
| Run the test suite | A new runner / Jest / Vitest | Plain-node `node engine/verify/<test>.mjs` with the `check()` helper + `process.exit(pass?0:1)` | No package.json exists; every test in the repo is plain-node (`entrypoint-links.test.mjs`, `clean-test.mjs`, `state.test.mjs`, `gate-guard.test.mjs`). Match the idiom. |
| Verify "the fact still lives in the canonical home" | Manual eyeballing only | A `KEEP`-style includes() assertion like clean-test Assertion 7 (`KEEP_TELLS`, `criterion preserved`) | Phase 4 already proved the pattern; an SSOT-proxy assertion (canonical home holds the fact + skill holds a pointer) is the verifiable form of LEAN-01 |

## Common Pitfalls

### Pitfall 1: Re-flagging already-fixed `state/` dead links
**What goes wrong:** Treating the diagnosis H3 list (~13 dead links) as the Phase-5 worklist and "re-fixing" `state/` refs that Phases 1-3 already repaired — or worse, flagging the legitimate `state/` mentions (test assertions, the principles-rule describing where state lives).
**Why it happens:** The diagnosis predates Phases 1-4; the roadmap progress TABLE is stale (shows Phases 2-4 "Not started" though their plans are committed at HEAD).
**How to avoid:** Phase 5's dead-link worklist is EXACTLY 2 paths (D1, D2). Trust the live grep, not the diagnosis list.
**Warning signs:** A plan task says "fix state/ refs in webber/SKILL.md" — that's already done.

### Pitfall 2: Collapsing the image-model routing table / touching the gpt-image-1.5 wording
**What goes wrong:** "One canonical home per fact" tempts collapsing the 4× image-routing duplication and resolving the `gpt-image-1.5 unavailable` contradiction — both are Phase 6 (HYG-02).
**Why it happens:** The dead path D1 lives ON the contradictory line (`principles.md:34`).
**How to avoid:** At principles.md:34, change ONLY the token `library/`→`primitives/`. Leave every other word of that line untouched.
**Warning signs:** A diff to principles.md:34 changes more than 8 characters.

### Pitfall 3: The link check choking on project-relative artifact names
**What goes wrong:** Many backtick tokens are NOT repo files — they are `$WORKSPACE/<slug>/` runtime artifacts named bare: `direction.md`, `style.json`, `analysis.md`, `RETRO.md`, `SOURCES.md`, `motion.md`, `brief.md`, `bench-directions.md`, `brand/BRAND.md`, `slop-report-<n>.md`, `DESIGN.md`, `criteria.md`. A naive existsSync over every backtick token will false-FAIL on these.
**Why it happens:** Skills name the artifacts they WRITE into the project workspace using bare filenames.
**How to avoid:** The test must check ONLY tokens that look repo-anchored: contain an internal `/` AND start with a known repo top-level dir (`doctrine/`, `criterion/`, `primitives/`, `research/`, `engine/`, `scripts/`, `.claude/`, `docs/`) OR are a known root file (`CLAUDE.md`, `README.md`, `webber.config.json`). Bare filenames and `$WORKSPACE`-rooted tokens are runtime artifacts → SKIP. This is a stricter `looksLikePath` than the entrypoint test (which only had to handle the small session-start block). See Validation Architecture for the precise predicate.
**Warning signs:** The test fails on `direction.md` / `style.json`.

### Pitfall 4: Owner WIP already adds NEW dated war-stories — don't "de-date" them (wrong phase)
**What goes wrong:** The uncommitted owner WIP in `bench/brand/build/direction` SKILL.md ADDS dated provenance (`gin-premium 2026-06-14`, `consulting-agency 2026-06-14`, `proven 2026-06-14`). A researcher/planner conflating LEAN with SPEC-02 might strip these as "de-historicization."
**Why it happens:** Phase 4 (SPEC-02) de-dated criterion/doctrine; these new dates look like regressions.
**How to avoid:** SPEC-02's clean-test Assertion 8 scopes date-bans to `criterion/` + `doctrine/` ONLY (an explicit allowlist) — it does NOT cover SKILL.md files. De-dating SKILLS is not in Phase 5's LEAN scope NOR Phase 4's SPEC-02 scope. Phase 5 should NOT strip skill dates. (If the owner wants skills de-dated, that's a separate decision.) Phase 5 touches a skill line ONLY to collapse a duplicated definition into a pointer.
**Warning signs:** A Phase-5 diff removes a `2026-06-14` from a skill for "de-dating."

### Pitfall 5: Over-stripping — deleting a skill's actual procedure
**What goes wrong:** "Thin the skills" gets read as "make them short," and a real, distinctive step gets deleted along with a duplicated definition (e.g. removing direction's numbered cross-sibling steps, or bench's capture/extract/designlang mechanics).
**Why it happens:** The line between "duplicated DEFINITION" (remove) and "skill-owned PROCEDURE" (keep) is judgment.
**How to avoid:** The CONTEXT.md is explicit: "PRESERVE each skill's actual procedure — only remove DUPLICATED definitions." Use the Preservation proxy check (below). The test of a duplicated definition: *is this fact's canonical home elsewhere, and does the skill add no procedural value by repeating it?* If the skill USES the fact to do its job (steps, dispatch, gating handoff), keep it; if it merely re-explains what doctrine/criterion already defines, replace with a pointer.
**Warning signs:** A SKILL.md loses a `## section` that contained numbered steps or a script invocation.

## Code Examples

### The path-extraction idiom to generalize (the proven pattern)
```javascript
// Source: .claude/hooks/entrypoint-links.test.mjs:49-61 (VERIFIED, in-repo)
const isSlashCommand = (w) => /^\/[A-Za-z][\w-]*$/.test(w);
const looksLikePath = (w) => (w.includes("/") || /\.md$/.test(w)) && !isSlashCommand(w);
const tokens = [...text.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const pathWords = tokens.flatMap((t) => t.split(/\s+/)).filter(looksLikePath);
for (const raw of pathWords) {
  if (raw.startsWith("$WORKSPACE") || raw.startsWith("$")) continue; // runtime-resolved
  const cleaned = raw
    .replace(/\/<[^>]+>.*$/, "")   // drop "/<slug>" and anything after it
    .replace(/<[^>]+>/g, "");      // strip residual <placeholder>
  if (!cleaned || cleaned.startsWith("$")) continue;
  check(`referenced path exists: ${cleaned}`, existsSync(join(ROOT, cleaned)));
}
```

### Tightened repo-anchored predicate for the full-surface check (Phase 5 addition)
```javascript
// Stricter than the entrypoint test: the full surface names many bare project
// artifacts (direction.md, style.json…) that are NOT repo files. Only check tokens
// rooted at a known repo top-level, or known root files.
const REPO_ROOTS = ["doctrine/","criterion/","primitives/","research/","engine/","scripts/",".claude/","docs/"];
const ROOT_FILES = new Set(["CLAUDE.md","README.md","webber.config.json"]);
const isRepoAnchored = (w) =>
  REPO_ROOTS.some((r) => w.startsWith(r)) || ROOT_FILES.has(w);
// resolve <owner>/<active> placeholder to the active profile before existsSync:
const ACTIVE = "criterion/profiles/miguel"; // from webber.config.json activeProfile
const resolved = cleaned
  .replace(/criterion\/profiles\/(?:<owner>|<active>)/, ACTIVE);
```

### SSOT-proxy assertion (verifiable form of LEAN-01)
```javascript
// Source idiom: engine/verify/clean-test.mjs Assertion 7 (KEEP_TELLS) — VERIFIED
// Canonical home still holds the fact:
check("pipeline §B defines the 5 dimensions",
  /five dimensions|5 dimensions/i.test(pipeline) && /Layout \/ structure/.test(pipeline));
// Skill now points instead of re-defining (negative + pointer):
const analyst = read(".claude/agents/analyst.md");
check("analyst references pipeline §B for the dimensions",
  /doctrine\/pipeline\.md`?\s*(?:§B|\bSB\b)/.test(analyst));
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `library/` dir = the "brain"/reference corpus | `primitives/` (neutral HOW only); reference corpus deleted | pre-rebuild commit `a6fbefe` | 2 path leftovers remain (D1, D2) — Phase 5 closes them |
| `state/` in-harness ledgers | `$WORKSPACE/<slug>/` externalized | Phases 1-2 | all `state/` dead links already fixed |
| Criterion with per-run provenance / "how to add" growth | de-historicized current LAW, edited in place | Phase 4 (SPEC-02) | criterion is now a clean reference target for LEAN-01 wiring |
| Skills + agents restating doctrine/criterion inline | thin orchestrators that reference (progressive disclosure) | **Phase 5 (this)** | the dedup map above |

**Deprecated/outdated:**
- The diagnosis H3 dead-link list (~13) — superseded by the live 2-path inventory here.
- The ROADMAP "Progress" table (shows Phases 2-4 "Not started") — stale; HEAD shows their plans committed and verification commits present (`f8e547b docs(04): phase verification passed`).

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Standardizing new criterion pointers on `<active>` (vs leaving `<owner>`) is a cosmetic choice with no behavioral impact, since both resolve to `criterion/profiles/miguel` | Criterion-Reference Wiring | LOW — if a downstream tool keys on `<owner>` literally, churn could break it; but no code reads these (diagnosis H4: config is eyeballed, not parsed). Recommend leaving `<owner>` to minimize churn. |
| A2 | De-dating the SKILL.md owner-WIP war-stories is NOT in Phase 5 scope (neither LEAN nor SPEC-02 covers skills) | Pitfall 4 | LOW-MED — if the owner intends skills de-dated, the plan would miss it; but CONTEXT.md scopes Phase 5 to dedup+links only, and SPEC-02's test allowlist excludes skills. Flag to owner if uncertain. |
| A3 | The "library" PROSE mentions (mechanic.md:23,28, intake.md:3) are best left to Phase 6 HYG-03 rather than edited in Phase 5 | Dead-Link Inventory | LOW — they're harmless and not links; editing them in Phase 5 is also fine if the plan wants a clean sweep, but it risks touching de-dating-adjacent prose. |

**Net:** all factual/structural claims (dead-link count, canonical homes, line numbers, test idiom) are VERIFIED live. The 3 assumptions are scoping judgments, all LOW risk.

## Open Questions

1. **New test file vs extend clean-test.mjs?**
   - What we know: clean-test.mjs already has a strict allowlist + RED-first discipline and is the STATE/RETRO/SPEC guard; entrypoint-links.test.mjs is the path-extraction idiom.
   - Recommendation: **NEW `engine/verify/links-test.mjs`** (sibling). Rationale: clean-test.mjs is semantically "no accumulation / clean test"; link existence is a different invariant and the file is already 230 lines with 9 dense assertion clusters. A focused links-test is easier to reason about and keeps clean-test's RED-first history intact. The SSOT-proxy assertions (canonical-home-holds-fact + skill-holds-pointer) could go EITHER in links-test or as new clean-test assertions 10+; recommend links-test for cohesion.

2. **Should the link check be wired into a Stop hook / run automatically?**
   - What we know: gate-guard.mjs is the only runtime-wired hook; tests run manually via `node`.
   - Recommendation: out of Phase-5 scope to wire into enforcement (Phase 7 packaging concern). Phase 5 delivers the test as a runnable guard; document the run command. A "standing guard" per CONTEXT.md = the test EXISTS and is green, not necessarily hook-wired.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | running the `.mjs` tests | ✓ | (system) | — |
| node:fs / node:path / node:url | the test (built-ins) | ✓ | built-in | — |

No external tools, registries, or services. This is a pure docs+test phase. No npm install. `[VERIFIED: tests are plain-node, no package.json]`

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | none (plain-node, `check()` helper + `process.exit`) — the repo idiom |
| Config file | none (no package.json) |
| Quick run command | `node engine/verify/links-test.mjs` (new) |
| Full suite command | `node engine/verify/clean-test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/links-test.mjs` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| LEAN-02 | Zero dead links: every repo-anchored backtick path across skills/agents/doctrine/criterion/README/CLAUDE.md resolves | static-grep | `node engine/verify/links-test.mjs` | ❌ Wave 0 (new) |
| LEAN-02 | The 2 known `library/` paths are gone (regression anchor) | static-grep | (assertion inside links-test: `!/library\//.test(corpus)` over the allowlist) | ❌ Wave 0 |
| LEAN-01 | Canonical homes still hold the deduped facts (pipeline §B has rings+dimensions+menu; gates.md has GATE checklists; criterion has mark-gen law) | static-grep | (KEEP-style assertions in links-test) | ❌ Wave 0 |
| LEAN-01 | The deduped skills now POINT instead of re-defining (analyst→§B; bench→§B/gates; brand→criterion) | static-grep | (pointer-present assertions in links-test) | ❌ Wave 0 |
| (preserve) | No prior suite regressed | existing | full suite command above | ✅ exists |

### Sampling Rate
- **Per task commit:** `node engine/verify/links-test.mjs` (the focused guard) — and per-hunk staging (see Owner WIP).
- **Per wave merge:** full suite command (all 6 tests green).
- **Phase gate:** full suite green + the 2 dead `library/` paths verifiably gone + every skill retains its distinctive procedure (Preservation proxy) before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] `engine/verify/links-test.mjs` — NEW. RED-first: must FAIL on D1+D2 before Wave 1 fixes them. Generalizes `entrypoint-links.test.mjs` path-extraction over the full surface (skills/agents/doctrine/criterion/README/CLAUDE.md/research/README.md) with the tightened `isRepoAnchored` predicate + `<owner>`/`<active>`→active-profile resolution. Covers LEAN-02.
- [ ] SSOT-proxy assertions inside `links-test.mjs` (or clean-test) — canonical-home-holds-fact + skill-points-not-redefines. Covers LEAN-01 verifiably.
- [ ] **Preservation proxy** (anti-over-strip, mirrors clean-test Assertion 7): a `KEEP`-style includes() set asserting each thinned skill STILL contains its distinctive procedure markers — e.g. bench still has `scripts/capture.ts` + `3-ring`/`## 2.`/`## 3.` + `Checkpoint 1`; direction still has the numbered cross-sibling steps + `direction-specimen.html`; brand still has sections 1-5 + `BRAND.md`; analyst still has `## Code theft` / `Code-theft`. This is the executable guard against Pitfall 5. Should be GREEN before AND after the thinning (it's a safety net, like Assertion 7).
- [ ] No framework install needed.

## Security Domain

`security_enforcement` is not configured for this harness, and this phase is documentation + a static link-check test with zero external input, network, auth, crypto, or user-data surface. No ASVS category applies. (The one adjacent rule — "API keys via environment variables only", `principles.md:34` — is pre-existing doctrine on the line being path-fixed; Phase 5 does not alter it.) **Section intentionally minimal.**

## Sources

### Primary (HIGH confidence — verified live this session)
- `engine/verify/clean-test.mjs` — the RED-first / explicit-allowlist / collision-guard / KEEP-assertion idioms (lines 13-23, 55-65, 166-194).
- `.claude/hooks/entrypoint-links.test.mjs` — the path-extraction idiom (lines 49-61) to generalize.
- `doctrine/pipeline.md` §B (lines 31-44) — canonical home for rings + 5 dimensions + build-dimension menu.
- `doctrine/gates.md` (lines 24-44) — canonical home for GATE closure checklists.
- `doctrine/principles.md` (#3 line 8; imagery line 34) — cross-sibling rationale + the D1 dead path.
- `criterion/profiles/miguel/{criterion.md:68-81, slop-tells.md:15}` — canonical mark-gen law.
- Live grep + `existsSync` over all backtick paths in skills/agents/doctrine/criterion/README/CLAUDE.md/research/README.md — the 2-path dead-link inventory.
- `git diff` of owner WIP (bench/brand/build/direction SKILL.md) + `git log` — WIP scope and Phase 1-4 commit confirmation.
- `webber.config.json` — `activeProfile = criterion/profiles/miguel`.

### Secondary
- `.planning/research/DIAGNOSIS.md` H3 — the original (now-superseded-for-counts) SSOT + dead-link analysis.
- `.planning/phases/05-lean-skills-ssot/05-CONTEXT.md` — locked decisions / scope split.

### Tertiary
- (none — no WebSearch needed; this is a closed-world repo refactor.)

## Metadata

**Confidence breakdown:**
- Dead-link inventory: HIGH — every path resolved via existsSync; exactly 2 dead.
- SSOT dedup map: HIGH — canonical homes + restatements read line-by-line; line numbers against the live (WIP-inclusive) tree.
- Criterion wiring: HIGH — most skills already correctly reference; only `brand` inlines a fact.
- Test design: HIGH — generalizes an in-repo proven idiom; no new framework.
- Owner-WIP / scope boundaries: MEDIUM-HIGH — A2 (skill de-dating scope) is a judgment flagged for owner.

**Research date:** 2026-06-15
**Valid until:** until the working tree changes materially (the owner WIP is uncommitted — if it is committed/reverted, re-confirm line numbers). Stable otherwise (~14 days).
