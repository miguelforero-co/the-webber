# Orchestration — who runs The Webber and how

## Who orchestrates

**The main session IS the orchestrator** — the senior designer (the most capable model available), activated by `CLAUDE.md` the moment a session opens. There is no separate orchestrator agent: the senior holds the project's full context, makes every creative judgment, dispatches specialists, verifies their output, and owns the human checkpoints. Subagents never dispatch other subagents; the tree is one level deep, always. **Synthesis and creative judgment happen in the main loop, never delegated.**

## Model selection is a DECISION, not a hardcode (model-agnostic)

Roles are defined by the **capability a task demands**, never by a model name. Each `.claude/agents/<role>.md` declares its capability, an objective, an output schema, tool/source guidance, and task boundaries — and contains NO model name in its body. This one table is the single place capability maps to a concrete model.

### Capability→model table {#capability-model-table}

Before every dispatch, score the task on three axes — **creative judgment** (follows a spec ↔ invents/interprets style), **ambiguity** (inputs fully specified ↔ require taste to resolve), **blast radius** (cheaply redoable ↔ anchors later work) — and pick the capability.

| Capability | Job | Tier | Concrete model (today) | Axis read |
|---|---|---|---|---|
| **orchestrator** (main loop) | art direction, bench synthesis, hero, craft judgment, owns checkpoints — never in fan-out | highest | the senior (main loop) | creative + anchoring |
| **builder** | implements ONE section from the contract | high | Opus | taste even with a contract |
| **critic** / **evaluator** | adversarial scoring vs the rubric + slop detection | high | Opus | adversarial |
| **maker** | brand / illustration / motion / product-photography generation | high↔mid | Opus when anchoring (style.json, brand kit, hero motion); Sonnet for mechanical expansion of an approved spec | creative |
| **analyst** | reads ONE reference, writes the 5-dimensional analysis | mid | Sonnet | spec'd reading |
| **verifier** | checks a phase output meets its contract (the per-phase gate) | mid | Sonnet | spec'd checking |
| **mechanic** | captures, extraction, indexing, deterministic checks | low | Haiku | all-low |

The **Concrete model** column is the single source for what runs each capability today (model-agnostic by construction: swap a value here and the whole role re-binds). The model names belong ONLY in this column and in each agent's frontmatter `model:` field, kept in sync by `engine/verify/` — never restated in agent bodies or skills.

**Routing rule:** all-low → lowest tier · mostly-low → mid · any-high → high · creative-AND-anchoring (style interpretation, brand identity, hero art direction) → the orchestrator in the main loop, or the highest tier with the orchestrator reviewing before anything consumes the output.

**Single source, no drift:** this table is canonical. The runtime needs a concrete `model:` in each agent's frontmatter; `engine/verify/` includes a check that flags any frontmatter that drifts from this table. To change models globally: edit this table, run the sync-check, update frontmatters. State the chosen capability AND why in every dispatch log line. Budget pressure may downgrade one tier — never two — flagged at the next checkpoint.

## The dispatch protocol (every agent, every time)

A dispatch is invalid unless it contains ALL of:
1. **Contract pointer** — "Read `.claude/agents/<role>.md` FIRST and follow it exactly."
2. **Scope** — exactly ONE unit of work (one site, one section, one image set). Two units = two dispatches.
3. **Inputs by path** — every file it needs, explicitly listed. Agents never guess paths.
4. **Output by path** — exactly which file(s) it writes, plus the Write-failure fallback (return full content in a fenced block).
5. **Laws in force** — which contracts bind it: `direction.md`, `style.json`, the active `criterion/profiles/<owner>/slop-tells.md`, `motion.md` as applicable.
6. **Report shape** — what its final message must contain so the orchestrator can verify without re-reading everything.

After every dispatch returns, the orchestrator VERIFIES before consuming: output file exists, format matches the contract, no law violated. Unverified agent output never flows downstream. Dispatches require INCREMENTAL writes to disk per step (a process restart kills in-flight agents; files on disk survive, inline content does not).

## Parallelism & frugality (hard)

- Parallel only when outputs are disjoint files (analysts on separate references: yes; builders on one file: never).
- ≤5 concurrent dispatches by default; larger fan-outs need owner approval with a cost estimate. **Exception: bench `analyst` dispatches may run up to 8 concurrent in ONE wave** — they are disjoint reads (one reference each, separate files), the canonical safe fan-out, and the ≤5 cap was just forcing a wasteful second wave that nearly doubled bench wall-clock. This carve-out is analysts-only; every other role stays ≤5.
- ≤6-8 fresh ingested references per project.
- Every project's referencing is FRESH — there is no stored reference corpus to query first (it biased the look; removed, `docs/genesis/flow-fix-no-library-bias.md`). `primitives/` holds only neutral HOW + the hunt map (`sources.md`).
- Image generation: ALWAYS the async queue (submit → fetch by base namespace), never sync.
- Subagents are good when cheap and surgically instructed; what's forbidden is unscoped fan-out and delegating senior creative judgment.

## Disposable scaffolds

Each scaffold component encodes an assumption about what the model can't do alone; those assumptions go stale as models improve (the predecessor dropped context-resets at one model generation, sprint-decomposition at the next). Re-audit the harness on every model upgrade and remove dead-weight components; track open re-audit items in the active project's workspace, never in doctrine.
