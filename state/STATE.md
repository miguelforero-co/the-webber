# The Webber — current state

**Last updated: 2026-06-13.** Read this first when resuming. Doctrine: `doctrine/`. History: `state/runs/`. Roadmap: `state/roadmap.md`.

## Where things stand
- **The Webber is being built** as a standalone rebuild of the predecessor "The Studio" (left frozen at `~/Documents/Websites/`). Design rationale carried in `docs/genesis/`.
- **Phase 1 (skeleton + migration with dedup): DONE & validated.** Skeleton + config, lean CLAUDE.md/README, single-source `doctrine/`, centralized `criterion/profiles/miguel/`, migrated `library/` brain (31 refs), `research/` + lean `state/`, archived `examples/`, `migration-audit.mjs` PASS. Two independent verifiers ran; all findings fixed (8 stale refs, robust index, imagery doctrine).
- **Phase 2 (role layer + thin skills): DONE & validated.** 9 capability-based agent contracts (no model names in bodies — verified), the capability→model table with concrete bindings (one edit re-binds everything), 9 thin skills linking to single-source. Role-layer verifier ran; fixed the major (migrated missing mechanics scripts) + minor lived gotchas.
- **Phase 3 (deterministic gates): DONE & validated.** `engine/slop-detector/detect.mjs` (12 tests; calibrated against 5 shipped sites — all read clean, em-dash delegated to the critic on rendered text, emoji range narrowed to exclude legit dingbats), `engine/verify/gate-check.mjs` (7 tests; the mechanical half of the verifier), `.claude/hooks/gate-guard.mjs` (Stop hook, tested idle/fail/pass) + `.claude/settings.json` wiring + enforcement README.
- **Phases 4-5 (engine + tooling): DONE.** Evaluator helpers (12 tests), slop-detector + gate-check + gate-guard hook, Playwright MCP wired (`.mcp.json`), `npm install` + chromium done. The harness build is complete and validated.

## ACTIVE RUN — gin-premium (first validation site), at the BENCH phase
Read `state/PROGRESS-gin-premium.md` → "RESUME HERE — bench" for exact next actions. Brief approved + assessment done; brief/assessment artifacts in `../webber-projects/gin-premium/`. Owner plays client+owner (synthetic validation brief, premise MERIDIANO). Three more validation sites queued (dental-kids, consulting-agency, streetwear-store — see their PROGRESS files). Run them one at a time.

## The 4-site validation is the proof-in-progress
The harness rebuild already surfaced 2 live improvements during this run (fresh-references law, brief purity) — the meta-loop working. Each site: bench → brand → direction → build → critique → retro, one at a time.
The first real run will be the opposed-context validation (e.g. one for kids, one for adults). Prior test sites are archived in `examples/` as reference + calibration data — not active projects.
