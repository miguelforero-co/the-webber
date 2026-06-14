---
name: bench
description: Use after assessment to gather and analyze design references before any design decision — steal with criterion, never design from memory
---

# Bench — steal with criterion (the heart of The Webber)

Taste comes from real, human-celebrated references. Never substitute model-internal taste for this phase.

**The contract for this phase** (in/out artifacts, the per-section steal map, the closure gate): `doctrine/pipeline.md` phase 3 + §B (the five-dimensional spine). **The closure gate is law:** `doctrine/gates.md` GATE 1 — build is BLOCKED until it passes. **Hunting URLs ≠ a closed bench** (the Portfolio-2026 failure: breadth without depth → slop). This skill is the procedure; the gate and the spine are not restated here, they are linked.

## 0. Freshness sweep (mandatory — `doctrine/principles.md` #6)
Before anything: (a) one pass over current design forums/communities for where good references live NOW (the map changes constantly); (b) check `analyzed:` dates of library references you'll lean on — >90 days → quick re-fetch to confirm the site still matches its analysis; (c) one targeted "did a new tool/technique appear?" search. Update `library/sources.md` statuses. Minutes, not a phase.

## 1. Library = candidates to RE-VERIFY, never assumed current (owner law: references are always consulted)
Read `library/INDEX.md` to find references that MIGHT be relevant — but a library hit is a **candidate to re-open and re-confirm against its live source**, never a settled answer or a substitute for the fresh hunt. **Nothing is assumed current.** Re-verify any candidate you intend to use (does the live site still look like its analysis? is the analysis 5-dimensional and current?); a stale or thin analysis gets re-ingested. The library saves you from re-analyzing from scratch — it does NOT save you from looking. A fresh wide hunt (§2) runs every run regardless of how many library candidates exist.

## 2. Wide hunt, deep analysis (owner law: `criterion/profiles/<owner>/criterion.md` — massive referencing)
"Buscar 2-3 referencias me parece perezoso… a veces referencio 12 websites." Skim dozens cheaply (gallery thumbnails, quick fetches). Full ingestion goes to the 6-8 WINNERS. Start at `library/sources.md` (the owner's source list is first); verified URL patterns in `research/sources-verified.md`. Select by two tracks: same-industry (steal structure/copy/conversion) AND pure design referents matching the brief's tone (steal by sensation). The owner's loved references from the brief always enter the set.

## 3. Ingest each winner (the five dimensions)
Per site, via the `mechanic` then `analyst` capabilities (`doctrine/orchestration.md`):
- `mechanic`: `node scripts/capture.ts --url <u> --name <slug>` + `node scripts/extract.ts --url <u> --name <slug>` (dembrandt tokens; on failure → screenshots-only, mark `visual estimate`).
- For the 2-3 sites whose MOTION/system you intend to steal: `designlang <url>` for real easings/icon-system stats. **Budget rule:** designlang is the bench long pole (8-16 min/site) — winners-only, never every site.
- **Code-theft (standard when motion/shader/3D is the value):** fetch the live JS bundles (curl/Playwright/Apify for bot-walled sites), identify the stack, extract the rebuildable technique. This is dimension 2 — see `doctrine/pipeline.md` §B.
- Then ONE `analyst` per site writes the 5-dimensional `analysis.md` (`.claude/agents/analyst.md`). Run `node scripts/library-index.ts` after. Agents write incrementally; the orchestrator verifies file existence at every completion (a crash loses in-flight inline content, not disk).

Component & motion benchmark (every project): pull component-level patterns (Magic MCP / 21st.dev, shadcn, React Bits — `library/sources.md`) for the specific components the site needs; audit anything stolen against the owner's `slop-tells.md` BEFORE it enters the project.

## 4. Synthesis (orchestrator, main loop — never delegated)
Read every analysis. Distil **2-3 candidate directions**, each: a name + one-paragraph stance (the extreme it commits to); its reference DNA by dimension ("structure of X, motion from Y's code, restraint in color from Z"); palette + type tendencies pointing to real DESIGN.md tokens; what it would NOT look like. Write the per-section steal map into `bench-directions.md` (every section/interaction → named reference, by dimension — the GATE 1 deliverable).

## Gate — Checkpoint 1
Present the shortlist (key screenshots) + the 2-3 directions with their reference DNA. The owner picks (or remixes) a direction before the direction phase begins. Confirm GATE 1 closure first (`doctrine/gates.md`).
