# The Webber — current state

**Last updated: 2026-06-13.** Read this first when resuming. Doctrine: `doctrine/`. History: `state/runs/`. Roadmap: `state/roadmap.md`.

## Where things stand
- **The Webber is being built** as a standalone rebuild of the predecessor "The Studio" (left frozen at `~/Documents/Websites/`). Design rationale carried in `docs/genesis/`.
- **Phase 1 (skeleton + migration with dedup): DONE & validated.** Skeleton + config, lean CLAUDE.md/README, single-source `doctrine/`, centralized `criterion/profiles/miguel/`, migrated `library/` brain (31 refs), `research/` + lean `state/`, archived `examples/`, `migration-audit.mjs` PASS. Two independent verifiers ran; all findings fixed (8 stale refs, robust index, imagery doctrine).
- **Phase 2 (role layer + thin skills): DONE & validated.** 9 capability-based agent contracts (no model names in bodies — verified), the capability→model table with concrete bindings (one edit re-binds everything), 9 thin skills linking to single-source. Role-layer verifier ran; fixed the major (migrated missing mechanics scripts) + minor lived gotchas.
- **Next:** Phase 3 (hooks + deterministic slop-detector — first executable code), Phase 4 (evaluator loop + rubric calibration pass with Miguel), Phase 5 (tooling: connect Playwright MCP, wire Magic MCP, Composio/Apify), Phase 6 (opposed-context validation run, e.g. kids vs adults).

## No active website project yet
The first real run will be the opposed-context validation (e.g. one for kids, one for adults). Prior test sites are archived in `examples/` as reference + calibration data — not active projects.
