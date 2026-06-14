# PROGRESS — gin-premium

- **Project:** ultra-premium gin brand (spirits)
- **Workspace:** ../webber-projects/gin-premium
- **Validation role:** the restrained/material/heritage-cinematic pole; tests brand + product photography + age-gated commerce.
- **Status:** RUNNING (first validation site)
- **Phase:** bench (freshness sweep + wide fresh hunt)
- **Premise:** MERIDIANO — single-latitude small-batch gin, numbered finite lots, bottle-as-collectible.

## Gates passed
- [x] brief — approved 2026-06-13 (`../webber-projects/gin-premium/brief.md`)
- [x] assessment — Next.js, from-scratch, 3 imagery tiers (`../webber-projects/gin-premium/assessment.md`)
- [ ] bench — GATE 1: ≥6 fresh 5-dimensional ingestions + per-section steal map (in progress)

<!-- The orchestrator writes `gate-pending: <phase> | <projectPath>` here when advancing a phase; the Stop hook (gate-guard) verifies it. -->

## RESUME HERE — bench (read this to continue)

**Tooling is ready:** `npm install` done; Playwright chromium installed; `.mcp.json` will offer Playwright MCP on session start (approve it). Scripts run from the organism root.

**Freshness sweep — DONE 2026-06-13 (don't redo):** current galleries confirmed live — SiteInspire, Godly, Awwwards, FWA, CSS Design Awards. 2026 spirits design trend: bottle-as-sculptural-object, tactility/materiality/finish as the value. Forums map unchanged from `library/sources.md`.

**Next actions (bench skill §1-§4):**
1. **Library candidates to RE-VERIFY against live sources (never assumed current — principle #6):** toak-chocolate, aesop, mercury, onyx-coffee, madre-mezcal look relevant to the brief's territories. Re-open each, confirm the live site still matches its analysis, confirm the analysis is 5-dimensional; re-ingest if stale/thin.
2. **Wide FRESH hunt** for the brief's territories (heritage-cinematic dark-ground editorial · material hard-side-light product · editorial photographic luxury · typographic craft heritage), spirits AND cross-industry. Skim dozens; pick 6-8 winners. Galleries above + `library/sources.md`.
3. **Ingest each winner 5-dimensionally** (mechanic → analyst): `node scripts/capture.ts --url <u> --name <slug>` + `node scripts/extract.ts --url <u> --name <slug>` (+ `designlang` on the 2-3 motion winners) → `analyst` writes `library/references/<slug>/analysis.md` (the 5-dim template; code-theft standard for animated refs) → `node scripts/library-index.ts`.
4. **Per-section steal map** into `../webber-projects/gin-premium/bench-directions.md`: every planned section (hero-object, provenance, botanical map, the lot, tasting/serve, acquire, trade, footer) → named reference by dimension.
5. **Synthesize 2-3 directions** (orchestrator, main loop) → present at **Checkpoint 1** for the owner to pick.

**GATE 1 closure (verify before direction/build):** `node engine/verify/gate-check.mjs bench ../webber-projects/gin-premium` must pass (needs `bench-directions.md`) AND ≥6 fresh 5-dim analyses exist. The owner plays client+owner (synthetic brief).
