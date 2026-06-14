# Technical Specification: Rebuilding the Agentic Website-Design Harness

**Audience: Claude Code (AI coding agent). This is an implementation brief, not a human essay. Act on it directly.**

## Executive Summary — Highest-Leverage Changes

The current harness (folders of Markdown rules, skills, sub-agent contracts, a reference library, TS helpers) is directionally correct and aligns with how Anthropic itself builds frontend-design harnesses. "Just folders and files" is NOT too basic — Anthropic's own guidance in *Building Effective Agents* is to "find the simplest solution possible, and only increase complexity when needed," and their long-running harnesses communicate between agents via files. The problem is not the medium (files); it's that the orchestration logic, gates, and evaluation are encoded as prose rather than as deterministic code, and the taste/quality layer is under-specified.

The seven highest-leverage changes, in priority order:

1. **Adopt the generator–evaluator (GAN-inspired) loop as the core engine.** This is the single most important change. Anthropic's frontend-design harness (Prithvi Rajasekaran, "Harness design for long-running application development," Mar 24 2026) separates a generator agent from a skeptical evaluator agent and runs "5 to 15 iterations per generation," reporting this broke through ceilings that prompt engineering alone could not. Your "WOW gate" should become a scored evaluator loop, not a single checkpoint.
2. **Move orchestration and gates from prose into deterministic code** (a thin TypeScript state machine / pipeline runner on the Claude Agent SDK). Phase ordering, artifact-existence gates, and "fail loudly" behavior must be enforced by code the agent cannot rationalize past — not by rules the agent is asked to follow.
3. **Make taste operational via weighted rubric criteria + few-shot calibration**, exactly as Anthropic did: four criteria (design quality, originality, craft, functionality), with design + originality weighted highest, and the evaluator calibrated with few-shot scored examples of the owner's taste.
4. **Keep the library as plain Markdown + a manifest index; do NOT build a vector DB.** For 30–100 references, a vector database is unjustified overhead. Use just-in-time retrieval over a structured index file.
5. **Give the evaluator real eyes via Playwright** against the rendered, *running* page — not static screenshots and not code-only review. This is the operational form of your "critics must see pixels" law.
6. **Adopt Anthropic's verbatim anti-slop prompt fragment** (reproduced below) into your governing context, and treat anti-convergence as an explicit, enforced constraint (including blocking the model's own "indie defaults" like Space Grotesk).
7. **Re-examine every harness component against model capability.** Every scaffold encodes an assumption about what the model can't do alone; those assumptions go stale as models improve. Build the harness so components can be removed when a new model makes them dead weight.

---

## Section 1 — Agent Orchestration Architecture

**Anthropic's core distinction (authoritative).** In *Building Effective Agents* (Dec 2024), Anthropic distinguishes *workflows* (LLMs and tools orchestrated through predefined code paths) from *agents* (LLMs that dynamically direct their own processes and tool usage). The guidance: start simple; "when more complexity is warranted, workflows offer predictability and consistency for well-defined tasks, whereas agents are the better option when flexibility and model-driven decision-making are needed at scale."

**When a rigid pipeline beats an autonomous agent.** Barry Zhang's framing (Anthropic, "How We Build Effective Agents"): if you can map the decision tree, build it as a workflow — you get more accuracy, more control, and lower cost than an agent. The structural choice is simple: "with a workflow, you own the plumbing; with an agent, the model owns the plumbing." Use an agent only when the task is ambiguous enough that you cannot pre-map the steps. Your website-design process IS largely pre-mappable (brief → references → brand → direction → build → critique → ship). Therefore the top-level harness should be a **workflow** (deterministic phase sequencing), with **bounded agentic autonomy inside individual phases** (e.g., the generator deciding aesthetic direction; the evaluator deciding when to pivot).

**The canonical patterns you should implement (from *Building Effective Agents*):**
- **Prompt chaining** — decompose into fixed sequential steps. Your 9-phase pipeline is this.
- **Routing** — classify input and direct to specialized handling (e.g., route "marketing site" vs "web app" vs "dashboard" to different brand/direction sub-flows).
- **Parallelization** — run independent work concurrently (your reference analyses, section builds). Keep your ≤5 parallel cap.
- **Orchestrator-workers** — a lead agent dynamically decomposes and delegates to workers. Anthropic's Research system uses this and reports (in "How we built our multi-agent research system") that "a multi-agent system with Claude Opus 4 as the lead agent and Claude Sonnet 4 subagents outperformed single-agent Claude Opus 4 by 90.2% on our internal research eval," while noting these systems "use about 15× more tokens than chat interactions." Use this pattern for the *reference-gathering* phase only (breadth-first, parallelizable), not for the build.
- **Evaluator-optimizer** — one agent generates, another evaluates and gives feedback in a loop. Anthropic states this is suited when "there are clear evaluation criteria, and when iterative refinement provides measurable value." **This is your core build/critique engine.**

**Concrete recommendation.** Top level = a coded state machine (workflow). Reference phase = orchestrator-workers with parallel sub-agents. Build phase = evaluator-optimizer loop. This is a hybrid; Anthropic explicitly endorses composing patterns.

**Frameworks.** LangGraph is the leading graph/state-machine orchestration framework (nodes = agents/functions/decision points, edges = control flow, a central StateGraph for shared state, conditional edges, parallel execution, compile-time validation). It is powerful but adds a Python dependency and distributed-systems debugging burden. **For a single-user, Claude-Code-based harness, do NOT adopt LangGraph.** Use the Claude Agent SDK (which already powers Claude Code; handles the agent loop, tool use, sub-agents, compaction) plus a thin hand-written TypeScript state machine. This keeps you on one stack and avoids the operational tax. Reserve LangGraph as a future option only if the flow grows genuinely graph-shaped with many conditional branches.

---

## Section 2 — Reliability, Gates, and Verification

**The failure you already hit (shipping slop by skipping the pipeline) is the central reliability problem in agentic systems, and the fix is architectural, not a better prompt.** Practitioner consensus: when an agent does the wrong thing on a long task, it is usually *context failure*, not model capability — so upgrading the model is the wrong fix.

**Deterministic gating (do this in code).** Your "a phase can't start until the prior artifact exists on disk" rule is correct and should be enforced by the pipeline runner, not by asking the agent. Each phase declares required input artifacts (file paths) and required output artifacts; the runner refuses to advance and raises a hard error if outputs are missing or fail a schema check. This is the "fail loudly rather than silently produce garbage" property.

**Artifact-based handoffs.** Anthropic's long-running harnesses pass structured artifacts between agents/sessions and (on models that need it) do full *context resets* with a handoff file, rather than compaction, to avoid "context anxiety" (models wrapping up prematurely as they sense the context limit). Critically, these are disposable scaffolds: Rajasekaran's harness needed context resets for Sonnet 4.5, but "Opus 4.5 largely removed that behavior on its own, so I was able to drop context resets from this harness entirely"; with Opus 4.6 he further "removed the sprint construct entirely" because the newer model could sustain coherent work across a two-hour build without that decomposition. **Lesson: make reset/compaction/decomposition configurable components, not permanent fixtures.**

**The separated evaluator is the key reliability lever.** Anthropic's finding, verbatim: "When asked to evaluate work they've produced, agents tend to respond by confidently praising the work—even when, to a human observer, the quality is obviously mediocre." Self-evaluation is unreliable, especially for subjective design. And: "tuning a standalone evaluator to be skeptical turns out to be far more tractable than making a generator critical of its own work." **Never let the builder grade itself. Always use a separate evaluator sub-agent, and tune it to be skeptical.**

**Structured outputs / schemas.** Constrain every inter-agent message and every evaluator verdict to a JSON schema (scores per criterion, pass/fail per hard threshold, specific findings with file:line where applicable, and a required overall decision). Important caveat to encode: schema validity ≠ semantic correctness — constrained decoding guarantees shape, not that the right judgment was made. So pair schema validation with: (a) a retry-with-repair path on parse failure, and (b) ground-truth checks where they exist (does the page build? does it render? do Playwright assertions pass?). Anthropic's own contracts for sub-agents specify four things — objective, output format, tool/source guidance, and clear task boundaries; miss any one and the sub-agent drifts. Encode all four in every sub-agent contract.

**Sprint contracts (adopt this).** In Anthropic's harness, before each chunk of work the generator and evaluator negotiate a "contract" defining what "done" means and the testable criteria, before any code is written. Add this between your brief/direction phase and the build: a machine-checkable acceptance contract per page/section.

**Context engineering.** Treat the context window as a finite, curated resource ("the smallest possible set of high-signal tokens"). Concrete rules to implement: (1) query the library index, load only the 2–4 relevant references just-in-time, never the whole library; (2) use sub-agents with isolated context windows that return condensed 1–2k-token summaries (Anthropic's research sub-agents do exactly this); (3) clear tool results once consumed; (4) keep CLAUDE.md tight — an over-long CLAUDE.md causes the agent to ignore half of it.

---

## Section 3 — Memory and Compounding Knowledge

**Verdict for your scale: plain Markdown + a structured index file. Do not build a vector database.** A 30–100 reference personal library is two to three orders of magnitude below the scale where a dedicated vector DB earns its operational cost. Agent-memory workloads are write-heavy and update-heavy (unlike read-heavy RAG), and most fit comfortably alongside app data; for your size, even pgvector is overkill.

**The spectrum and where you should sit:**
- **Plain files (your current state)** — good, keep it.
- **Structured knowledge files + an index/manifest (recommended target)** — add a single machine-readable `library/index.json` (or YAML) with one record per reference: slug, URL, tags (industry, mood, layout archetype, color strategy, typography class), extracted tokens, screenshot paths, and a 1–2 sentence "why it's celebrated." Retrieval = the agent greps/filters this index by the brief's attributes, then loads only the matching reference Markdown files. This is "just-in-time" retrieval and directly solves "retrieve the RIGHT reference at the right time."
- **Vector DB / semantic RAG** — only justified if the library grows into the thousands or you need fuzzy semantic search across long prose. Flag explicitly: not worth it now.
- **Agentic memory (newer)** — Anthropic's Memory Tool (beta, `context-management-2025-06-27` header; file-based `/memory` directory, client-side storage, CRUD via tool calls) is the right primitive for cross-project compounding. Per Anthropic's "Managing context on the Claude Developer Platform," "combining the memory tool with context editing improved performance by 39% over baseline … In a 100-turn web search evaluation, context editing enabled agents to complete workflows that would otherwise fail … while reducing token consumption by 84%" (self-reported internal numbers — validate against your own use, don't treat as independent benchmark). Because it's literally a file system, it maps onto your existing folder approach with near-zero migration.

**Keeping the decisions log / anti-convergence ledger useful as it grows.** Don't let it become an append-only blob the agent ignores. Structure it as: (a) a compact, always-loaded `slop-tells.md` blocklist (short, high-signal — this belongs in always-on context); (b) a larger `decisions-log.md` that is *indexed and queried just-in-time*, not loaded wholesale; (c) periodic compaction where the evaluator distills recurring decisions into new blocklist entries or new rubric calibration examples. The ledger should *feed back into* the rubric and blocklist, not just accumulate.

**Claude Skills as the unit of compounding procedure.** Skills (`SKILL.md` + supporting files, progressive disclosure, auto-invoked by description match) are the right home for your "skills/written procedures." Always-true conventions → CLAUDE.md; sometimes-needed workflows → Skills. Keep both concise: "more lines ≠ better instructions."

---

## Section 4 — Capturing Subjective Criterion / Taste (the hardest part)

**This is where most of your remaining quality gain lives, and Anthropic has effectively published the playbook.**

**Make "good design" gradable, not absolute.** Anthropic's insight: "'Is this design beautiful?' is hard to answer consistently, but 'does this follow our principles for good design?' gives Claude something concrete to grade against." You cannot fully reduce aesthetics to a score, but you can encode principles as criteria.

**Adopt the four-criterion rubric (verbatim from Anthropic's harness), with explicit weighting:**
- **Design quality** — does it feel like a coherent whole rather than a collection of parts? Colors, typography, layout, imagery combine into a distinct mood and identity.
- **Originality** — evidence of custom decisions vs. template layouts, library defaults, AI patterns. "Unmodified stock components—or telltale signs of AI generation like purple gradients over white cards—fail here."
- **Craft** — technical execution: type hierarchy, spacing consistency, color harmony, contrast ratios. A competence check; most reasonable implementations pass.
- **Functionality** — usability independent of aesthetics.

**Weight design quality and originality highest.** Anthropic did exactly this because Claude already scores well on craft/functionality by default but defaults to bland on design/originality; weighting the former two pushes the model toward aesthetic risk-taking. Give each criterion a **hard threshold**; if any one criterion falls below threshold, the whole iteration FAILS and the generator gets specific feedback. This is your "WOW gate," operationalized: "correct but unremarkable" fails because originality/design fall below threshold.

**Calibration to the owner's taste (your highest law).** Anthropic calibrated the evaluator "using few-shot examples with detailed score breakdowns … This ensured the evaluator's judgment aligned with my preferences, and reduced score drift across iterations." Implement this concretely:
1. Run a **calibration interview**: have the owner score 8–15 real websites (mix of his favorites and slop) on the four criteria with written rationale.
2. Store these as few-shot exemplars in the evaluator's prompt — verbatim scores + reasoning.
3. This makes "owner's taste outranks everything" testable: the evaluator is literally anchored to his scored examples.
4. Periodically add new exemplars when the owner overrides an evaluator verdict (preference learning, the cheap way).

**LLM-as-judge reliability — known failure modes to mitigate (peer-reviewed/arXiv):**
- **Self-praise / leniency bias** toward LLM-generated output — mitigate via the *separate, skeptical* evaluator.
- **Explicit rubrics are load-bearing**: ablation studies (e.g., "An Empirical Study of LLM-as-a-Judge") show removing the rubric drops human-alignment substantially; reference answers + score descriptions are both needed.
- **Pairwise > absolute scoring for subjective qualities**: pairwise comparisons are more stable and align better with humans than direct 1–5 scoring. **Recommendation:** in addition to absolute rubric scores, have the evaluator do a pairwise comparison of the current iteration vs. the previous best iteration ("is this better?") to decide refine-vs-keep. Anthropic noted they "regularly saw cases where I preferred a middle iteration over the last" — so keep every iteration and let pairwise pick the winner.
- **Situational preference / inconsistency**: research ("Are We on the Right Way to Assessing LLM-as-a-Judge?") finds even top models (Gemini-2.5-Pro, GPT-5) flip on nearly a quarter of hard cases; self-generated rubrics and deeper reasoning reduce this. Have the evaluator output reasoning before its scores (chain-of-thought).
- **"Museum quality" wording effect**: Anthropic observed that "including phrases like 'the best designs are museum quality' pushed designs toward a particular visual convergence, suggesting that the prompting associated with the criteria directly shaped the character of the output." Lesson: rubric wording is itself a steering vector — tune it deliberately and watch for unwanted convergence it induces.

**Constitution / principles.** A small written "design constitution" (the owner's non-negotiable principles) loaded as always-on context complements the rubric: principles set direction; the rubric scores adherence.

---

## Section 5 — Multimodal / Visual Critique for Design

**The evaluator must see the rendered, running page — via Playwright — not just code and not just a static screenshot.** In Anthropic's harness the evaluator was given the Playwright MCP and "would navigate the page on its own, screenshotting and carefully studying the implementation before producing its assessment … Because the evaluator was actively navigating the page rather than scoring a static screenshot, each cycle took real wall-clock time." This is the operational form of your "critics must see rendered pixels" law — and you should go further than static screenshots to live interaction.

**Multimodal is necessary, not optional.** Research on frontend critique ("Vision-Guided Iterative Refinement for Frontend Code Generation," arXiv) finds the majority of useful critiques concern visual aesthetics and functionality, and concludes an effective critique system "must possess multimodal capabilities" — analyzing both code (structural/semantic completeness) and screenshots (visual hierarchy, polish). Critique code AND pixels.

**What VLMs are good and bad at (encode these limits):**
- VLMs can do coarse aesthetic judgment and detect obvious generic patterns, but the "Can Vision-Language Models Assess Graphic Design Aesthetics?" benchmark (AesEval-Bench; Peking University / Microsoft Research Asia, arXiv) reports "clear performance gaps against the nuanced demands of aesthetic assessment." Treat VLM aesthetic scores as directional, not authoritative.
- Known failure-mode analog in your domain: Anthropic noted "Claude can't actually hear" undercut its DAW critique; the visual analog is that VLMs miss fine spacing/contrast nuance and interaction feel. Backstop VLM judgment with deterministic checks (contrast-ratio computation, spacing-token linting) where possible.
- Detecting generic/templated design: the rubric's "originality" criterion + the slop blocklist (purple-on-white gradients, Inter/Roboto, three-card rows) gives the VLM concrete, named visual anti-patterns to look for — far more reliable than asking "is this generic?"

**Structure of the visual eval loop:** generator builds → runner serves the page locally → evaluator drives Playwright (navigate, interact, screenshot at mobile/tablet/desktop viewports) → evaluator scores rubric + writes specific critique with screenshots → feedback returns to generator → repeat 5–15× or until all thresholds pass.

---

## Section 6 — Evals and Quality Measurement for Creative Output

**You need three layers of evaluation, and only one of them is the in-loop evaluator.**

1. **In-loop evaluator (per project)** — the rubric-scored generator–evaluator loop above. Drives a single project to quality.
2. **Regression / quality gates (across projects)** — automated, deterministic checks that run on every output regardless of the LLM judge: build succeeds, page renders, Lighthouse/accessibility passes, contrast ratios meet WCAG, no banned fonts in the CSS, no banned color patterns, responsive at 3 breakpoints. These are cheap, objective, and catch "slop tells" programmatically. Model your slop-detector on the pattern of code-level AI-slop detectors (deterministic rule sets with exit codes the build can read) — e.g., grep the compiled CSS for `Inter`, `Roboto`, purple-gradient signatures, three-equal-column hero patterns.
3. **Human-in-the-loop calibration eval (periodic)** — the owner spot-scores outputs; divergence between owner and evaluator scores is the signal to re-calibrate the evaluator (update few-shot exemplars). This is your defense against evaluator drift.

**Detecting "slop"/convergence programmatically.** Research on measuring AI slop in text (Shaib et al., "Measuring AI 'Slop' in Text," arXiv) finds slop correlates with repeated favored syntactic templates and low lexical/semantic diversity. The design analog: measure **diversity across your own outputs**. Track, across projects, the distribution of fonts, color strategies, and layout archetypes chosen. If the harness keeps picking the same "distinctive" font (the Space Grotesk problem), that is convergence — flag it and force a different choice. This is a measurable anti-convergence metric you can compute from the library/decisions index.

**Eval design for subjective domains — honest limits.** Scores will not be cleanly monotonic (Anthropic saw non-linear improvement and sometimes preferred middle iterations). So: keep all iterations, use pairwise selection for the winner, and treat the absolute scores as a trend signal, not ground truth. Flag explicitly: there is no objective ground-truth metric for "good design" — the eval is a calibrated proxy for the owner's taste, and that is the best the field currently offers.

---

## Section 7 — Avoiding "AI Slop"

**Root cause (well-established).** Models sample from the statistical center of training data — "distributional convergence." Given an underspecified prompt, the model emits the most probable layout: hero, three feature cards, testimonials, pricing, CTA, in Inter, with a purple-to-blue gradient. This is the model doing exactly what it was trained to do. Slop is a *context/specification problem*, not a capability problem.

**The counter-techniques, in order of leverage:**

1. **Name the anti-pattern explicitly.** Telling the model to "avoid AI slop" pushes output away from the training-data center; the phrase is culturally loaded enough that the model knows what it means. Adopt Anthropic's verbatim `<frontend_aesthetics>` fragment (from the Oct 21 2025 "Prompting for frontend aesthetics" cookbook by Prithvi Rajasekaran, on platform.claude.com/cookbook) into your governing context:

```
<frontend_aesthetics>
You tend to converge toward generic, "on distribution" outputs. In frontend design, this creates what users call the "AI slop" aesthetic. Avoid this: make creative, distinctive frontends that surprise and delight. Focus on:

Typography: Choose fonts that are beautiful, unique, and interesting. Avoid generic fonts like Arial and Inter; opt instead for distinctive choices that elevate the frontend's aesthetics.

Color & Theme: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes. Draw from IDE themes and cultural aesthetics for inspiration.

Motion: Use animations for effects and micro-interactions. Prioritize CSS-only solutions for HTML. Use Motion library for React when available. Focus on high-impact moments: one well-orchestrated page load with staggered reveals (animation-delay) creates more delight than scattered micro-interactions.

Backgrounds: Create atmosphere and depth rather than defaulting to solid colors. Layer CSS gradients, use geometric patterns, or add contextual effects that match the overall aesthetic.

Avoid generic AI-generated aesthetics:
- Overused font families (Inter, Roboto, Arial, system fonts)
- Clichéd color schemes (particularly purple gradients on white backgrounds)
- Predictable layouts and component patterns
- Cookie-cutter design that lacks context-specific character

Interpret creatively and make unexpected choices that feel genuinely designed for the context. Vary between light and dark themes, different fonts, different aesthetics. You still tend to converge on common choices (Space Grotesk, for example) across generations. Avoid this: it is critical that you think outside the box!
</frontend_aesthetics>
```

2. **Anthropic's three counter-strategies (verbatim from the cookbook):** (1) **Guide specific design dimensions** — direct Claude's attention to typography, color, motion, and backgrounds individually rather than asking for "a nice design"; (2) **Reference design inspirations** — suggest sources like IDE themes or cultural aesthetics without being overly prescriptive; (3) **Call out common defaults** — explicitly tell the model to avoid its tendency toward generic choices. Your "massive referencing of real celebrated sites" law is the strongest possible form of strategy (2).

3. **Force a bold direction before coding.** Anthropic's `frontend-design` `SKILL.md` makes the model commit to an extreme tone first (brutally minimal, maximalist chaos, retro-futuristic, organic, luxury, playful, editorial, brutalist, art deco, etc.) and states: "NEVER converge on common choices (Space Grotesk, for example) across generations." Specificity is a steering vector: "Don't use Inter on a white background with a purple gradient" works; "don't be generic" does not.

4. **Constraint injection via the library.** Inject 2–4 named real references' extracted tokens as hard constraints for the build. This is your compounding advantage over a stock skill.

5. **Block the model's own "indie defaults."** Because the model converges even on its escape-hatch fonts (Space Grotesk), your blocklist must be living — when you notice a new default emerging across projects, add it. Recommended distinctive font families from the cookbook (use as a rotating menu, not a fixed default): JetBrains Mono / Fira Code (code aesthetic); Playfair Display / Crimson Pro / Fraunces (editorial); Clash Display / Satoshi / Cabinet Grotesk (startup); IBM Plex / Source Sans 3 (technical); Bricolage Grotesque / Newsreader (distinctive). Pairing principle from the cookbook: "High contrast = interesting" (display + monospace, serif + geometric sans), and use weight/size extremes (100/200 vs 800/900; size jumps of 3×+).

---

## Section 8 — Concrete Tooling and Patterns (Claude Code / Anthropic stack)

**Build on the Claude Agent SDK.** It is the same infrastructure that powers Claude Code and handles the agent loop, tool use, sub-agent coordination, compaction, and permissions. Anthropic's frontend harness was built on it precisely because it "kept the orchestration straightforward." Caveat to encode: the SDK gives you single-agent loop primitives but does NOT give you durable execution, state persistence across sessions, or multi-agent coordination beyond spawning sub-agents — you build the orchestration/state layer yourself (which is the thin TS state machine recommended in §1).

**File/feature mapping (target structure):**
- **CLAUDE.md** — always-true conventions, the design constitution, the `<frontend_aesthetics>` fragment, the compact slop-tells blocklist. Keep tight.
- **Skills (`.claude/skills/*/SKILL.md`)** — your written procedures (reference analysis, brand, section build, motion, illustration, capture). Each with `description` written as a routing trigger, optional `allowed-tools` restriction, and `context: fork` for research skills that should run in an isolated sub-agent. Preload relevant skills into the right sub-agent.
- **Sub-agents (`.claude/agents/*`)** — your seven scoped workers. Pin model tiers per agent (Haiku for capture/mechanical, Sonnet for reference analysis/section build, Opus for brand/direction/slop-critique). Each agent file specifies the four-part contract (objective, output schema, tools/sources, boundaries).
- **Slash commands** — explicit entry points for each phase and for the full pipeline run.
- **Hooks** — use PreToolUse/PostToolUse/Stop hooks to enforce gates mechanically (e.g., a Stop hook that refuses to mark a phase done unless the output artifact exists and validates).
- **MCP servers** — Playwright MCP (browser automation via accessibility tree, token-efficient, ~200–400 tokens/snapshot vs thousands for raw DOM/screenshots; ~34 tools incl. navigate, click, screenshot, snapshot, multi-viewport). Note the CLI-vs-MCP tradeoff: for high-throughput coding agents, the Playwright CLI exposed as a Skill is more token-efficient than the MCP (avoids loading large tool schemas), while the MCP is better for persistent, exploratory critique loops — your evaluator wants the MCP's persistent browser context.

**Design-token extraction.** Use Playwright to pull computed styles (fonts, colors, spacing, radii) from reference sites into your library records, plus a token-extraction pass. This automates the "extracted design tokens" part of your library and keeps it consistent.

**Open-source harnesses worth learning from (not adopting wholesale):** Anthropic's own `frontend-design` plugin/`SKILL.md` (github.com/anthropics/claude-code) and the `claude-cookbooks` frontend-aesthetics notebook (canonical — copy the prompt patterns); the community "Ralph Wiggum" continuous-iteration loop (hooks/scripts keeping an agent iterating) that Anthropic references; third-party design skills (UI/UX Pro Max, Impeccable) demonstrate the "inject curated design context + deterministic slop detector with exit codes" pattern — mine them for the detector ruleset, not as dependencies.

**Frugality (your existing rules are correct and evidence-backed).** Keep ≤5 parallel agents; query the library before fresh web research; use Haiku/Sonnet for scoped work and reserve Opus for judgment-heavy phases. Multi-agent costs ~15× the tokens of single-agent. In Rajasekaran's harness experiment, a solo agent run on Opus 4.5 took ~20 minutes and ~$9 but shipped a non-functional core feature, while the full three-agent harness cost ~$200 (≈22×) and ran up to four hours but produced working, polished output — so reserve the full loop for high-value work and allow a "solo" fast path for throwaway pages. Anthropic's own rule: the evaluator is "worth the cost when the task sits beyond what the current model does reliably solo" — make the evaluator loop optional/scalable, not mandatory on trivial tasks.

---

## Section 9 — Structure / Format Recommendation (the user's explicit question)

**Direct answer: stay file-based, but promote the orchestration and gates from prose into code. Do NOT move to a full external orchestration framework (LangGraph) and do NOT build a vector DB.**

The right architecture is a **hybrid: declarative phase config + a thin code-defined state machine + file-based artifacts + the Claude Agent SDK.** Specifically:

- **Files remain the substrate** for rules, skills, library, artifacts, and memory. This is endorsed by Anthropic's own practice (folder/file structure as a form of context engineering; long-running harnesses communicate via files). "Just folders and files" was never the problem.
- **A declarative pipeline definition** (one `pipeline.yaml` / `pipeline.ts`): each phase = {name, required_input_artifacts, output_artifacts, agent, model_tier, gate_checks}. This makes the 9-phase flow explicit, inspectable, and editable in one place instead of scattered across prose rules.
- **A thin TypeScript runner** executes the pipeline: enforces artifact-existence gates in code, validates outputs against JSON schemas, runs the generator–evaluator loop with iteration caps, fails loudly. The agent cannot rationalize past a code gate the way it can talk itself past a written rule — which is exactly the failure you hit.
- **Bounded autonomy inside phases**, deterministic sequencing between them.

**Tradeoffs, explicit:**
- *Pure prose/files (current)*: simplest, but gates are advisory and the agent can skip them — proven failure mode for you.
- *Code state machine + files (recommended)*: small upfront engineering; gives hard gates, schema validation, and one source of truth, while staying on the Claude stack. Best fit.
- *LangGraph / full framework*: maximum flexibility for complex graphs, but new language/dependency, debugging burden, and operational tax not justified for single-user. Revisit only if the flow becomes heavily branched.
- *Vector DB for the library*: unjustified at 30–100 refs; adds a stateful service to operate. Revisit at thousands of references.

**Migration path (do in this order):**
1. Write `pipeline.ts` + the thin runner with hard artifact gates and JSON-schema validation. (Captures your existing 9 phases and hard gates as code.)
2. Convert the "WOW gate" into the weighted four-criterion evaluator loop (§4) with Playwright-driven critique (§5).
3. Run the owner calibration interview; embed few-shot exemplars in the evaluator.
4. Add `library/index.json` and just-in-time retrieval; restructure the decisions log into blocklist (always-on) + indexed ledger (just-in-time).
5. Wire Playwright MCP for the evaluator and for automated token extraction.
6. Add the deterministic slop-detector quality gate (banned fonts/colors/layouts) to the runner.
7. Stress-test: with each new Claude model, remove one scaffold component at a time and check whether quality holds — drop dead-weight components.

---

## Caveats and Unsettled Areas

- **Self-reported numbers.** Anthropic's 90.2% research improvement, 39%/84% memory gains, and the design-harness cost/iteration results are internal/self-reported, not independent benchmarks. Treat as directional; validate on your own outputs.
- **No ground truth for "good design."** Every method here is a calibrated proxy for the owner's taste. The evaluator can drift; the human-in-the-loop calibration eval is mandatory maintenance, not optional.
- **VLM aesthetic judgment is genuinely limited.** Benchmarks (AesEval-Bench) show clear gaps on nuanced aesthetic assessment. Backstop with deterministic checks and human spot-checks; do not over-trust VLM scores.
- **Eval scores are non-monotonic.** More iterations ≠ strictly better; keep all iterations and select via pairwise comparison.
- **Harness components go stale.** Anthropic explicitly warns scaffolding encodes assumptions about model limits that expire as models improve (context resets dropped going to Opus 4.5; sprint decomposition dropped going to Opus 4.6). Re-audit the harness on every model upgrade.
- **Rubric wording induces convergence.** "Museum quality"-type phrasing steers toward a *specific* look; your anti-convergence goal can be undercut by your own rubric language. Monitor output diversity as a metric.
- **The Claude Agent SDK is not a full platform.** No durable execution or cross-session persistence out of the box; you own that layer.
- **Structured output ≠ semantic correctness.** Schema validation guarantees shape only; an evaluator can emit a perfectly-valid JSON verdict that is the wrong judgment. Pair schemas with ground-truth checks and human calibration.