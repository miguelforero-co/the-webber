# The Webber

A standalone, model-agnostic, designer-agnostic agent that produces award-grade websites by **referencing massively and stealing with criterion** — never from a model's default taste.

Someone says *"I want a website about X."* The Webber interviews them to a complete brief, hunts and deeply ingests real celebrated references, steals per section across five dimensions, designs a grounded direction, builds it, and runs it through a calibrated quality engine before a human sees it. It ships calibrated to one designer's criterion (the base profile), with the engine agnostic to both the model and the owning designer.

It works like a system you **invoke in any project** — not a folder you open. Install it once into your agent's runtime home, then call the conductor from any project directory; every run's state and output lives in *that* project's workspace, never back inside the harness.

---

## Install

Requires **Node ≥ 23**. Clone, then stage the harness into your agent's runtime home:

```bash
git clone https://github.com/miguelforero-co/the-webber.git
cd the-webber
node bin/install.js install --claude     # Claude Code   → ~/.claude/
# node bin/install.js install --codex    # Codex         → ~/.codex/
# node bin/install.js install --all       # every runtime in the registry
```

The installer:
- stages the neutral core to `<home>/the-webber/` (e.g. `~/.claude/the-webber/`),
- generates a thin `skills/webber/SKILL.md` adapter whose `@`-includes point at that staged core (so the conductor resolves from **any** working directory),
- writes a marker-guarded entrypoint (`CLAUDE.md` for Claude, `AGENTS.md` for Codex/universal) — it only ever touches its own managed block, never your existing content,
- and (Claude) wires an optional `Stop`-hook gate net into `settings.json`, marker-tagged so your other hooks are preserved.

It's **idempotent** — re-running stages byte-identical output. Built-ins only: the installer and the gate path run under any agent's Node with **no `npm install`**.

> The optional capture/critique tooling (`playwright`, `designlang`, `dembrandt`) is assumed present in your environment; the install and gate paths do not need it.

### Uninstall

Remove `<home>/the-webber/`, `<home>/skills/webber/`, the managed entrypoint block, and the `the-webber:gate-guard` entry from `<home>/settings.json`.

---

## Quickstart

From inside any project directory, invoke the conductor in your agent:

```
/webber
```

It runs the full pipeline — brief → assessment → bench → (brand) → direction → build → critique → retro — with deterministic gates between phases and human checkpoints preserved. **All output goes to `$WORKSPACE/<project>/`** (configured in `webber.config.json`), never into the harness.

To resume or inspect where a project stands:

```bash
node engine/state.mjs analyze $WORKSPACE/<slug>
```

---

## How a project runs

Brief (interview loop → owner OK) → assessment → **bench** (wide hunt, deep 5-dimensional ingestion of winners — the heart) → brand (when there's no identity) → direction (contract → owner approves) → build (motion spec first; every section cites its steals) → critique (the quality engine: verifier + generator-evaluator loop → owner's eye) → retro (learnings go to the project; the harness only changes through reviewed spec edits, never an aesthetic corpus).

Each phase ends with an automated verifier; a missing phase artifact is a blocking gate. Full definition: [`doctrine/pipeline.md`](doctrine/pipeline.md).

## The laws that matter most

1. **Massive referencing, multidimensional theft** — taste comes from analyzed real references, stolen across layout · motion/code · type · color · brand. Every steal must be visible in the build.
2. **Single source of truth** — every fact lives in one file; everything else links to it.
3. **Critics see live pixels** — no critique without rendered, navigated review.
4. **The WOW bar** — "correct but unremarkable" fails.
5. **Zero accumulative state** — `rm -rf` every project/run artifact and the harness is still intact, runnable, gates enforced; no run ever writes sediment back in.
6. **The owner's calibration outranks everything** — `criterion/profiles/<active>/`.

## Repository map

| Where | What |
|---|---|
| `bin/install.js` | The invocable-distribution installer (descriptor-driven, built-ins only) |
| `capabilities/<id>/` | Runtime registry — one `capability.json` per agent; adding a runtime is adding one file ([registry docs](capabilities/README.md)) |
| `entrypoints/` | The universal `AGENTS.md` + Claude `CLAUDE.md` templates the installer stages |
| `doctrine/` | **Stable doctrine**: `pipeline.md` · `gates.md` · `orchestration.md` · `principles.md` · `spec-driven-design.md` |
| `criterion/profiles/<owner>/` | **Taste as a loadable profile** — the owner's criterion in one place (base: `miguel`) |
| `primitives/` | **Neutral HOW** (`patterns/`), the hunt map (`sources.md`), `INDEX.md`. NOT a reference corpus — references are hunted FRESH per project |
| `engine/` | The thin code layer: `state.mjs` (position resolver) · `slop-detector/` (deterministic linter) · `verify/` (gate-check + per-phase verifiers) |
| `.claude/` | Native discovery homes: `skills/` (thin phase procedures) · `agents/` (capability contracts) · `hooks/` (gate enforcement) |
| `scripts/` | Deterministic mechanics: capture · extract · hunt · motion-capture · mech-check · genimg · primitives-index |
| `$WORKSPACE/<project>/` | **The websites — outside this organism**: brief, assessment, fresh `bench/`, direction, motion, SOURCES, `site/`, critiques |

## Development & tests

The harness has no build step. Run the test suite directly (Node's built-in runner):

```bash
node --test tests/*.test.mjs engine/state.test.mjs engine/verify/*-test.mjs engine/verify/test.mjs
```

The **clean test** (`engine/verify/clean-test.mjs`) is the load-bearing invariant: it proves no project run mutates the harness and that an installed home stays byte-for-byte unchanged after a simulated run.

## Status

Milestone v1.0 complete — gates repaired, state externalized, retro de-accumulated, spec-driven contract in place, skills thinned to single-source, hygiene cleared, and the harness packaged + invocable across agents. Multi-agent install (Claude + Codex) is proven by automated test; a live cold-invoke under a real Codex binary is the one remaining manual check.

## License

MIT © Miguel Forero
