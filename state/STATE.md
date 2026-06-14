# The Webber — current state

**Last updated: 2026-06-13.** Read this first when resuming. Doctrine: `doctrine/`. History: `state/runs/`. Roadmap: `state/roadmap.md`.

## Where things stand
- **The Webber is being built** as a standalone rebuild of the predecessor "The Studio" (left frozen at `~/Documents/Websites/`). Design rationale carried in `docs/genesis/`.
- **Phase 1 (skeleton + migration with dedup): DONE & validated.** Skeleton + config, lean CLAUDE.md/README, single-source `doctrine/`, centralized `criterion/profiles/miguel/`, migrated `library/` brain (31 refs), `research/` + lean `state/`, archived `examples/`, `migration-audit.mjs` PASS. Two independent verifiers ran; all findings fixed (8 stale refs, robust index, imagery doctrine).
- **Phase 2 (role layer + thin skills): DONE & validated.** 9 capability-based agent contracts (no model names in bodies — verified), the capability→model table with concrete bindings (one edit re-binds everything), 9 thin skills linking to single-source. Role-layer verifier ran; fixed the major (migrated missing mechanics scripts) + minor lived gotchas.
- **Phase 3 (deterministic gates): DONE & validated.** `engine/slop-detector/detect.mjs` (12 tests; calibrated against 5 shipped sites — all read clean, em-dash delegated to the critic on rendered text, emoji range narrowed to exclude legit dingbats), `engine/verify/gate-check.mjs` (7 tests; the mechanical half of the verifier), `.claude/hooks/gate-guard.mjs` (Stop hook, tested idle/fail/pass) + `.claude/settings.json` wiring + enforcement README.
- **Next (interdependent — best done together as the first real run):** Phase 5 (connect Playwright MCP + wire Magic MCP / Composio-Apify), Phase 4 (evaluator-loop machinery + rubric fine-calibration with the owner — needs ~30 min scoring), Phase 6 (opposed-context validation run, e.g. kids vs adults). The evaluator loop is best built against a LIVE project, not in the abstract.

## No active website project yet
The first real run will be the opposed-context validation (e.g. one for kids, one for adults). Prior test sites are archived in `examples/` as reference + calibration data — not active projects.
