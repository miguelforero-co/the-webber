# Criteria — full run record & retro (2026-06-12)

> Written at Miguel's request before he wipes agent memory and restarts with a new agent
> because he "no me gustó mucho el resultado." This is the honest, complete record so the
> next agent starts ahead and does NOT repeat the mistakes. Library/system docs persist; the
> per-user memory does not — so the durable learnings live here and in `library/`.

## What this project is
**Criteria** — flagship, investor-grade. A consultancy whose services are operated by **AI agents
built with human criterion** (research + interviews with real industry operators, not LLM defaults).
Name = thesis: **Criter‑IA** (IA con criterio). Primary conversion: **get hired / book a demo**.
Secondary: build/rent agents to firms. Audience: service firms (primary) + investors (bar-setting).
Bilingual ES/EN, static curated, **stack = Next.js**. Full brief in `brief.md` (approved).

## Where it ended (state)
- **Brand LOCKED** (`brand/BRAND.md`): logo `[•] criteria` (custom geometric-rounded wordmark from
  gpt-image-2 "B" + bracket isotype, canonical PNG `brand/assets/criteria-lockup-canonical.png` +
  white/transparent `site/public/criteria-lockup-white.png`; **vector trace still pending**). Agents
  named by brackets `criteria[LEGAL]`. Notation system from augen.
- **Direction LOCKED & approved** (`direction.md`, Checkpoint 2): C = light editorial precision +
  dark engine rooms. Palette linen `#F2F1EC` / ink `#161310` / engine-black `#0C0E16` + ONE accent
  **"Criteria Iridescent"** (soft pastel metallic sheen `linear-gradient(110deg,#B9A8EC,#8FB6F7,#5B86F0,#EC9BC6,#F4C49E)`,
  glossy-material-bound only, <3% viewport, never flat fill/type). Type: PP Neue Montreal (stand-in
  Hanken Grotesk) + Berkeley Mono data-only (stand-in Spline Sans Mono).
- **Home BUILT, 10 sections**, runs at `cd projects/criteria/site && npm run dev` (port 4200). Components in
  `site/app/components/`. Validated by critic-slop (no blocking tells; em dashes removed). Imagery generated:
  `site/public/hero-form.png` + `site/public/agents/{legal,fiscal,data,diseno,operaciones,riesgo}.png`
  (iridescent-chrome 3D objects, one shared language via gpt-image-2 canonical + nano-banana i2i).
- **Bench: 8 references analyzed** in `library/references/` (augen, authkit, monopo, arcade, medusa, taito,
  orchid, runlayer) + linear. All with tokens.
- **OPEN:** font licenses, real EN copy, subpages (`/agentes/[industria]`, `/como`, `/nosotros`, `/demo`),
  wordmark vector trace, deeper craft polish.

## The phase-by-phase timeline (what actually happened)
1. **brief** → approved. Good. Audience insight: the site must PROVE criterion, not claim it.
2. **assessment** → Next.js. Fine.
3. **MISTAKE #1 — built brand before bench.** Miguel asked for brand rounds; I produced wordmark +
   animated hero boards (rounds 1–2) from model defaults. He: *"está super slop, no hiciste research
   ni bench, todo lo que construiste es señal de slop."* Ratified tells added (slop-tells.md).
4. **bench (done right)** → captured + analyzed 8 refs. KEY FINDING: his stated "dark-lab" brief
   contradicted his actual reference taste (light, editorial, product-forward, restrained). The cobalt-navy
   I'd built = vibecode. Checkpoint 1 → Miguel picked **Direction C** (light + dark engine rooms).
5. **brand rounds (3–10), long & painful:**
   - Round 3 (grounded board): isotype-bracket liked, **amber rejected** (*"es típico de Claude"*),
     generic "grotesk" stand-in rejected (*"¿qué pasó con las referencias?"*).
   - Rounds 4–5 (gpt-image-2 wordmarks): too generic, "startup sans."
   - He taught the **Dribbble loop**: find popular branding → reverse to prompt → generate → iterate.
   - Round 6 (Dribbble-informed): chose **typography "B"**. Round 7: **i2i** added the bracket → locked.
   - Color: chose "no chromatic accent," then reversed to wanting "a little color like Slack/Gemini,"
     I showed a **gradient → he called it vibecode**, then clarified he wanted **metallic-with-color
     (iridescent, Apple-Intelligence style)** with a reference image. Locked "Criteria Iridescent."
   - **MISTAKE #2 (the big one): showing him things I hadn't reviewed myself.** He: *"usted por qué me
     da cosas a medias que usted no ha revisado… recuerde los agentes de critique."* Adopted
     **validate-with-critic-slop-BEFORE-showing** from then on.
6. **direction.md** → Checkpoint 2 approved ("avancemos, no nos quedemos más acá").
7. **build** → scaffolded Next.js, built hero. **MISTAKE #3:** hero opened DARK (against my own
   contract which says light fold), and read as the split he hates; critic-slop caught both + an em dash;
   fixed to light editorial fold + engine-room field below. Then built all 10 sections + imagery.
8. He paused once on usage; resumed with *"darle con toda… busque librerías, ejemplos, comunidad,
   referenciarse es la ley número 1"* and *"acuérdate iconografía, ilustración, 3D, motion, pero lo más
   importante: VIDA, y referenciación."* Researched real libs (paper-design/shaders, R3F particle libs),
   built the field + iridescent from them, generated the agent imagery.
9. **MISTAKE #4:** kept showing half-built fragments → *"por qué me da cosas a medias… termine el
   proyecto, revíselo bien… le falta todo… termine y me avisa."* Built the full home, validated, notified.
10. He still **"no me gustó mucho el resultado"** → wiping memory, restarting with a new agent.

## WHY he likely didn't love it (honest reflection — read this, next agent)
- **Trust was eroded by drip-feeding half-baked, self-unreviewed work.** The single biggest process
  failure. He repeatedly had to be the slop filter. RULE: never show him anything you haven't run through
  critic-slop + your own eyes first. Show fewer, more-finished things.
- **Too many rounds on brand/color** (10 brand rounds!). He values decisiveness grounded in references.
  The color saga especially (amber→gradient→iridescent) was exhausting. Get to grounded options faster,
  validate, commit.
- **The result may still read trend-following, not category-defining.** The iridescent-chrome 3D agent
  objects + soft iridescent sheen are *2026 AI-render attractors* (critic-slop flagged this risk). For a
  flagship that must look like "estos sí saben," chasing the current trend (liquid chrome / Apple-
  Intelligence glow) may be exactly what makes it feel like everyone else. **Consider a more singular,
  ownable art direction** rather than the trending one — the brand's whole thesis is *criterion over
  default*, and the design should embody an un-defaultable point of view.
- **The criterion-field motion is conceptually right but visually subtle** (dots + thin lines); it didn't
  land as a "wow." If kept, it needs far more craft (or replace with a more striking, still-meaningful
  protagonist).
- **I led with my own taste assumptions** (dark-lab, then my color picks) instead of his references first.
  His references ARE the brief. Start there, always.

## What to KEEP (this run got these right, eventually)
- Direction C (light editorial + earned dark engine rooms) is sound and his-reference-true.
- The bracket isotype `[•]` + bracket agent notation `criteria[LEGAL]` — he approved, it's ownable.
- The wordmark `[•] criteria` (locked).
- The Dribbble→reverse-prompt→generate→i2i loop for marks (works; documented in brand-prompting.md).
- i2i for set consistency (agent set is genuinely consistent).
- validate-with-critic-slop-before-showing (adopt from the START next time).
- Real libraries: `@paper-design/shaders` (iridescent), R3F + Codrops/Three.js-Journey technique (field).

## Durable learnings now in the LIBRARY (persist past memory wipe)
- `library/slop-tells.md`: + all-caps eyebrow, split hero, bordered-tinted cards, vibecode cobalt-on-navy,
  **amber=Claude-default**, generic "X Grotesk" stand-in, hand-drawn SVG marks, **building before bench**.
- `library/patterns/imagery-tiers.md`: + **i2i for consistency** (image-as-input across tiers), +
  **shared illustration LANGUAGE across a set** (orchid/arcade/runlayer).
- `library/sources.md`: + **generative/shader reference galleries** (Shadertoy, Codrops, Three.js examples,
  R3F/drei, Spline) + the law: never hand-roll a shader, source a reference first.
- `system/research/brand-prompting.md`: + the **Dribbble reference-seeded generation loop**.
- `library/decisions-log.md`: criteria row (first project with NO action hue; banned amber + cobalt-navy).
- `library/references/`: 8 new analyzed references (augen, authkit, monopo, arcade, medusa, taito, orchid, runlayer).

## Cost
~$0.95 of image generation this run (`assets/generated/cost-log.jsonl`): brand wordmark explorations,
lockup i2i, white lockup, hero-form, 6-agent set.

## The one-line meta-learning
**Lead with his references, validate your own work before showing it, ship fewer more-finished things,
and don't mistake the current trend for criterion.**
