# The Webber — design spec

**Date:** 2026-06-13 · **Status:** draft for Miguel's review · **Author:** Fable (senior, main loop)
**Companion research:** `RESEARCH-agentic-architecture.md` (my deep-research) + `compass_artifact_…md` (Miguel's cloud deep-research, in Downloads).
**Supersedes (as a rebuild, not an edit):** the current harness "The Studio" (`system/SPEC.md` et al.) — left frozen as reference.

---

## 1. What The Webber is

The Webber is a **standalone, model-agnostic, designer-agnostic agent** that produces award-grade websites by **referencing massively and stealing with criterion** — never by inventing from a model's default taste. Someone says *"I want a website about X"*; the agent interviews them to a complete brief, hunts and deeply ingests real celebrated references, steals per section across five dimensions, designs a grounded direction, builds it, and runs it through a calibrated quality engine before a human ever sees it.

It is shipped **calibrated to Miguel's criterion as the base profile**, but the engine is agnostic to both the underlying model and the owning designer — a different designer could one day load their own profile.

**Three properties that define the rebuild:**
- **Standalone organism.** The agent (engine + brain + criterion) is one portable thing. The websites it produces live **outside** it, in a configurable workspace. Today's `projects/` lives *inside* the harness; that ends.
- **Model-agnostic.** Roles are defined by the *capability a task demands*, not by a model name. One table maps capability→model. Swapping models is a one-place edit.
- **Single source of truth + progressive disclosure.** Every fact lives in exactly one file; everything else links to it. The always-on context is a lean index; depth loads on demand.

### Why a rebuild (the problem being solved)
The current harness is substantially good in *content* (the anti-slop doctrine, the gates, Miguel's calibrated criterion) but its *information architecture* is scattered: the pipeline table is duplicated ×3, model tiers ×6+, hard gates ×2, and Miguel's criterion is smeared across ×7 files — so facts drift (two live contradictions already found). The SOTA research (both reports) converges: keep files as the substrate, but enforce single-source-of-truth, separate stable doctrine from live state, define roles by capability, and make the quality bar a calibrated evaluator loop rather than a single human checkpoint.

---

## 2. Decisions locked (decision log)

| # | Decision | Choice | Source |
|---|---|---|---|
| D1 | Execution substrate | **Hybrid**: native Claude Code hooks for hard gates + a thin code engine only for the generator-evaluator loop & schema validation | Miguel: "la mejor forma posible, SOTA + resultados" |
| D2 | Where outputs live | **Configurable `$WORKSPACE`** outside the organism; the brain/library stays inside | Miguel: standalone organism; recommended option |
| D3 | Owner model | **Criterion as a loadable profile**, Miguel = base profile; usable by others | Miguel: "un agente que puedan usar otros pero mi criterio es la base" |
| D4 | Model-agnostic mechanism | Roles by **capability**; one capability→model table; model named in one place per role | Miguel: model-agnostic mandate |
| D5 | Quality engine | **Per-phase verifier agent (gate) + generator-evaluator loop** with a calibrated 4-criterion rubric + deterministic slop detector | Miguel: "cada etapa pasa un agente que verifica + el humano da el OK"; "lo mejor posible" |
| D6 | Human roles | Miguel plays **both client and owner for now**; separation designed in for future real clients | Miguel: "tú eres ambos por ahora" |
| D7 | Approvals | Two roles: **agent-verifier** (automated, per phase) then **human OK** at human checkpoints | Miguel |
| D8 | Referencing depth | **5-dimensional steal as the standard** (layout · motion/code · type · color · brand/construction), not conditional | Miguel: "la referenciación es lo más importante… cómo funciona, motion, tipografía, cómo está armado a nivel marca" |
| D9 | Live-page tooling | **Connect Playwright MCP** for live navigation (ingestion + evaluator) | Miguel: "definitivamente sí" |
| D10 | Scraping/code-theft | **Apify (already authorized) + Composio access to whatever's needed** (Firecrawl/Exa if useful) | Miguel: "lo que tú necesites te doy acceso" |
| D11 | Previews | **localhost for now**, no Vercel preview deploys | Miguel: "no por ahora, localhost basta" |
| D12 | Name | **The Webber** | Miguel |
| D13 | Validation | Run the rebuilt agent on **deliberately opposed test contexts** (e.g. one for kids, one for adults), current harness frozen as reference | Miguel |

---

## 3. Founding principles (carried + new)

**Carried from The Studio (proven, keep):**
1. **Steal with criterion, never invent from canned tables.** Taste lives in analyzed real references.
2. **Critics see pixels** (and now: live pixels — the evaluator navigates the running page).
3. **Anti-convergence is enforced** via the decisions-log; a reused font/palette/structure needs written justification.
4. **The WOW bar:** "correct but unremarkable" fails.
5. **Frustration doctrine:** frustration → return to process, never build faster. The pipeline IS the anti-slop mechanism.
6. **Nothing is assumed current** (freshness sweep each run).
7. **Miguel's calibration outranks everything** (now: the base profile).

**New (from the SOTA research):**
8. **Single source of truth.** Every fact in exactly one file; the smallest set of high-signal tokens (context rot is real).
9. **Stable doctrine ≠ live state.** Different lifecycles, different folders. No scratch notes in doctrine.
10. **Progressive disclosure.** Lean always-on index; SKILL/agent files thin and link to depth loaded on demand.
11. **Roles by capability, not model.** (D4)
12. **Failure is specification, not capability.** (arXiv MAST) → invest in clear contracts and role definitions.
13. **Disposable scaffolds.** Each scaffold encodes an assumption about what the model can't do alone; re-audit on every model upgrade and remove dead weight (Anthropic dropped context-resets at Opus 4.5, sprints at Opus 4.6).
14. **Referencing is the heart.** The 5-dimensional steal (D8); every steal must be *visible in the build* (kills "documented but not applied").

---

## 4. Architecture — the organism

```
the-webber/                       # standalone agent-organism, portable — CONTAINS NO WEBSITE OUTPUTS
├── README.md                     # the only orientation doc: what it is, how to run, the map
├── CLAUDE.md                     # always-on entrypoint: a LEAN INDEX (routing + invariants), not a manual
├── webber.config.(json|md)       # $WORKSPACE path, active profile, model-table pointer
│
├── .claude/                      # native discovery homes (DO NOT rename — breaks Claude Code)
│   ├── skills/<phase>/SKILL.md    #   thin phase procedures; link to doctrine/criterion, not copies
│   ├── agents/<role>.md           #   capability-based contracts; model bound from the table
│   └── hooks/                     #   deterministic gate hooks (artifact-exists, banned-tell lint)
│
├── doctrine/                     # STABLE doctrine — one source of truth per fact
│   ├── pipeline.md                #   THE pipeline definition (phases, in/out artifacts, gates) — the only copy
│   ├── gates.md                   #   the hard gates — the only copy
│   ├── orchestration.md           #   dispatch protocol + frugality + the capability→model table (the only copy)
│   └── principles.md              #   founding principles + anti-slop doctrine
│
├── criterion/                    # TASTE AS LOADABLE PROFILE
│   └── profiles/miguel/           #   the base profile — Miguel's criterion in ONE canonical place
│       ├── criterion.md            #     the master law (his voice, quotes preserved)
│       ├── slop-tells.md           #     his ratified blocklist
│       ├── rubric.md               #     4-criterion weighted rubric + few-shot calibration exemplars
│       ├── type-rules.md           #     his typography love/ban lists
│       ├── color-rules.md          #     his color deployment rules
│       ├── cases.md                #     his named precedents (estufas, marketing-agency…)
│       └── intake.md               #     raw calibration intake (was CALIBRATION.md)
│
├── library/                      # THE BRAIN — accumulated criterion that compounds (lives in the organism)
│   ├── references/<slug>/          #   per reference: screenshots/ + DESIGN.md + analysis.md (5-dimensional)
│   ├── patterns/  typography/  color/
│   ├── decisions-log.md            #   cross-project anti-convergence
│   ├── sources.md                  #   verified source map
│   └── INDEX.md                    #   generated index
│
├── engine/                       # the thin code layer (hybrid substrate)
│   ├── evaluator/                  #   generator-evaluator loop runner + JSON-schema verdicts + pairwise select
│   ├── slop-detector/              #   deterministic linter (banned fonts/colors/layouts → exit codes)
│   └── verify/                     #   per-phase artifact/schema verifiers invoked by hooks
│
├── scripts/                      # deterministic mechanics (capture, extract, hunt, motion-capture, mech-check, library-index)
├── research/                     # cited research (was system/research/)
└── state/                        # LIVE state — the only volatile docs
    ├── STATE.md                   #   where we are now (lean: current project, what's blocked)
    ├── runs/                      #   run history (was META-LOOP) + roadmap
    └── PROGRESS-<project>.md      #   per-project gate ledger (which gates passed)

$WORKSPACE/<project-slug>/        # ← THE WEBSITES LIVE HERE, OUTSIDE THE ORGANISM (configurable)
    ├── brief.md  assessment.md  direction.md  direction-specimen.html
    ├── bench-directions.md  SOURCES.md  motion.md  style.json
    ├── site/                       #   the website code (stack per project)
    └── critiques/                  #   reports + captures
```

**Native-discovery reconciliation (an assumption I refuse to make blindly):** Claude Code only discovers skills in `.claude/skills/` and subagents in `.claude/agents/`. Renaming them to `phases/`/`roles/` would break the harness. So those folders stay; they become **thin** (name, description, procedure, and links) and point to the heavy content in `doctrine/`, `criterion/`, `library/`. This is exactly progressive disclosure: the skill no longer embeds a copy of the criterion — it links to the one copy.

**`$WORKSPACE` mechanism:** `webber.config` declares the output root (default: sibling `../webber-projects/`, overridable per environment). Every phase writes project artifacts under `$WORKSPACE/<slug>/`. The organism never writes site code into itself. The library (brain) is the deliberate exception — it stays inside, because it *is* the agent's accumulated taste.

---

## 5. The role layer (model-agnostic)

Each `.claude/agents/<role>.md` declares a **capability**, an objective, an output schema, tool/source guidance, and task boundaries (the four-part contract). **No model name appears in the body.** A single table in `doctrine/orchestration.md` maps capability→model, governed by three axes (creative judgment × ambiguity × blast radius).

| Capability | Job | Default tier today | Axis read |
|---|---|---|---|
| **orchestrator** (senior, main loop) | art direction, synthesis, hero, craft judgment, owns checkpoints — never in fan-out | highest | creative + anchoring |
| **builder** | implements one section from the contract | high | taste even with a contract |
| **analyst** | reads ONE reference, writes 5-dimensional analysis | mid | spec'd reading |
| **evaluator/critic** | adversarial scoring vs rubric + slop detection | high | adversarial |
| **verifier** | checks a phase output meets its contract (the per-phase gate) | mid | spec'd checking |
| **maker** | brand / illustration / motion / product-photography generation | varies (anchoring = high) | creative |
| **mechanic** | captures, extraction, indexing, deterministic checks | low | all-low |

**Single mapping, no drift:** the table is canonical. The `model:` in each agent's frontmatter (which the runtime needs) is kept in sync with the table, and `engine/verify/` includes a check that flags any frontmatter that drifts from the table. To change models globally: edit the table, run the sync-check. This is the LiteLLM "reference an abstract group, resolve in one place" pattern adapted to native subagents.

---

## 6. The pipeline (preserved, reorganized, with verifiers)

Every phase ends with a **verifier** (automated gate); human checkpoints are preserved where marked. The pipeline is defined **once** in `doctrine/pipeline.md`; skills are the procedures.

| # | Phase (skill) | What happens | Output (in `$WORKSPACE/<slug>/`) | Verifier gate | Human checkpoint |
|---|---|---|---|---|---|
| 0 | **intake** | someone says "I want a website about X" → routes to brief | — | — | — |
| 1 | **brief** | interview loop: one question at a time, validates answers, **keeps asking until the completeness contract is satisfied** (all domains + one audience insight + score map). Paired-references move when tone is fuzzy. | `brief.md` | brief-completeness verifier | **human OK (client role)** |
| 2 | **assessment** | salvage inventory + stack decision ("as simple as possible, as hero as needed") | `assessment.md` | artifact + stack-justification check | — |
| 3 | **bench** (the heart) | freshness sweep → library-first → WIDE hunt → **deep 5-dimensional ingestion of winners** → per-section steal map | `library/references/*` (brain) + `bench-directions.md` + per-section map | **bench-closed gate** (≥6 ingested w/ 5-dim analysis + per-section map + index run) | **human picks direction (owner)** |
| 4 | **brand** (when no identity) | wordmark/isotype/icons/packaging; generate-and-trace; i2i anchor | `brand/BRAND.md` + assets | kit-completeness + traceability check | folded into Ck2 |
| 5 | **direction** | the design contract; every value traces to an ingested token; **`direction-specimen.html` rendered and looked at** | `direction.md` + specimen | specimen-rendered + decisions-log + slop-tell check | **human approves palette/type/hero (owner)** |
| 6 | **build** | site tree → motion.md → scaffold (tokens first) → section loop (hero by senior; standard sections by builders), each citing its 5-dim steals | `site/` + `SOURCES.md` + `motion.md` | build-gate (bench closed, direction verified, motion+imagery specified) + completeness/detail-QA | — |
| 7 | **critique** = the **quality engine** | generator-evaluator loop (§7) | `critiques/*` | slop=0-critical + rubric thresholds + mechanics | **human final preview (owner)** |
| 8 | **illustration** | steal a style → `style.json` → consistent generation → consistency critique | `style.json` + assets | set-consistency check | — |
| 9 | **retro** | feed the library, ratify tells, anti-convergence log, fix the harness | library updates + `RETRO.md` | library-grew check (blocking) | tell ratification (owner) |

### 6a. The brief completeness loop (newly formalized)
The brief does not close until a **completeness contract** is satisfied: all 10 question domains answered (or explicitly N/A), a written **score map** (animation level, page tree, speed-vs-wow, scope), and **at least one audience insight** that could redirect the whole direction. The verifier checks these; if any is missing, the interviewer keeps asking. This is the "sigue y sigue preguntando hasta que lo tiene todo" Miguel described, made enforceable.

### 6b. The 5-dimensional referencing spine (the heart — D8)
Hunt is WIDE (dozens, cheap skims). Ingestion of the 6-8 winners is DEEP, in five dimensions, **as standard**:
1. **Layout/structure** — composition, section rhythm, hierarchy.
2. **Motion/animation** — real easings/durations (designlang + Playwright live nav) **and code-theft** (read JS bundles via Apify/Playwright; steal the shader/interaction technique, rebuild it — never a static imitation).
3. **Typography** — real faces, scale, source of contrast.
4. **Color** — deployment (dominance, accents, grounds), not just the palette.
5. **Brand/construction** — identity-level decisions and how the site is technically built.

Each future section inherits **named steals by dimension** ("structure from X, motion from Y's code, type from Z"). The critique's reference-application audit verifies **every steal is visible in the build**. Research that ends as an unused document is a failed bench.

---

## 7. The quality engine (D5, D7)

**Layer 1 — deterministic gates (native hooks).** Cheap, objective, unskippable: artifact-exists checks between phases, and the **slop-detector** linting compiled output for banned fonts (Inter/Roboto/Space Grotesk…), banned color signatures (purple-on-white gradients, cobalt-on-navy, amber), and banned layouts (three-equal-card rows, split hero). Exit codes the pipeline reads. A hook refuses to advance a phase whose required artifact is missing — the agent cannot rationalize past it (this is what would have caught Portfolio-2026).

**Layer 2 — per-phase verifier agent.** Each phase output is checked against its contract by a verifier (objective: does this meet the schema/criteria for this phase?). Semantic checks beyond what a hook can grep.

**Layer 3 — the generator-evaluator loop (build↔critique).** The builder generates; a **separate, skeptical evaluator** (never the builder grading itself) scores against the **4-criterion rubric** — design quality, originality, craft, functionality, with **design and originality weighted highest** — navigating the live page via Playwright. It outputs reasoning-before-scores, runs the slop-detector, and uses **pairwise comparison against the previous best** to decide refine-vs-keep (all iterations kept; the best wins). Iterate ~5-15× or until every criterion clears its threshold. Any criterion below threshold fails the whole iteration with specific feedback. This operationalizes the WOW gate: "correct but unremarkable" fails because originality/design fall short.

**Layer 4 — human checkpoints.** The evaluator filters first so the human never sees slop. The **owner** (Miguel for now) gives the final OK at brief / direction / preview.

**Calibration to the owner's taste.** The rubric lives in `criterion/profiles/miguel/rubric.md`, **seeded from existing data** (CALIBRATION §12-13, the decisions-log, the 4 test sites with his recorded reactions: taller-vega = standard, cafe-morena = cautionary, criteria = "no me gustó"), then refined with a short scoring pass. When the owner overrides a verdict, the override becomes a new exemplar (cheap preference learning). Known LLM-judge failure modes are mitigated: separate skeptical evaluator (anti-leniency), explicit rubric (load-bearing), pairwise for subjective qualities, chain-of-thought, and watching that rubric wording doesn't itself induce convergence ("museum quality" effect).

---

## 8. The library (the brain)
Stays inside the organism; it is the agent's accumulated taste. References analyzed during a project are promoted to the shared `library/references/` (as today). Patterns/typography/color syntheses grow each retro (enforced: a retro that adds nothing is a failed retro). `decisions-log.md` enforces anti-convergence across projects. The owner-specific rules move to the `criterion/profiles/miguel/` profile; the generic, transferable knowledge stays in `library/`.

---

## 9. Tooling
| Capability | Tool | Status |
|---|---|---|
| Live-page navigation (ingestion + evaluator eyes) | **Playwright MCP** | connect (D9) |
| Walled-site scraping + reading source/bundles | **Apify** (via Composio) | authorized; + Composio access to Firecrawl/Exa as needed (D10) |
| Component-level steal | **Magic MCP (21st.dev)** | connected, wire into bench |
| Design-token extraction | dembrandt (`extract.ts`) + designlang | present |
| Motion-token / easing theft | designlang + Playwright | present / connect |
| Image generation | fal (Flux, gpt-image-2) via Composio | connected; transparency via generate→background-removal (verify slug first use) |
| Screenshots / video / mechanics | scripts (capture, motion-capture, mech-check) | present |
| Editorial type/color | Typewolf, Fonts in Use (WebFetch) | present |
| Preview hosting | localhost | localhost only for now (D11) |

---

## 10. Migration plan (lose nothing)
The Webber is created as a **new git repo / folder**; the current harness is left frozen as reference. Existing content is copied and reorganized, not rewritten away. Mapping:

| From (The Studio) | To (The Webber) |
|---|---|
| `CLAUDE.md` (duplicated pipeline/tiers/gates) | `CLAUDE.md` lean index + `doctrine/*` |
| `system/SPEC.md` | `doctrine/principles.md` + `doctrine/pipeline.md` (dedup) |
| `system/ORCHESTRATION.md` | `doctrine/orchestration.md` (+ capability→model table) |
| `system/FAILURE-MODES.md` | `doctrine/gates.md` |
| `system/STATE.md` | `state/STATE.md` (lean) + history → `state/runs/` |
| `system/META-LOOP.md`, `ROADMAP.md` | `state/runs/` |
| `system/CALIBRATION.md` | `criterion/profiles/miguel/intake.md` |
| `library/miguel-criterion.md`, `typography/miguel-rules.md`, `color/miguel-rules.md`, `patterns/miguel-cases.md` | `criterion/profiles/miguel/*` |
| `library/` (references, generic patterns/type/color, decisions-log, sources, INDEX) | `library/` (kept — the brain) |
| `system/research/*` | `research/*` |
| `.claude/skills/*`, `.claude/agents/*` | same paths, made thin + capability-based |
| `scripts/*` | `scripts/*` + new `engine/*` (evaluator, slop-detector, verify, hooks) |
| `projects/*` (the 4-6 test sites) | **archived as reference examples + calibration data**; future outputs go to `$WORKSPACE` |

Every file gets a destination; nothing is deleted. The two live contradictions found (Portfolio-2026 in-scope-vs-out; ORCHESTRATION P0 scratch notes) get resolved during the move into the single-source files.

---

## 11. Validation plan (D13)
After the rebuild, prove the flow generalizes by running The Webber end-to-end on **deliberately opposed test contexts** — e.g. one product/service for kids (playful, maximalist, illustration-led) and one for adults (restrained, editorial, or premium) — chosen to force divergent palettes, typefaces, motion, and hero idioms. Success criteria (from the original SPEC, kept): the sites are distinguishable at first glance (verifiable against the decisions-log), zero ratified tells in final previews, the evaluator loop caught and blocked real issues before the human gate, and Miguel rates each "publishable with minor tweaks" or better. The current harness's test sites are the comparison baseline.

---

## 12. Implementation note (scope)
This rebuild is large; implementation will be **decomposed into phases** in the plan (e.g. P1 scaffold the organism + migration; P2 the doctrine/criterion/library reorg with dedup; P3 the role layer + capability table; P4 the hooks + slop-detector; P5 the evaluator loop + rubric calibration; P6 connect Playwright/Magic/Composio tooling; P7 the opposed-context validation run + retro). Each phase gets its own plan→execute cycle.

---

## 13. Open items parked (not blocking the design)
- Exact rubric thresholds and the precise weighting of the 4 criteria — tuned during calibration (P5).
- Whether the brief intake is a slash-command or a free-conversation trigger — decided at P1.
- Firecrawl/Exa vs Apify-only for code-theft — decided empirically when building the bench (P6).
- Final `webber.config` schema — decided at P1.
