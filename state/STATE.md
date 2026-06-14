# The Webber — current state

**Last updated: 2026-06-14.** Read this FIRST when resuming. Full session account: `state/runs/2026-06-14-session.md`. Doctrine: `doctrine/`. Roadmap: `state/roadmap.md`.

## The standing agreements (Miguel's operating rules — honor these)
1. **No library bias** — every project hunts references FRESH (3-ring); `primitives/` holds only neutral HOW; no stored reference corpus. (`docs/genesis/flow-fix-no-library-bias.md`.)
2. **Autonomous runs, no checkpoints** — brief in → site out; the evaluator + gates stand in for the owner; he reviews the finished site. (`/webber`.)
3. **Test-driven harness loop** — the website is a DISPOSABLE TEST. Every site flaw = a HARNESS flaw. Fix harness → DELETE project → re-run from the brief. Feedback is ALWAYS about the system. (memory: `harness-test-driven-loop`.)
4. **Instructions live in the harness, not in projects** — `$WORKSPACE` artifacts hold content+decisions+sources only; never restate a harness law/tell/gate. (`doctrine/principles.md` #8.)

## Harness status: BUILT + HARDENED (this session)
- Flow-fix executed (primitives-only, 3-ring bench, GATE 1 ≥6 fresh analyses). Conductor `/webber` live. Critique hardened after the BRAVA-v1 false-PASS: slop-detector now catches **em-dashes in copy** + the **Claude-coral/famous-brand palette** (both critical); `critic` runs as a SEPARATE dispatch with a forced checklist (hero-not-split · no famous-brand palette · every direction anti-list item verified absent); single-source-of-truth guard added.
- All 4 engine test suites PASS (`engine/slop-detector`, `engine/verify`, `engine/state.test.mjs`, `engine/evaluator`).
- Tooling: fal_ai via Composio (`FAL_AI_RUN_MODEL_SYNC` flux/dev + `fal-ai/birefnet` bg-removal — verified); Playwright/dembrandt/designlang installed; capture.ts/extract.ts require `--out`.

## Validation projects (in `../webber-projects/`, PROGRESS in `state/`)
- **dental-kids (BRAVA)** — RESET to `brief.md` only (2026-06-14). It was the run that exposed the 3 critique holes (now fixed). **NEXT ACTION: re-run autonomously from the brief** to validate the hardened harness.
- **consulting-agency (LODESTAR), streetwear-store (PARCERO)** — brief + assessment done; awaiting runs (one at a time).
- **gin-premium (MERIDIANO)** — brief + assessment + (stale) design exist; its old bench refs were in the deleted `library/references` → needs a fresh bench if resumed.

## The cautionary tales (keep visible)
- **Portfolio-2026** — pipeline skipped → slop (why the hard gates exist; `doctrine/gates.md`).
- **BRAVA v1** — critique self-certified PASS against memory → shipped em-dashes + split hero + Anthropic palette. The fix pattern for ANY tell that slips through: make the check CONCRETE + ENFORCED (detector rule + forced critic checklist), never trust the autonomous evaluator's recall.

## NEXT
Re-run **dental-kids** autonomously from its brief (the test-driven loop). It should now produce a clean site or surface the next harness hole. Then the remaining validation projects.
