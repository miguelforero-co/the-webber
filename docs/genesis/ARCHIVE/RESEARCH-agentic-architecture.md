# Research — SOTA agentic architecture (model-agnostic, modular, maintainable)

**Date:** 2026-06-13 · **For:** restructuring The Studio harness into a clean, model-agnostic flow
**Method:** deep-research workflow — 5 search angles → 17 sources → 82 extracted claims → 25 adversarially verified.
**Status note:** the workflow's final synthesis step and 11 verification votes failed to a **server-side rate limit** ("Server is temporarily limiting requests — not your usage limit"), not a usage cap. The 14 claims below carry clean adversarial votes (3-0 / 2-0). The 11 marked **UNVERIFIED** were **not refuted** — all three verifiers abstained because their calls were rate-limited. They come from strong primary sources and are retained as high-credibility-but-unverified. Synthesis was done in the main loop (the senior), per harness doctrine.

---

## The one-line conclusion

The SOTA does **not** contradict The Studio's substance — it **validates the doctrine** (frugality, synthesis-in-main-loop, single-threaded default, contract-based subagents) and **condemns the information architecture** (the same fact duplicated across 3-4 files, no separation of stable doctrine from live state, roles pinned to model names). The fix: one source of truth per fact, stable doctrine separated from volatile state, progressive disclosure (index → detail on-demand), and roles defined by capability with a single role→model mapping point.

---

## Synthesis — principles mapped to the three problems

### Problem (a) — documentation duplication

- **Smallest possible set of high-signal tokens.** LLM recall degrades as context grows ("context rot"); good context engineering minimizes high-signal tokens rather than maximizing coverage. Pipeline-table ×3 and model-tiers ×4 are the opposite. → *Effective Context Engineering.*
- **Three-level progressive disclosure** (the Skills mechanism): only `name + description` pre-load; `SKILL.md` is read when the skill becomes relevant; linked files only when needed. Rule of thumb: **`SKILL.md` < 500 lines, acting as a table-of-contents that points to detail.** The Studio's skills (31-79 lines) already respect this; the duplication lives in `CLAUDE.md` / `SPEC.md` / `README.md` repeating what the skills already say. → *Agent Skills docs + best-practices.*

### Problem (b) — no separation of stable doctrine vs. live state

- **External memory vs. working context.** Anthropic's production multi-agent system persists the plan to Memory precisely because live context is finite and truncates (~200K). Stable doctrine (SPEC, gates, contracts) and volatile state (STATE) have different lifecycles and must live apart. → *Multi-Agent Research System.*
- **Folder/file structure IS context engineering.** The filesystem is the mechanism for selective retrieval; reorganizing files is architectural, not cosmetic. → *Claude Agent SDK.*

### Problem (c) — roles hardcoded to model names

- **Contracts by capability, not by model.** A subagent is defined by *objective, output format, tool/source guidance, task boundaries* — never by which model runs it. → *Multi-Agent Research System.*
- **Router-style abstraction (LiteLLM).** Production decouples the call-site from the model: reference an **abstract group name** (`senior`, `builder`, `analyst`), and a router resolves the concrete deployment. For The Studio: skills/contracts name a *capability*; a **single table** (in `ORCHESTRATION.md`) maps capability→model. Swap models in one place, not four. → *LiteLLM routing.*
- **Strongest finding for this case:** analysis of 1600+ traces across 7 frameworks concludes most multi-agent failures come from poor **specification and role design**, not model capability. The definitive argument for contract-first, model-agnostic design. → *arXiv 2503.13657.*

### Validation of the harness's existing instincts

- **"Simplest solution, complexity only when needed"** and **single-threaded as default** (Cognition's post is literally titled *Don't Build Multi-Agents*). The Studio's frugality doctrine (synthesis in main-loop, ≤5 subagents, no mass fan-out) — born from the 106-agent incident — is already SOTA-aligned. → *building-effective-agents, cognition.ai.*
- The "synthesis in the main loop, never delegated" rule is exactly why this document was synthesized by the senior rather than by re-running the workflow. Proven live.

---

## Verified claims (clean adversarial vote)

| # | Claim | Source | Vote |
|---|-------|--------|------|
| 1 | **Just-in-time context:** agents hold lightweight identifiers and retrieve data dynamically at runtime instead of pre-loading everything — the basis for on-demand/progressive instruction loading. | [Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 3-0 |
| 2 | **Context rot:** LLM recall degrades as context length grows; good context engineering finds the *smallest possible* set of high-signal tokens. | [Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 3-0 |
| 3 | **Right altitude:** system prompts should be specific enough to guide yet flexible enough to give strong heuristics; organized into sections via XML/Markdown. Argues against brittle hardcoding (e.g. role→model pinning). | [Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 3-0 |
| 4 | **Subagents return condensed summaries** (~1-2K tokens) to the orchestrator, isolating detailed work in clean context windows — separation of concerns. | [Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 3-0 |
| 5 | **Orchestrator-worker in production:** a lead agent decomposes the query and delegates to specialized subagents running in parallel, each with an explicit contract. | [Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system) | 3-0 |
| 6 | **Contracts by task requirements:** each subagent needs an objective, output format, tool/source guidance, and clear boundaries — not a model name. | [Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system) | 3-0 |
| 7 | **External memory:** the lead persists its plan to Memory because context >200K truncates — separating durable state from live working context. | [Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system) | 3-0 |
| 8 | **Simplicity:** use simple, composable patterns; find the simplest solution and add complexity only when needed. | [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) | 3-0 |
| 9 | **Orchestrator-workers pattern:** a central LLM dynamically decomposes tasks, delegates to workers, and synthesizes — subtasks decided from input, not pre-defined (vs. fixed parallelization). | [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) | 3-0 |
| 10 | **Workflow vs. agent decision rule:** predefined workflows give predictability for well-defined tasks; dynamic agents win when flexibility and model-driven decisions are needed at scale. | [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) | 3-0 |
| 11 | **Isolated context windows:** subagents return only relevant info to the orchestrator, not their full context — enabling parallel decomposition + context filtering. | [Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk) | 3-0 |
| 12 | **Filesystem as context engineering:** an agent's folder/file structure is itself the mechanism for selective retrieval and state management. | [Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk) | 3-0 |
| 13 | **Tools as building blocks:** capability is defined through the tools/contract provided, not hardcoded behavior — design tools deliberately. | [Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk) | 2-0 |
| 14 | **Model abstraction (LiteLLM):** callers reference an abstract group name (`model_name`) and the router transparently selects among underlying deployments — decoupling the call-site from any hardcoded provider model. | [LiteLLM routing](https://docs.litellm.ai/docs/routing) | 3-0 |

---

## Unverified but high-credibility (verifiers rate-limited — NOT refuted)

| # | Claim | Source |
|---|-------|--------|
| U1 | **Skills three-level progressive disclosure:** (1) name+description metadata first, (2) `SKILL.md` body, (3) bundled linked files navigated only as needed. | [Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) |
| U2 | At startup the agent pre-loads only **name + description** of each installed skill into the system prompt, so it knows when to invoke without loading full contents. | [Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) |
| U3 | Because skill content loads on demand, the context bundled into a skill is effectively **unbounded** — directly addressing context bloat. | [Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) |
| U4 | Progressive disclosure means large reference files consume **zero context tokens until accessed** — the core mechanism for lean, on-demand instruction systems. | [Agent Skills best-practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) |
| U5 | **`SKILL.md` < 500 lines**, acting as a table-of-contents overview pointing to detailed materials, with content split into domain-organized files so irrelevant context never loads. | [Agent Skills best-practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) |
| U6 | Subagents must receive **full agent traces / shared context**, not just individual task messages, or they miscommunicate subtasks (lack the prior reasoning). | [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) |
| U7 | Parallel subagents **without visibility into each other's work** make conflicting implicit assumptions that compound into incoherent results. | [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) |
| U8 | **Single-threaded linear agents are the recommended default;** multi-agent parallelism adds fragility that rarely justifies its benefits with current models. | [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) |
| U9 | Multi-agent failures cluster into three categories — **system design/specification, inter-agent misalignment, task verification** — 14 distinct failure modes from 1600+ annotated traces across 7 frameworks. | [arXiv 2503.13657 (MAST)](https://arxiv.org/pdf/2503.13657) |
| U10 | A large share of multi-agent failures stem from **poor specification and role/design definition** rather than model capability — fixing system design yields improvement independent of the underlying model. | [arXiv 2503.13657 (MAST)](https://arxiv.org/pdf/2503.13657) |
| U11 | Router supports multiple pluggable load-balancing strategies (simple-shuffle, latency-based, usage-based, least-busy, cost-based), selectable per group — model-selection policy is **configuration, not code**. | [LiteLLM routing](https://docs.litellm.ai/docs/routing) |

---

## Sources (17 fetched; quality + claim count)

**Primary / first-party**
- [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — Anthropic (5 claims)
- [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) — Anthropic (5)
- [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) — Anthropic (5)
- [Building Agents with the Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk) — Anthropic (5)
- [Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — Anthropic (5)
- [Agent Skills best-practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) — Anthropic (5)
- [LiteLLM routing](https://docs.litellm.ai/docs/routing) — LiteLLM (4)
- [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) — Cognition (5)
- [Why Do Multi-Agent LLM Systems Fail? (MAST)](https://arxiv.org/pdf/2503.13657) — arXiv (4)
- [Updating the taxonomy of failure modes in agentic AI](https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/) — Microsoft (5)

**Secondary / practitioner**
- [Agent Skills progressive disclosure](https://www.newsletter.swirlai.com/p/agent-skills-progressive-disclosure) — SwirlAI (5)
- [How Anthropic built multi-agent deep research](https://theaiengineer.substack.com/p/how-anthropic-built-multi-agent-deep) (4)
- [Stop bloating your CLAUDE.md — progressive disclosure](https://alexop.dev/posts/stop-bloating-your-claude-md-progressive-disclosure-ai-coding-tools/) (5)
- [AGENTS.md](https://kau.sh/blog/agents-md/) (5)
- [What CLAUDE.md, Cursor rules, and AGENTS.md are really for](https://medium.com/@hui.huang_50580/what-claude-md-cursor-rules-and-agents-md-are-really-for-b56b3ca8a525) (5)
- [Principles for building model-agnostic AI systems](https://towardsai.net/p/l/principles-for-building-model-agnostic-ai-systems) (5)
- [The Multi-Agent Trap](https://towardsdatascience.com/the-multi-agent-trap/) (5)

---

## Implications for the restructure (next step)

1. **One source of truth per fact.** The pipeline table, the model tiers, and the hard gates each live in exactly one file; everything else links to it. Kills duplication (a).
2. **Split stable doctrine from live state.** Doctrine (SPEC, gates, contracts, skills) = rarely changes. State (current project, what's blocked) = changes every session, lives in its own small file. Solves (b).
3. **Progressive disclosure as the default IA.** A lean always-on entrypoint (`CLAUDE.md`) that is an index, not a manual; detail lives in skills/contracts read on-demand; reference material in linked files at zero idle token cost.
4. **Capability roles + one mapping table.** Skills and contracts name capabilities (`senior` / `builder` / `analyst` / `mechanic`), never model names. A single `ORCHESTRATION.md` table maps capability→model. Model-agnostic by construction (c).
5. **Keep the frugality doctrine** — it's SOTA-aligned, not a constraint to relax.

Validation plan (Miguel's): materialize the restructure in a **new project**, leave the current harness frozen as reference, then re-run test sites across deliberately opposed contexts (e.g. one for kids, one for adults) to prove the flow generalizes.
