---
name: bench
description: Use after assessment to hunt and analyze FRESH design references every project (3 concentric rings) before any design decision — steal with criterion, never from memory or a stored corpus
---

# Bench — fresh hunt, steal with criterion (the heart of The Webber)

Taste comes from real, human-celebrated references, **hunted fresh every single project**. There is no accumulated reference corpus to lean on — a stored library biases the agent toward past aesthetics (proven: a prior run pulled 7 refs, ALL from the library, 0 fresh). The process is always the same fresh loop; the cost (each project pays the full bench, no amortization) is accepted as the price of zero bias. Never substitute model-internal taste for this phase.

**The contract** (in/out artifacts, the closure gate): `doctrine/pipeline.md` phase 3 + §B. **The closure gate is law:** `doctrine/gates.md` GATE 1 — build is BLOCKED until it passes. **Hunting URLs ≠ a closed bench** (the Portfolio-2026 failure: breadth without depth → slop). This skill is the procedure; the gate and the spine are linked, not restated.

## 0. Derive the REQUIRED build-dimensions (from brief + assessment)
Before hunting, decide what this project actually needs. Read the brief + assessment and list the downstream phases → the dimensions whose findings they consume. The build-dimension menu is defined in `doctrine/pipeline.md` §B; choose only the dimensions this project's downstream phases consume.

**This is CONDITIONAL on the project.** A consultancy has no packaging or product-photography; a SaaS has no packaging; a one-pager may not need illustration. Only hunt the dimensions this project's downstream phases will actually consume. Write the required list at the top of `bench-directions.md` — it defines what GATE 1 must cover.

## 1. Freshness sweep (mandatory — `doctrine/principles.md` #6)
Where good references live NOW changes constantly. One pass over current design forums/galleries/communities to refresh the hunt map; one targeted "did a new tool/technique appear for what this project needs?" search. Start from `primitives/sources.md` (the owner's source list) and update its statuses. Minutes, not a phase. There are no "library candidates to re-verify" — every reference is hunted fresh.

## 2. The 3-ring hunt (fresh, wide, every project)
The three rings (in-industry · adjacent-premium · same-use-case-cross-industry) are defined in `doctrine/pipeline.md` §B — hunt all three. Skim dozens cheaply (gallery thumbnails, quick fetches; `scripts/hunt.ts` for fold-only boards) across the rings, then ingest the 6-8 WINNERS that best cover the required dimensions. How bench steals per ring: from ring 1 steal structure/copy/conversion decisions ("they already tested what works"); from ring 2 steal positioning and craft moves the direct industry under-uses; from ring 3 steal by sensation, cross-industry.

The owner's loved references from the brief ALWAYS enter the winner set. Select winners so that **every required build-dimension (§0) is covered by at least one strong reference** — aim for 2-3 per dimension so the direction has choices.

## 3. Ingest each winner — 5 dimensions, into the PROJECT workspace
Fresh references live with the project, NEVER in this organism (no accumulation). Write everything under `$WORKSPACE/<slug>/bench/refs/<site>/`:
- `mechanic`: `node scripts/capture.ts --url <u> --name <site> --out $WORKSPACE/<slug>/bench/refs/<site>/screenshots` (use a UNIQUE `--out` per site — `--name` does not create a subdir).
- **Token reading is multimodal-from-screenshots BY DEFAULT** (owner-approved 2026-06-14): the analyst derives type/color/spacing from the captured pixels and marks values `(visual estimate)`. `scripts/extract.ts` (dembrandt) is the bench long pole AND fails to multimodal on most SPA/e-commerce sites anyway, so it is now OPTIONAL — run it only for a site whose EXACT CSS tokens you specifically need and that you expect dembrandt can read (mostly-static sites). Don't run it across the whole winner set by reflex.
- For the 2-3 sites whose MOTION/system you intend to steal: `designlang <url>` for real easings/icon-system stats. **Budget rule:** designlang is a long pole (8-16 min/site) — winners-only.
- **Code-theft (standard when motion/shader/3D is the value):** fetch the live JS bundles (curl/Playwright/Apify for bot-walled sites), identify the stack, extract the rebuildable technique (`doctrine/pipeline.md` §B, dimension 2).
- Then ONE `analyst` per site writes the 5-dimensional `analysis.md` into that site's folder (`.claude/agents/analyst.md`). **Dispatch all winners in ONE wave (up to 8 concurrent — analysts are the owner-approved exception to the ≤5 cap, `doctrine/orchestration.md`)**, not in staggered waves. Agents write incrementally; the orchestrator verifies file existence at each completion (and persists any analysis the sandbox blocked the subagent from writing).

Component & motion benchmark (every project): pull component-level patterns (Magic MCP / 21st.dev, shadcn, React Bits — `primitives/sources.md`) for the specific components the site needs; audit anything stolen against the owner's `slop-tells.md` BEFORE it enters the project.

## 4. Synthesis → findings BY BUILD-DIMENSION (orchestrator, main loop — never delegated)
Read every analysis. Write `$WORKSPACE/<slug>/bench-directions.md` (project root; the per-site ingests stay in `bench/refs/`):

- **Findings organized by the build-dimension that consumes them** (only the required dimensions from §0). Each finding = **a fresh reference + the stealable move + the twist** (steal with a twist, never verbatim), tagged to its downstream phase. Example: `branding → monkey47: heritage engraving wordmark over newspaper grid · twist: our gin is botanical-modern, keep the engraving line-weight but set it in a contemporary grotesk`.
- **2-3 candidate directions**, each: a name + one-paragraph stance (the extreme it commits to); its reference DNA by dimension; palette + type tendencies pointing to real `DESIGN.md` tokens; what it would NOT look like.
- **The per-section steal map** (every planned section/interaction → named reference, by dimension).

If a REQUIRED dimension produced no finding, a later phase has nothing to steal from → **GATE 1 is not closed for that dimension.** Go hunt it.

## Gate — GATE 1 then Checkpoint 1
GATE 1 closure (`doctrine/gates.md`): fresh 3-ring hunt + ≥6 winners ingested (5-dimensional analyses, in the project workspace) + **≥1 finding per required build-dimension** + the per-section/per-dimension steal map + (no "library hit" shortcut exists). Then present the shortlist (key screenshots) + the 2-3 directions with their reference DNA; the owner picks (or remixes) a direction before the direction phase begins.
