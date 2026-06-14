# Research Findings — Website Harness Design

**Date:** 2026-06-11 · **Method:** multi-agent deep research (5 search angles, 24 sources fetched, 120 claims extracted, 25 verified adversarially with 3 votes each) + local dissection of installed harnesses. The synthesis step of the workflow failed mid-run (monthly spend limit), so this document is the manually salvaged record. 16 claims survived 3-0 verification; 9 remain unverified leads (verification never ran — not refuted).

Every finding below is mapped to the spec decision it produced. See `system/SPEC.md`.

---

## 1. Existing agentic harnesses — verified findings

### Superpowers (github.com/obra/superpowers)

| Finding (3-0 verified) | → Spec decision |
|---|---|
| Composable-skills methodology with initial instructions that auto-trigger them; supports 8 coding agents | Harness = skills triggered by an orchestrator CLAUDE.md |
| 7-phase gated workflow (brainstorming → worktree → plan → subagent execution → TDD → review → finish); skills are "mandatory, not suggestions"; design sign-off precedes code | Phase pipeline with hard gates; direction.md approved before build |
| Plans written for "an enthusiastic junior engineer with poor taste, no judgement, no project context": 2-5 min tasks, exact file paths, complete code, verification steps | Build tasks written so Opus/Sonnet builders can't drift; exact files + cited references per section |
| Fresh subagent per task + two-stage review (spec compliance, then quality); severity-ranked issues, critical blocks; enables hours of autonomous work | Critique pass order (fidelity to direction.md first, then craft); critical issues block the build loop |

### GSD (github.com/gsd-build/get-shit-done)

| Finding (3-0 verified) | → Spec decision |
|---|---|
| 5-phase loop (Discuss, Plan, Execute, Verify, Ship); wave-based parallel execution; each executor starts with clean ~200k context | Phase artifacts let any session resume; parallel section builders |
| Core rationale: mitigate "context rot" by delegating research/planning to fresh-context subagents, keeping main session lean | Bench analysts get one site each, fresh context; Fable stays lean in main loop |
| Vanilla Claude Code fails via: context bloat, no cross-session memory, no verification. Counters: persistent artifacts (STATE.md, CONTEXT.md) + explicit verify gate generating fix plans | `brief.md`/`direction.md`/`critiques/` as persistent state; critique gate generates fix lists before "done" |

Local dissection: GSD ships formalized `gates.md`, `checkpoints.md`, `model-profiles.md`, `agent-contracts.md`, per-artifact templates (`~/.claude/get-shit-done/references/`, `/templates/`). → We document agents as contracts with model tiers in `.claude/agents/`.

### Anthropic frontend-design skill (claude-code plugins)

| Finding (3-0 verified) | → Spec decision |
|---|---|
| First-party blocklist of "generic AI aesthetics": purple gradients on white, Inter/Roboto/Arial/system fonts, predictable layouts, cookie-cutter design | Seeds of `library/slop-tells.md` |
| Pre-code design-thinking gate: answer Purpose/Tone/Constraints/Differentiation, commit to ONE extreme aesthetic direction from a named menu | Direction phase = mandatory art-direction contract before any build |
| Explicitly fights cross-generation mode collapse: "No design should be the same… NEVER converge on common choices (Space Grotesk, for example)" | `library/decisions-log.md` — fonts/palettes used once are banned next project without justification. Convergence must be *enforced* against, not assumed away |

### UI UX Pro Max (github.com/nextlevelbuilder/ui-ux-pro-max-skill) — the anti-pattern

| Finding (3-0 verified) | → Spec decision |
|---|---|
| Design knowledge = enumerated static CSVs: 67 styles, 161 palettes mapped **1:1** to 161 product types, 57 font pairings, 99 UX guidelines. Decisions are table lookups | **Never** ship canned palette/style tables. The library stores *analyzed real references with context*, not recipes |
| Its "reasoning" is 5 parallel BM25 text searches + JSON condition rules — **zero multimodal/screenshot evaluation anywhere in the pipeline** | Critics must see rendered pixels. A critique without screenshots is invalid |
| It already documents anti-slop rules (bans "AI purple/pink gradients", emojis-as-icons) but enforcement is a static pre-delivery text checklist with no visual verification | Tells list is necessary but insufficient — enforcement is visual, on captures |

Local dissection (v2.5.0): structure worth keeping — searchable, domain-partitioned data with priority table and query scripts. Weakness confirmed in code: floor-level rules (contrast, touch targets) ≠ taste; same product type → same recipe → slop.

## 2. Design extraction tools — verified

**dembrandt** (github.com/dembrandt/dembrandt), all 3-0 verified:
- Extracts a site's full design system into tokens with one CLI command: logo, colors, typography, spacing, borders, shadows, motion, breakpoints, detected components/frameworks.
- No API key, no login, runs locally: `npx dembrandt example.com` (Node 18+).
- `--design-md` flag emits an agent-readable `DESIGN.md` — plugs directly into our reference library.
→ Spec: `scripts/extract.ts` wraps dembrandt; output stored per reference site.

## 3. Unverified leads (verification killed by spend limit — re-check during implementation)

- **designlang** — reportedly ships a native MCP server + Claude Code integration for design-language extraction. High priority to verify: could complement or replace parts of dembrandt.
- **screenshot-to-code** (popular OSS) — converts screenshots/mockups to code in ~6 stacks; self-hosting needs an LLM API key. Possible use: reverse-engineering reference components.
- **Apify actor "Awwwards Website Scraper"** — paid actor requiring Apify token (already connected via Composio). Use only if free galleries fall short.
- **Lapa Ninja** — curated landing-page gallery, reportedly large and scrape-friendly. Candidate bench source.
- **Manavarya09/design-extract** — CLI that outputs structured, agent-consumable design artifacts. Overlaps dembrandt; verify maturity.

## 4. Gaps the research never reached (spend limit)

These angles returned search results but their claims were never extracted/verified. To be resolved during implementation, frugally (direct WebFetch, no agent fan-outs):

1. **Human design-criterion sources** — which galleries (Godly, Minimal Gallery, SiteInspire, Landing.love, Awwwards) and editorial sources (Typewolf, Fonts in Use) are directly fetchable vs. need scraping. Resolve in the bench-skill implementation phase.
2. **VLM-as-judge for UI** — state-of-the-art rubrics for multimodal design critique. Resolve when writing the critique skill rubric; start from frontend-design blocklist + Miguel's tells.
3. **Consistent illustration pipelines** — style-JSON extraction/prompting best practices for gpt-image-2 / Flux. Resolve when writing the illustration skill.

## 5. Cost post-mortem

The deep-research workflow spawned 106 agents (~2.3M tokens) and hit the monthly spend limit before synthesis. Standing rule (also in CLAUDE.md): synthesis happens in the main loop; subagents are few, scoped, and cheap (Haiku/Sonnet); any fan-out >5 agents requires Miguel's approval with a cost estimate.
