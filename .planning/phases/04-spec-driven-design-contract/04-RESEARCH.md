# Phase 4: Spec-driven Design Contract - Research

**Researched:** 2026-06-15
**Domain:** Markdown instruction-surgery (form reshape + history-strip, content-preserving) + a new contract doc + clean-test assertion extension
**Confidence:** HIGH (this is a closed-world audit of files in-repo; every claim is `[VERIFIED: file:line]`)

## Summary

Phase 4 has three moves on a fixed, fully-inventoried set of files: (1) reframe the criterion as active do/don't LAW (form only), (2) strip per-run historical sediment from `criterion/` + `doctrine/`, and (3) add one `doctrine/spec-driven-design.md` contract referenced from `CLAUDE.md`. The pipeline spine, engine, gates, model table are out of scope and must not be touched. This is NOT a content edit — it is a framing + provenance-strip edit. Every actual taste rule must survive verbatim-in-substance; only its dated provenance and growth-contract scaffolding is removed.

The crux is content-loss safety. Two findings dominate planning. **First**, the single most dangerous trap is the verification regex: `RATIFIED —` / `(ratified —` is a provenance TAG that must be stripped (12 occurrences), but `ratified tell` / `ratified ones` / `a ratified` is a CONCEPT NOUN that must survive (11 occurrences). A naive `/ratified/i` ban deletes legitimate law. Every strip regex must be anchored to the provenance FORM (`RATIFIED —`, `(proposed — `, `Proven YYYY-`, `harness run N`), never the bare word. **Second**, the owner has uncommitted working-tree edits in ALL FOUR primary targets (`criterion.md`, `slop-tells.md`, `principles.md`, `orchestration.md`) — and those edits ADD fresh sediment (`Proven 2026-06-14`, `RATIFIED — Miguel, 2026-06-14`, `owner-approved 2026-06-14`, `owner correction, 2026-06-13`). Phase 3 already hit this exact hazard and solved it with a restore-HEAD line-level staging dance; Phase 4 must reuse it per-hunk.

**Primary recommendation:** Wave 0 = a RED-first content-PRESERVATION test (assert every rule identifier still exists) committed BEFORE any strip, plus the sediment-absence assertions. Then strip file-by-file, keeping preservation green at every step. Convert `cases.md` to timeless precedents (do not delete — its signals are not all redundant). De-historicize `intake.md` only by stripping its two `<!-- ingested … -->` HTML provenance comments and the §13 dated header; preserve the owner's raw Spanish answers verbatim (CONTEXT: "preserve as-is").

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Owner taste law (do/don't) | `criterion/profiles/miguel/` (canonical home, stays) | skills (reference it — Phase 5) | Single source of truth; Phase 4 reshapes form, Phase 5 wires consumers |
| Stable design doctrine | `doctrine/principles.md` + `gates.md` + `pipeline.md` | — | De-historicize principles only; gates/pipeline are dated-clean |
| The loop + zero-accumulation invariant | NEW `doctrine/spec-driven-design.md` | links to pipeline/gates/principles | One named contract, no duplication |
| Entrypoint index | `CLAUDE.md` | — | One added link to the contract; hand-edited, never regenerated |
| De-historicization enforcement | `engine/verify/clean-test.mjs` | — | Same idiom as the existing STATE/RETRO assertions |

## User Constraints (from CONTEXT.md)

### Locked Decisions
- **SPEC-01 (form, not deletion):** criterion stays as LAW with ONE canonical home; do NOT scatter copies into skills (Phase 5 wires). Change = FRAMING: files read as active do/don't ("Do X. Never Y."); `CLAUDE.md` + the contract state criterion is design law shaping every phase. The folder may remain canonical home but must stop being an ARCHIVE that grows per run — remove the growth/living-document framing, present current law only.
- **SPEC-02 (de-historicize criterion + doctrine):** strip per-run provenance tags (`RATIFIED — dental-kids/BRAVA v1, 2026-06-14`, `VERIFIED 2026-06-14`, `Origin: …`); strip "Status: living document" + "How to add" / "add the case here" growth contracts; convert run-keyed `cases.md` entries to timeless do/don't (signal preserved, run-history dropped); strip dated war-stories in doctrine (`Proven 2026-06-14: …`) keeping the PRINCIPLE.
- **SPEC-03 (one contract):** create `doctrine/spec-driven-design.md` stating (a) the loop, (b) the zero-accumulation invariant (harness holds only current spec; state+learnings live in `$WORKSPACE/<project>/`; improvements MODIFY in place, never APPEND history), (c) criterion is design law that permeates. Reference from `CLAUDE.md` (one link, deliberate edit, never regenerated).
- **Guardrails:** PRESERVE every actual taste rule (set of slop-tell names + color/type rules + criterion statements present BEFORE must all be present AFTER). Do NOT touch engine/, hooks, gate-check, state.mjs, the spine, the model table. Do NOT de-date primitives/research (Phase 6). Do NOT wire skills/dedup (Phase 5). `intake.md` is owner's raw intake — preserve as-is unless it carries pure dated provenance.

### Claude's Discretion
- Per-content call on each `cases.md` entry: delete vs convert-to-timeless (CONTEXT: "Planner/researcher decides per-content; the SIGNAL is preserved, the run-history framing is dropped"). **Recommendation below: convert all four, delete none.**
- The exact contract doc structure (within the three required parts).
- The exact assertion forms in clean-test (within the required pattern bans).

### Deferred Ideas (OUT OF SCOPE)
- Wiring every skill to reference criterion via progressive disclosure + the dedup/dead-link sweep → **Phase 5**.
- De-dating primitives/research + the `gpt-image-1.5` contradiction → **Phase 6**.
- Packaging/invocability → **Phase 7**.

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SPEC-01 | Criterion as do/don't instructions referenced by the skills that need them (permeating), not a siloed accumulating folder | Form reshape §"The Criterion Form Reshape"; growth-contract strip targets (slop-tells.md:3-6, :84-88; rubric.md:52). Wiring deferred to Phase 5 — Phase 4 only makes the canonical thing clean + active-voiced. |
| SPEC-02 | Criterion + doctrine de-historicized — no provenance tags, dated case logs, or "how to add" growth contracts; rule = current rule edited in place | Full sediment inventory §"Historical-Sediment Inventory" with file:line + strip/keep per item. NOTE: primitives are SPEC-02 wording but CONTEXT scopes Phase 4 to criterion+doctrine ONLY; primitives = Phase 6. |
| SPEC-03 | One "Spec-driven Design" contract stating loop + zero-accumulation invariant, referenced from entrypoint | §"The Contract Doc": proposes `doctrine/spec-driven-design.md` structure + the one-line `CLAUDE.md` reference. |

## Taste-Content Preservation Manifest

> THE SAFETY NET. Every item below is an actual taste rule that MUST exist (in substance) AFTER the reshape. The reshape changes framing/headers and removes dated provenance — never these rules. The clean-test content-preservation assertion (Wave 0) must grep that a stable identifier for each survives. `[VERIFIED: <file>]` for all.

### criterion.md — master-law statements (all must survive)
1. **MASSIVE referencing is the one non-negotiable** — 6-8 fresh-sites is a FLOOR for analysis depth, not a ceiling for looking; hunt wide, deep-analyze winners. [criterion.md:5-14]
2. **Section-by-section stealing** — every SECTION gets its own reference set, unified by one visual language defined up front. [criterion.md:10-14]
3. **Good design = synthetic harmony** — no dimension may fail; maximalist→coherent-not-heavy, minimalist→spacious-not-boring. [criterion.md:16-20]
4. **Steal validated patterns with a twist** — industry→structure/copy/conversion; visual→cross-industry by sensation; easings/motion stolen verbatim, never invented. [criterion.md:22-26]
5. **The brief score map** — digest brief into score map (animation level, static↔3D, page tree, speed vs wow, scope) BEFORE hunting; the ONE-objective question; paired-references move; never conservative, never lecture. [criterion.md:28-34]
6. **The iconic element rule** — every site needs ONE memorable thing; section rhythm varies construction styles. [criterion.md:36-38]
7. **The audience insight precedent** — audience insight comes first and makes references findable; recalibrates direction before referencing. [criterion.md:40-42]
8. **The bar** — "la gente diga guau"; correct-but-unremarkable = failure. [criterion.md:44-48]
9. **The code-theft law** — for motion/shader/3D refs, screenshots are NOT theft; bench reads the reference's SOURCE (JS bundles, libs, shader params, easings) and rebuilds; research that doesn't reach the build is a failed bench. [criterion.md:50-54]
10. **The award-bar hero** — split hero BANNED; hero is full-height shader/gradient/3D/animated matter; a shader lacking craft fails ("le falta amor"). [criterion.md:56-60]
11. **Doubts first, never pilot silently** — state doubts + capability honesty + defaults BEFORE building. [criterion.md:62-66]
12. **Brand logos ALWAYS generated, never hand-drawn SVG** — full rule + per-mark-type application (vectorial→gpt-image-2→trace; illustrative→Flux; simple UI icons→hand SVG ok); brand stub SVG forbidden as production mark. [criterion.md:68-81 — NOTE: owner working-tree addition, see Risks] |
13. **Brand identity survives implementation** — prominent lockup, correct ground, brand-scale moments; generated sets ship CUT OUT, normalized. [criterion.md:83-85]
14. **Curiosity mandate** — every project investigates unknown techniques; doing it once doesn't exempt doing it again. [criterion.md:87-91]

### slop-tells.md — every named tell (51 bullet items; ALL must survive)
**Typography tells:** default AI fonts (Inter/Roboto/Arial/system-ui as display + Space Grotesk); single italicized hero word; em-dashes in marketing copy; fake-gradient text on every headline; -0.04em tracking on everything; generic "X Grotesk" stand-in for brand type; hand-drawn SVG brand mark/isotype. [:11-17]
**Color tells:** purple/violet gradients (esp. purple-to-pink on white); default glassmorphism; neon-on-near-black "AI SaaS"; evenly-distributed timid palettes; vibecode cobalt/indigo-on-navy; amber/rust/burnt-orange as "safe" accent; famous-brand palette clone (esp. Claude cream+coral, flagged `claude-coral-palette`). [:21-27]
**Layout tells:** three identical feature cards; generic centered hero (badge+headline+subhead+2 buttons+screenshot); status/announcement badge above hero; all-caps tracked eyebrow above hero; split hero (BANNED); cards with solid colored border + tinted fill; bento grid by default; identical 80px section rhythm; ghosting text scrim over busy art; redundant decorative line over a hero that has its own. [:30-40 — last two are owner working-tree additions]
**Content & iconography tells:** emojis as icons; sparkle ✨ "AI features"; "Trusted by" logo bars with invented logos; generic microcopy ("Supercharge…"); lorem/placeholder surviving to preview. [:44-48]
**Illustration & imagery tells:** generic AI-illustration look (soft double drop-shadows, default sheen); illustration at plate scale where brand iconography belongs; no brand world (no packaging/mockups). [:52-54]
**Laziness tells:** static/short/lazy layouts; no strong contrast changes; no bold choices; sites resembling each other / same resource recurring (incl. the cross-sibling signature-device case); run-once entrance animations as only motion; motion that doesn't tell story; character/mascot inconsistency; generated art used only as framed photos; no iconic element; building before bench is CLOSED (incl. "hunting URLs is not a closed bench"); showing a build without a critic-slop pass; reacting to frustration by building faster. [:58-69]
**Implementation & completeness tells:** cropped contextless generated image; logo implemented invisible; dead links in final preview; missing primary conversion path; research documented but not applied. [:73-77]
**Motion tells:** every element fading up with identical timing/easing; hover scale(1.05) uniform on every card/button. [:81-82]

### color-rules.md (LAW — all survive)
- Palette structure = base + lights + darks + accents + gradients (full token family). [:4-6]
- No banned combos — context is law; color from references never invented; no purple-ban dogma beyond slop-tells. [:8-12]
- Photography language follows direction (treatment is a token in direction.md). [:14-18]
- The photo-style extraction workflow (screenshot → multimodal → structure JSON → generate with a twist); applies to photo AND illustration. [:20-23]

### type-rules.md (LAW — all survive)
- **Banned:** Inter; Helvetica (conditional ultra-minimal exception); Space Grotesk; anything saturated-by-recency (test = recency of saturation, not a fixed list). [:4-8]
- **Loves:** protagonist/fun typefaces (not "Claude's"); in-browser type animation; pairing as the default magic. [:10-14]
- **Process rules:** choice from referencing (current award winners, not memory); display decision driven by brief questions; spacing base-8 (4/8/16/32/64); don't over-manipulate kerning/tracking; read updated guidelines. [:17-22]

### rubric.md (evaluator law — all survive)
- The four weighted criteria: Design quality ×3 ≥3; Originality ×3 ≥3 (WOW bar lives here); Craft ×1 ≥2; Functionality ×1 ≥2; any below threshold FAILS the iteration. [:9-14]
- Scores are CONTEXT-RELATIVE (the most important calibration rule) — 4 = "right decisions for THIS brief", not objective beauty. [:16-23]
- Judge-reliability mitigations (separate skeptical evaluator; reasoning-before-scores; desktop/mobile separate passes; 2× type crops; WOW as forced-choice pairwise; keep all iterations; watch rubric-induced convergence). [:25-31]
- The four calibration signals: fit-to-context over universal taste; score the converged state not the first draft; the WOW bar is real; "unique" comes from references not memory. [:46-50]
- **The seed exemplars are taste anchors** — taller-vega (the standard), criteria (liked post-iteration), cafe-la-pepita, cifra, cafe-morena (cautionary), Portfolio-2026 (canonical failure). These are PRESERVED as timeless few-shot anchors (named projects, no run-numbers/dates), NOT as a growth log. [:33-44]

### cases.md (named precedents — SIGNAL survives; see fate decision below)
- Caso Estufas → audience insight before references. [:3-4]
- Caso Agencia → culture-coded referencing (audience-with-a-culture → references from that culture). [:6-7]
- Caso Lukas → mascot consistency failure (identical face/proportions; art cut-out at icon scale). [:9-10]
- Caso Morena → passed-critique failure (WOW gate; "covered the brief" ≠ sufficient). [:12-13]
- Caso Taller Vega → the standard (industry-true restraint + excellent imagery = wow when every decision aligns). [:15-16]

### principles.md (14 principles — all survive; only dated proof stripped)
All 14 founding/new principles + the entire Anti-slop + Imagery&icons sections are LAW and survive. Only the embedded dated proof (`Proven 2026-06-14`, the `Owner law, 2026-06-14` attribution) is stripped while keeping the principle. [:5-34]

### intake.md (owner's raw calibration — preserve as-is)
The §1-§13 Spanish answers are the permanent source of truth for the owner's taste (CONTEXT: preserve as-is). Only the two `<!-- ingested … -->` HTML provenance comments [:7, :161] and the dated §13 header parenthetical [:163] are de-historicized. The owner's words stay verbatim.

## Historical-Sediment Inventory

> Every dated/provenance/growth-contract item to strip or reframe, with exact `file:line` and the precise action. `[VERIFIED]` by grep. **STRIP** = remove the dated/provenance fragment, keep the rule. **REFRAME** = rewrite framing to current-law voice. **KEEP** = a concept word that must NOT be touched (collision guard).

### criterion.md
| Line | Sediment | Action |
|------|----------|--------|
| :3 | "(the raw calibration, ingested 2026-06-11)" | STRIP the date parenthetical; keep "Source: `intake.md`. His words outrank every reference-derived rule." |
| :50 | header "## The code-theft law (§13 — Criteria post-run, 2026-06-12)" | REFRAME → "## The code-theft law" (drop "§13 — Criteria post-run, 2026-06-12") |
| :56, :62 | "(§13)" / "(§13 …)" section tags | STRIP the `§N` intake back-references (they index a dated intake round); keep the headers |
| :68 | header "(§13 — owner correction, 2026-06-13)" | REFRAME → "## Brand logos are ALWAYS generated, never hand-drawn SVG" |
| :74 | "(this is a ratified slop-tell)" | KEEP — "ratified slop-tell" is a concept cross-ref, not a provenance tag |

### slop-tells.md (the densest sediment)
| Line | Sediment | Action |
|------|----------|--------|
| :1 | title "# AI Slop Tells — Living Blocklist" | REFRAME → "# AI Slop Tells — the blocklist" (drop "Living") |
| :3-6 | "Status: **living document**. Every critique pass may propose new tells… Miguel ratifies or rejects proposals during the retro phase…" (growth contract) | STRIP the whole blockquote; replace with one current-law line: "A ratified tell in a final preview is a critical, blocking issue. The owner edits this blocklist deliberately." |
| :7 | "Sources: … (verified, see `research/2026-06-11-foundation.md`); … (verified)." | STRIP the dated `research/2026-06-11-foundation.md` ref + "(verified)" tags; OPTIONAL keep a terse "Sources: owner criterion + analyzed blocklists." (the research/ path is a Phase 6 de-date target — strip the date here, leave the file ref intact or genericize) |
| :16,:17,:25,:26,:34,:36 | "(proposed — criteria, 2026-06-12, Miguel: …)" tags | STRIP the `(proposed — …, DATE, …)` parenthetical; keep the tell + the owner's quoted reasoning if substantive (the quote IS criterion — keep it, drop only the `proposed —`/date scaffolding) |
| :27 | "(RATIFIED — dental-kids/BRAVA v1, 2026-06-14, Miguel: …)" | STRIP `RATIFIED — dental-kids/BRAVA v1, 2026-06-14`; keep tell + the mechanically-flagged `claude-coral-palette` detail + the quote |
| :35 | "(ratified — criteria post-run, 2026-06-12, Miguel: …). Upgraded from proposed to RATIFIED…" | STRIP provenance + the "Upgraded from proposed to RATIFIED" meta; keep "Split hero … is BANNED" + quote |
| :39,:40 | "(RATIFIED — Miguel, 2026-06-14): …" (owner working-tree additions) | STRIP `RATIFIED — Miguel, 2026-06-14`; keep full tell body |
| :52,:53,:54 | "(ratified — Miguel, cafe-morena review)" / "(ratified — Miguel)" | STRIP the `(ratified — …)` provenance; keep tells |
| :56 | header "## Laziness tells (ratified — Miguel, CALIBRATION §8/§12)" | REFRAME → "## Laziness tells" |
| :61 | "RATIFIED instance (Miguel, 2026-06-14, three-site batch): …" | STRIP `RATIFIED instance (Miguel, 2026-06-14, three-site batch):`; keep the cross-sibling rule body verbatim |
| :67 | "(RATIFIED — criteria 2026-06-12 + Portfolio-2026 2026-06-13)" + "(Portfolio-2026: 3 multi-agent hunts, ~700k tokens…)" | STRIP the dated provenance; KEEP the Portfolio-2026 mechanism as a timeless illustrative example (it is a named cautionary precedent, like gates.md uses it — no DATE) |
| :68,:69 | "(RATIFIED — Portfolio-2026, 2026-06-13: …)" / "(RATIFIED — Portfolio-2026, 2026-06-13)" | STRIP `RATIFIED — … , 2026-06-13`; keep tells; Portfolio-2026 as timeless example ok |
| :71 | header "## Implementation & completeness tells (ratified — Miguel, criteria post-run 2026-06-12, CALIBRATION §13)" | REFRAME → "## Implementation & completeness tells" |
| :84-88 | "## How to add a tell" + the 3-step growth procedure | STRIP the entire section (the canonical growth contract; Phase 3 already moved proposal-capture to project RETRO.md) |

### cases.md — FATE DECISION: CONVERT ALL, DELETE NONE
| Line | Sediment | Action |
|------|----------|--------|
| :1 | header "(CALIBRATION §11, §12)" | STRIP the §-tag |
| :9 | "## Caso Lukas (harness run 4)" | CONVERT → "## Caso Lukas" (drop run number) |
| :12 | "## Caso Morena (harness run 2)" | CONVERT → "## Caso Morena" |
| :15 | "## Caso Taller Vega (harness run 1)" | CONVERT → "## Caso Taller Vega" |
**Rationale for convert-not-delete:** every case carries a durable, non-redundant lesson (Estufas/Agencia = audience-first referencing; Lukas = mascot consistency + cut-out-at-icon-scale; Morena = WOW gate; Taller Vega = the standard). Lukas and the audience cases are NOT fully duplicated in slop-tells/rubric. Stripping only the `(harness run N)` parenthetical converts each to a timeless named precedent — exactly the form `rubric.md` and `gates.md` already use named projects in. Deleting would violate the guardrail.

### rubric.md
| Line | Sediment | Action |
|------|----------|--------|
| :3 | "> **Seed only — the full calibration pass is Phase 4.**" | REFRAME — this is a stale planning note (its "Phase 4" is the OLD calibration phase, not this restructure's Phase 4). Drop the "Seed only / follow-up is Phase X" framing; keep "This file makes good design gradable…" |
| :52 | "When the owner overrides an evaluator verdict, add the case here as a new exemplar… (cheap preference learning)." | STRIP — this is a growth contract ("add the case here"). The exemplars remain as fixed anchors; new ones are an owner deliberate edit (consistent with Phase 3's retro de-accumulation). |
| :54-57 | "## Phase-4 follow-up (open)" block (tune anchors / confirm weights / decide threshold) | STRIP — open-todo planning sediment, not law. |
| :39-44 | named exemplars with verdicts | KEEP — timeless few-shot anchors (no run-numbers/dates present); these are LAW. |

### intake.md
| Line | Sediment | Action |
|------|----------|--------|
| :3 | "When you're done… run the `calibrate` skill… it ingests your answers and rewrites the agents'… library's criterion files" + "library/" path | The "how this works / re-run calibrate" framing is a growth contract AND references the dead `library/` path. CONTEXT says preserve intake as-is "unless it carries pure dated provenance." The instructional preamble is borderline. **Recommendation: STRIP only the two `<!-- ingested … -->` comments [:7,:161] and the §13 dated header parenthetical [:163]; leave the Spanish Q&A verbatim. Flag the `library/` dead path + the "calibrate rewrites files" preamble to Phase 5 (dead-link sweep) rather than editing intake content here** — keeps the guardrail strict. |
| :7, :161 | `<!-- ingested 2026-06-11: … -->`, `<!-- ingested 2026-06-12: … -->` | STRIP both HTML provenance comments |
| :163 | "## 13. Post-run Criteria (feedback verbal, 2026-06-12 — transcrito de Miguel)" | REFRAME header → drop the "(feedback verbal, 2026-06-12 — transcrito de Miguel)" date; keep "## 13" content verbatim |

### doctrine/principles.md
| Line | Sediment | Action |
|------|----------|--------|
| :8 | "(Proven 2026-06-14: a giant footer wordmark shipped in three sibling sites though each hunted fresh.)" | STRIP the dated proof; keep the orchestrator-default-convergence principle + the cross-sibling guardrail. (Owner WORKING-TREE edit — see Risks; this line is currently unstaged.) |
| :15 | "(Owner law, 2026-06-14: \"en los proyectos no van instrucciones…\")" | STRIP the dated attribution; keep the SSOT principle + the quote-as-rule if desired (drop the `, 2026-06-14`). |
| :25 | "living blocklist" | KEEP "living blocklist" wording? — **Borderline.** Phase 3 already reconciled the :25 auto-grow clause; the phrase "living blocklist" remains. Per SPEC-01 ("stop being… living-document framing"), REFRAME "living blocklist" → "blocklist". Verify against clean-test Assertion 6 (Phase 3) which bans only "It grows: every critique may propose new tells" — that clause is already gone, so editing "living blocklist" here is safe and in-scope. |
| :32,:33 | "ratified tell" (concept) | KEEP — concept noun, not provenance. |

### doctrine/orchestration.md
| Line | Sediment | Action |
|------|----------|--------|
| :46 | "**Exception (owner-approved 2026-06-14): bench `analyst` dispatches may run up to 8 concurrent…**" | STRIP `owner-approved 2026-06-14`; keep the exception rule as current law. (Owner WORKING-TREE edit — unstaged; see Risks.) |
| :50 | "(Origin: a deep-research workflow once burned the monthly limit with 100+ agents.)" | STRIP per CONTEXT example ("Origin: cafe-la-pepita retro"-style tags). It is an undated war-story origin tag → drop it, keep "what's forbidden is unscoped fan-out…". (Undated but it IS a provenance/war-story "Origin:" tag the CONTEXT explicitly names.) |

### doctrine/gates.md & pipeline.md — NO DATED SEDIMENT
`gates.md` uses named projects (Portfolio-2026, taller-vega, cifra, lukas, cafe-la-pepita) as TIMELESS cautionary/success precedents with NO dates and NO growth contracts. `pipeline.md` is clean. **Leave both untouched** (named-precedent-without-date is the target FORM, not sediment). This sets the canonical pattern for how cases.md/rubric.md should read after conversion.

## The Criterion Form Reshape

How each file reads AFTER, content-identical, framing-active. Single canonical home; NO scattering (Phase 5 wires).

- **slop-tells.md:** Title "AI Slop Tells — the blocklist". Drop the living-document blockquote and the "How to add" section. Each bullet reads as a flat DON'T (it largely already does) with the owner's quote as the WHY. One header line up top: "Each entry is law: a single occurrence in a final preview is a critical, blocking issue." No `proposed`/`RATIFIED` flags — every surviving entry is simply current law.
- **criterion.md:** Already do/don't-voiced; reshape = strip the `§N`/date header tags so each section reads as a standing law ("## The award-bar hero" not "## The award-bar hero (§13)"). Optionally retitle "# Miguel's criterion — the master law" → keep (already law-framed).
- **color-rules.md / type-rules.md:** Already "(LAW, …)" framed with banned/loves/process. Strip the "CALIBRATION §N" parentheticals in the titles; otherwise unchanged — these are model do/don't form.
- **cases.md:** Retitle to timeless precedents; strip `(harness run N)` + the `§11,§12` tag; each becomes "**Caso X** — <lesson>" identical to rubric's named-exemplar form.
- **rubric.md:** Strip the "Seed only / Phase-4 follow-up / add the case here" planning + growth scaffolding; the four criteria + context-relativity + mitigations + signals + fixed exemplars remain as the evaluator's standing law.
- **What does NOT change:** the rules themselves, the owner's quotes (the specificity IS the criterion — criterion.md:3 says so), the canonical location. Permeation is achieved in Phase 5 by skills referencing this clean home; Phase 4 only makes the home clean + active.

## The Contract Doc

**Path:** `doctrine/spec-driven-design.md` (CONTEXT's suggested path; owner's name "Spec-driven Design" in the title).

**Structure (the three required parts, no duplication — link out):**
```markdown
# Spec-driven Design — the Webber contract

The Webber is to design what GSD is to development: a spec you invoke, not a folder
you accumulate. This doc states the loop and the one invariant; everything operational
lives one link away (do not duplicate it here).

## The loop (at a glance)
brief → assessment → bench → direction → motion → build → critique → imagery/brand → retro.
The phases, their gates, and the gate-check are defined ONCE in
`doctrine/pipeline.md` + `doctrine/gates.md`. (Link only — never restate the tables.)

## The zero-accumulation invariant
The harness holds ONLY its current spec (doctrine, criterion, primitives, engine, skills).
- Every project's state, decisions, and learnings live in `$WORKSPACE/<project>/` — never
  inside the harness (`doctrine/principles.md` #8-#9).
- A project run can NEVER write sediment back into the harness (enforced by
  `engine/verify/clean-test.mjs`; the retro write-back channel was severed in Phase 3).
- The spec improves by DELIBERATE, owner-reviewed edits that MODIFY a rule in place —
  never by appending dated history, run logs, or "how to add" growth contracts.
- Delete every project/run artifact and the harness is still intact and runnable (the clean test).

## Criterion is design law that permeates
The owner's `criterion/profiles/<active>/` is do/don't LAW that shapes EVERY pipeline phase
(it is not a siloed folder). It is the single canonical home; the skills that need it
reference it. The owner edits it deliberately; it never grows per run.
```

**CLAUDE.md reference (one line, in "The invariants" block, after the principles line ~14):**
```markdown
- **The contract (the loop + the zero-accumulation invariant):** `doctrine/spec-driven-design.md`.
```
Hand-edit only (ROADMAP Phase-4 note: "treat CLAUDE.md as a spec file… do NOT regenerate"). NOTE: the contract must be added to the clean-test `LIVE` allowlist if any future assertion scans it — but it lives in `doctrine/` which the de-historicization assertions will already scope.

## Verification (clean-test assertions to add)

> Extend `engine/verify/clean-test.mjs` (Idiom: plain node, `check(name, cond)`, exit non-zero on fail — mirrors Assertions 1-6). Scope ALL greps to `criterion/` + `doctrine/` ONLY (read each file via readFileSync over an explicit list). EXCLUDE `.planning/`, `docs/genesis/`, `node_modules`, `research/`, `primitives/` (the latter two are Phase 6). The existing test already documents this allowlist discipline (header lines 13-23) — follow it.

**Collision guard (CRITICAL — the #1 verification trap):** `RATIFIED —` / `(ratified —` / `(proposed —` are provenance TAGS (strip-targets); `ratified tell`, `ratified ones`, `ratified entries`, `a ratified` are CONCEPT NOUNS that MUST survive (11 occurrences). Anchor every regex to the provenance FORM (an em-dash or a date follows), NEVER the bare word.

### Sediment-absence assertions (must be GREEN after strip)
```js
const CRIT = ["criterion.md","slop-tells.md","cases.md","rubric.md","color-rules.md","type-rules.md","intake.md"]
  .map(f => readFileSync(join(ROOT,"criterion/profiles/miguel",f),"utf8")).join("\n");
const DOCT = ["principles.md","orchestration.md"]   // gates/pipeline are already clean; including them is harmless but unnecessary
  .map(f => readFileSync(join(ROOT,"doctrine",f),"utf8")).join("\n");
const SPEC = CRIT + "\n" + DOCT;

// provenance TAGS — anchored to the em-dash/colon form, not the bare word
check("no RATIFIED— provenance tag",        !/RATIFIED\s+(?:instance\s*\(|—|-)/.test(SPEC));
check("no (proposed — …) provenance tag",   !/\(proposed\s+—/i.test(SPEC));
check("no (ratified — …) provenance tag",   !/\(ratified\s+—/i.test(SPEC));
check("no 'living document'/'living blocklist'", !/living\s+(?:document|blocklist)/i.test(SPEC));
check("no 'How to add' growth contract",    !/how to add/i.test(SPEC));
check("no 'add the case here' growth contract", !/add the case here|add .* as a new exemplar/i.test(SPEC));
check("no 'harness run N' case key",         !/harness run\s*\d/i.test(SPEC));
check("no dated 'Proven YYYY-' war-story",    !/Proven\s+\d{4}-\d{2}-\d{2}/.test(SPEC));
check("no other dated provenance (YYYY-MM-DD)", !/\d{4}-\d{2}-\d{2}/.test(SPEC)); // after strip, criterion+doctrine carry NO ISO dates
check("no '<!-- ingested … -->' provenance",  !/<!--\s*ingested/i.test(SPEC));
check("no 'owner-approved YYYY' carve-out tag", !/owner-approved\s+\d{4}/i.test(SPEC));
```
> NOTE on the catch-all `\d{4}-\d{2}-\d{2}` assertion: confirm during planning that NO surviving rule legitimately needs an ISO date (none found in the inventory). If `research/`-path refs like `2026-06-11-foundation.md` remain in slop-tells.md:7, EITHER strip the date from that path here OR scope the date assertion to exclude backtick-quoted file paths. Recommend stripping the date from :7 so the clean assertion holds.

### Contract assertions (must be GREEN)
```js
check("spec-driven-design contract exists", existsSync(join(ROOT,"doctrine/spec-driven-design.md")));
const claudemd = readFileSync(join(ROOT,"CLAUDE.md"),"utf8");
check("CLAUDE.md references the contract", /doctrine\/spec-driven-design\.md/.test(claudemd));
const contract = existsSync(join(ROOT,"doctrine/spec-driven-design.md")) ? readFileSync(join(ROOT,"doctrine/spec-driven-design.md"),"utf8") : "";
check("contract states the zero-accumulation invariant", /zero-accumulation|never .* append|modif.* in place/i.test(contract));
```

### Content-PRESERVATION assertions (Wave 0, RED-FIRST, the safety net — see Risks)
```js
// A stable identifier for each rule cluster MUST still exist. These pass NOW (pre-strip)
// and must STAY green through every strip commit. If a strip deletes a rule, this goes RED.
const slop = readFileSync(join(ROOT,"criterion/profiles/miguel/slop-tells.md"),"utf8");
const KEEP_TELLS = ["Space Grotesk","glassmorphism","split hero","cobalt","amber","cream + coral",
  "three identical feature cards","generic centered hero","ghosting text scrim","Trusted by",
  "Emojis used as icons","Sparkle","Building before the bench is CLOSED","hover scale(1.05)",
  "claude-coral-palette","redundant decorative line"];
for (const t of KEEP_TELLS) check(`slop-tell preserved: ${t}`, slop.includes(t));
// count proxy: the blocklist must not shrink (51 bullet lines pre-strip)
check("slop-tells bullet count ≥ 49", (slop.match(/^\s*-\s/gm)||[]).length >= 49);

const crit = readFileSync(join(ROOT,"criterion/profiles/miguel/criterion.md"),"utf8");
for (const k of ["MASSIVE","synthetic harmony","code-theft","award-bar","split hero is BANNED",
  "Doubts first","generated, never hand-drawn","Curiosity"]) check(`criterion preserved: ${k}`, crit.includes(k));

const cases = readFileSync(join(ROOT,"criterion/profiles/miguel/cases.md"),"utf8");
for (const c of ["Estufas","Agencia","Lukas","Morena","Taller Vega"]) check(`case preserved: ${c}`, cases.includes(c));
```
> The preservation block is the guardrail made executable: it is committed BEFORE any strip (it is green pre-strip), and the strip is done in small commits each re-running it. The sediment-absence block is RED pre-strip and goes GREEN as the strip lands — the two blocks together pin "history gone AND content kept".

## Scope-Trap Boundaries

| Belongs to Phase 4 | Belongs to Phase 5 (LEAN) | Belongs to Phase 6 (HYGIENE) | Already done (Phase 3) |
|--------------------|---------------------------|------------------------------|------------------------|
| De-historicize `criterion/` + `doctrine/principles.md` + `doctrine/orchestration.md` | Wire skills to @-include/reference the clean criterion | De-date `primitives/` + `research/*` (incl. `2026-06-11-foundation.md`) | retro/SKILL.md write-back severed |
| Reframe criterion to active do/don't (single home) | Dedup SSOT violations (bench rings, model table 4×) | Resolve `gpt-image-1.5` transparency contradiction | webber/SKILL.md + retro "harness must improve" mandate |
| Create `doctrine/spec-driven-design.md` + one CLAUDE.md link | Fix the ~13 dead links (`state/`, `library/` leftovers) | Archive `docs/genesis/*` | principles.md:25 "It grows…" auto-grow clause |
| Extend clean-test with SPEC assertions | The `library/` dead path in intake.md:3 + principles.md:34 | Wire-or-remove orphans (verdict.mjs, genimg.ts) | clean-test Assertions 1-6 |

**Do NOT in Phase 4:** touch `engine/` (except adding assertions to `clean-test.mjs`), hooks, gate-check, state.mjs, `pipeline.md`, `gates.md`, the model table in `orchestration.md`, `primitives/`, `research/`, `docs/genesis/`. Do NOT fix dead links or dedup. Do NOT de-date primitives. Do NOT re-edit what Phase 3 already changed (principles.md:25 auto-grow clause, retro/webber mandates) — verify they stay, don't re-do them.

## Common Pitfalls

### Pitfall 1: Naive `/ratified/` ban destroys legitimate concept law
**What goes wrong:** an assertion or a find/replace on the bare word "ratified" deletes 11 legitimate "ratified tell"/"a ratified" concept uses (criterion.md:74, principles.md:25,32,33, gates.md, slop-tells body).
**Avoid:** anchor strip + assert to the provenance form only (`RATIFIED —`, `(ratified —`, `RATIFIED instance (`). Never the bare word.

### Pitfall 2: Owner's working-tree edits ADD sediment to the very files you strip
**What goes wrong:** `criterion.md`, `slop-tells.md`, `principles.md`, `orchestration.md` are dirty NOW and the owner's unstaged hunks introduce fresh `Proven 2026-06-14`, `RATIFIED — Miguel, 2026-06-14`, `owner-approved 2026-06-14`, `owner correction, 2026-06-13`. If the planner edits the working-tree blindly it will (a) commit the owner's unrelated edits, or (b) leave new sediment behind so the clean-test stays RED.
**Avoid:** per-hunk staging via the Phase-3 restore-HEAD dance (see Risks). Crucially: de-historicize the owner's NEW additions too (they carry the same tags) — but commit ONLY the de-historicization hunks, never the owner's substantive content choices.

### Pitfall 3: Catch-all date regex false-positives on a surviving file path
**What goes wrong:** `\d{4}-\d{2}-\d{2}` flags `research/2026-06-11-foundation.md` at slop-tells.md:7 (a file-path reference, not a provenance tag).
**Avoid:** strip the date from that path reference in :7 (recommended), or exclude backtick-quoted paths from that one assertion.

### Pitfall 4: Deleting cases.md or rubric exemplars as "history"
**What goes wrong:** treating named-project precedents (Lukas, taller-vega, Portfolio-2026) as run-history and deleting them — losing real taste signal.
**Avoid:** named-project-without-date is the TARGET form (gates.md already uses it). Convert (strip the run-number), never delete.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | plain node, no runner — `check(name, cond)` + `process.exit(pass?0:1)` |
| Config file | none — `engine/verify/clean-test.mjs` is self-contained |
| Quick run command | `node engine/verify/clean-test.mjs` |
| Full suite command | `node engine/verify/clean-test.mjs && node engine/verify/test.mjs && node engine/state.test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SPEC-02 | No provenance/growth/dated sediment in criterion+doctrine | static grep assertions | `node engine/verify/clean-test.mjs` | ✅ extend |
| SPEC-03 | Contract doc exists + referenced from CLAUDE.md | existsSync + grep | `node engine/verify/clean-test.mjs` | ✅ extend |
| SPEC-01/guardrail | Every rule identifier still present (content preserved) | static grep assertions | `node engine/verify/clean-test.mjs` | ✅ extend (Wave 0) |

### Sampling Rate
- **Per task commit:** `node engine/verify/clean-test.mjs` (preservation must stay green at EVERY strip commit).
- **Per wave merge:** full suite.
- **Phase gate:** full suite green before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] Extend `engine/verify/clean-test.mjs` with the content-PRESERVATION block (RED-first relative to strips: green now, must stay green) + sediment-absence block (RED now, green after strip) + contract block. Single file, no new infra.
- [ ] No framework install needed.

## Environment Availability

Step 2.6: SKIPPED beyond node — pure markdown/JS edits in-repo. `node` is present (the existing tests run). No external services.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `gates.md` + `pipeline.md` carry no dated sediment → leave untouched | Historical-Sediment Inventory | LOW — grep confirmed; if a date hides, the catch-all assertion (if scoped to include them) flags it |
| A2 | `cases.md` signals are not fully redundant → convert all, delete none | cases.md fate | LOW — manual diff vs slop-tells/rubric shows Lukas+audience cases unique; deleting would breach guardrail |
| A3 | rubric.md:3 "Phase 4" refers to the OLD calibration phase, not this restructure | rubric.md strip | MEDIUM — if owner intends a future calibration, keep a neutral "calibration is owner-driven" line instead of a dated "Phase X" todo |
| A4 | The catch-all `\d{4}-\d{2}-\d{2}` assertion is safe after stripping the :7 path date | Verification | LOW — flagged; planner confirms no surviving rule needs an ISO date |

## Open Questions

1. **intake.md "calibrate" preamble (:3).** It is a growth-contract-flavored instruction ("run calibrate; it rewrites the criterion files") AND references the dead `library/` path. CONTEXT says preserve intake "as-is unless pure dated provenance."
   - Recommendation: strip ONLY the `<!-- ingested -->` comments + §13 date here; defer the preamble/`library/` path to Phase 5 (dead-link) to honor the strict intake guardrail. Planner confirms with owner if unsure.
2. **Should `doctrine/orchestration.md` "Origin:" war-story (:50) be stripped in Phase 4?** It is undated but is an "Origin:" provenance tag CONTEXT explicitly names as a strip class. Recommendation: strip it (keep the rule). Low risk either way.

## Sources

### Primary (HIGH confidence — all in-repo, file:line verified)
- `criterion/profiles/miguel/{criterion,slop-tells,cases,rubric,color-rules,type-rules,intake}.md` — read in full
- `doctrine/{principles,gates,pipeline,orchestration}.md` — read/grepped
- `engine/verify/clean-test.mjs`, `engine/verify/test.mjs` — idiom + allowlist discipline
- `CLAUDE.md` — entrypoint, the invariants block (link insertion point ~line 14)
- `.planning/phases/03-retro-deaccumulation/03-02-SUMMARY.md` — what Phase 3 changed + the restore-HEAD staging dance (reuse verbatim)
- `.planning/phases/04-spec-driven-design-contract/04-CONTEXT.md`, `.planning/research/DIAGNOSIS.md`, `REQUIREMENTS.md`, `ROADMAP.md`
- `git diff` / `git status` — owner working-tree edits in all four primary targets

## Metadata
**Confidence breakdown:**
- Sediment inventory: HIGH — exhaustive grep + full reads, every item has file:line + action.
- Preservation manifest: HIGH — every file read in full; the manifest is the literal rule set.
- Verification design: HIGH — collision guard empirically measured (12 tag vs 11 concept occurrences).
- cases.md fate / contract structure: MEDIUM — judgment calls, recommended with rationale.

**Research date:** 2026-06-15
**Valid until:** until the working tree is committed/changed (the owner's unstaged edits are a live variable — re-check `git status` at plan time).
