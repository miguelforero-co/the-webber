# The Webber — Phase 2 Plan: Role layer (model-agnostic) + thin skills

> Executed inline by the senior. Steps use `- [ ]` tracking. Builds on Phase 1 (skeleton + migration, audit green).

**Goal:** Author the `.claude/agents/` role contracts (capability-based, no model name in body) and the `.claude/skills/` phase procedures (thin, linking to `doctrine/` and `criterion/` instead of embedding copies), and bind concrete models to capabilities in ONE place.

**Architecture:** Roles defined by capability; one `doctrine/orchestration.md` table maps capability→concrete model. Skills are thin routers. Source material: the predecessor contracts/skills in `~/Documents/Websites/.claude/` (read-only) — restructured, not copied.

## Capability→concrete-model binding (shipping today)
| Capability | Concrete model | Predecessor agents that map here |
|---|---|---|
| orchestrator | (main loop, senior) | — (lives in CLAUDE.md) |
| builder | Opus | section-builder |
| critic | Opus | critic-slop |
| maker | Opus (anchoring) / Sonnet (mechanical expansion) | brand-designer, motion-designer, illustrator, product-photographer |
| analyst | Sonnet | bench-analyst |
| verifier | Sonnet | (new) |
| mechanic | Haiku | librarian |

## Tasks
- [ ] **T1 — Bind concrete models in `doctrine/orchestration.md`** capability table (add a concrete-model column + the maker nuance). Commit.
- [ ] **T2 — Author `.claude/agents/` contracts** (capability-based, no model in body, link to criterion profile):
  `analyst.md`, `builder.md`, `critic.md`, `verifier.md`, `mechanic.md`, and makers `brand.md`, `motion.md`, `illustrator.md`, `product-photographer.md`. Frontmatter `model:` set per the table. One commit per logical group.
- [ ] **T3 — Author thin `.claude/skills/`** for the 9 phases (brief, assessment, bench, brand, direction, build, critique, illustration, retro) — each links to `doctrine/pipeline.md` for the phase contract, `doctrine/gates.md` for its gate, and `criterion/profiles/<owner>/` for the laws, instead of embedding them. Commit per group.
- [ ] **T4 — Validate:** dispatch a verifier subagent to confirm (a) no agent body hardcodes a model name, (b) every frontmatter `model:` matches the table, (c) skills link rather than duplicate. Fix findings. Commit.

## Self-review (after)
Confirm: capability mapping complete (all predecessor agents represented + verifier added); no model names in agent bodies; skills thin; criterion embedded nowhere (only linked).
