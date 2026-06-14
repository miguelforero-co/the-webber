# Criteria — Site tree & sources

Stack: **Next.js (App Router) + Tailwind + Motion + React Three Fiber** (assessment). Bilingual ES/EN (ES primary first; i18n structure ready). Static curated.
Dev: `cd projects/criteria/site && npm run dev` (documented at scaffold).

## Page tree

**HOME** — cinematic long-scroll, light↔engine ABACABAD rhythm:
1. **Hero** (engine-dark) — the `[•] criteria` mark, "Inteligencia con criterio.", criterion-field protagonist, demo CTA (iridescent glossy pill), agent brackets ticker.
2. **Thesis** (light) — what Criteria is: services operated by agents built with operator judgment, not LLM defaults. Sentence-case intro, no eyebrow.
3. **Engine room I** (dark) — "Mira el criterio formarse": the field resolves noise→lattice on scroll/pointer.
4. **Agent catalogue** (light) — `criteria[LEGAL/FISCAL/DATA/DISEÑO]`, underline-tab system (medusa), each agent's real-UI proof.
5. **How we build an agent with criterion** (light) — research + operator interviews → tangibilized knowledge. Process, not pitch.
6. **Engine room II** (dark) — a live agent operating: product-UI floats (authkit/medusa), `criteria[LEGAL] operando`.
7. **Proof / metrics** (light) — big-number band (taito): time saved, precision, throughput.
8. **Two models** (light) — services (primary) + build/rent agents (secondary flow, lower hierarchy).
9. **Final CTA** (engine-dark) — book a demo, the iridescent pill.
10. **Footer** (dark) — dense multicolumn (linear), brackets wordmark, ES/EN switch.

**SUBPAGES** (hybrid, after home): `/agentes/[industria]`, `/como-construimos`, `/nosotros`, `/demo`.

## Per-section steal map
| Section | structure from | details from | best-practice added |
|---|---|---|---|
| Hero | augen (light↔dark, restraint) + monopo (motion protagonist) | authkit (engine-black, cool-white glow), linear (left display) | criterion-field = isotype made kinetic; iridescent demo pill |
| Thesis | medusa (sentence-case intro, mono restraint) | taito (warm credibility) | — |
| Engine room I/II | authkit (product-UI float, no chrome) + monopo (generative, grain) | linear (single-hue restraint) | the noise→lattice criterion field, sourced shader |
| Agent catalogue | medusa (underline tabs, no bordered cards) | augen (notation `A¹`→brackets) | bracket naming `criteria[LEGAL]` |
| How we build | augen (label-column + content) | orchid (editorial restraint) | operator-interview process narrative |
| Proof/metrics | taito (floating big-number band) | linear (monochrome) | — |
| Footer | linear (dense multicolumn) | medusa | ES/EN switch |

### Built (actual entries)
- **Hero** (light fold) | structure: augen/medusa/linear left-aligned editorial fold | details: iridescent glossy CTA via `@paper-design/shaders`-grade CSS sheen (researched lib), bracket agent-catalogue teaser (augen notation→brackets) | best-practice: light-dominant per direction (NOT dark opening), no split, no eyebrow. Validated critic-slop SHOW (3 rounds). Files: `app/components/Hero.tsx`.
- **Engine room I** (dark) | structure: authkit blue-black chamber + monopo full-bleed protagonist | details: the **criterion field** = R3F instanced-points morph noise→lattice + pointer attraction (technique: Codrops GPGPU / Three.js Journey particles-morph / Maxime Heckel), cool-white never purple | best-practice: lazy `dynamic(ssr:false)`, reduced-motion static, the ABACABAD light→dark crossing. Files: `app/components/CriterionField.tsx`, `app/components/EngineRoomField.tsx`.

- **Thesis** (light) | medusa sentence-case intro + 3-cell divider grid (hairline gaps, NOT bordered cards) | taito warmth | Reveal motion. `Thesis.tsx`.
- **Agent catalogue** (light) | medusa grid + augen notation→brackets | **agent-representation illustration system**: 6 iridescent-chrome 3D objects (gpt-image-2 canonical LEGAL + nano-banana i2i for FISCAL/DATA/DISEÑO/OPERACIONES/RIESGO — ONE shared material/light/ground language) | hover scale, bracket labels. `AgentCatalogue.tsx`, `public/agents/*.png`.
- **How we build** (light) | augen sticky label-column + stepped list | orchid restraint | Reveal. `HowWeBuild.tsx`.
- **Engine room II** (dark) | authkit/medusa product-UI-as-proof, built in-page (cifra pattern) | a real due-diligence agent interface with findings | window chrome, live chip. `EngineRoomII.tsx`.
- **Proof** (light) | taito floating big-number band + isolated pull-quote | linear monochrome | IntersectionObserver count-up, reduced-motion aware. `Proof.tsx`.
- **Two models** (light) | medusa two-column hierarchy (services primary / build-rent secondary) | iridescent CTA primary, ghost secondary. `TwoModels.tsx`.
- **Final CTA** (dark) | the criterion field returns as the close + iridescent pill | linear terminal-CTA energy. `FinalCTA.tsx`.
- **Footer** (dark) | linear dense multicolumn + white lockup + ES/EN. `Footer.tsx`.
- **Hero visual**: `public/hero-form.png` — iridescent metallic criterion-lattice emerging from scattered spheres (gpt-image-2), fades into linen (augen, not a boxed split).
- **Motion**: `Reveal.tsx` (motion lib, fade+translateY scroll reveals). Validated: critic-slop full-site pass — no blocking tells, em dashes removed.


## Content gaps
- Copy: drafted inline (ES) per section from brief; EN parity later.
- Imagery: agent-representation system (illustration phase, shared style.json); product-UI mocks built in-page (cifra pattern).
- Wordmark: traced vector pending (install potrace at build; PNG canonical meanwhile).

## Rebuild 2026-06-12 — Miguel's post-run feedback (CALIBRATION §13)

Code-theft files consumed (library/references/*/code-theft.md): augen, semaloop, arcade, clarasight, taito, handhold.

| Change | stolen structure from | stolen code from | files |
|---|---|---|---|
| **Hero rebuilt** — full-bleed interactive dot-matrix shader (NO split, NO cropped image) | clarasight hero (type over matter, full-bleed canvas) | clarasight GLSL verbatim: sim pass hoverField + dot render pass; FBM replaces video luma; iridescent ramp in dots (Miguel: accent must MOVE) | `HeroField.tsx`, `Hero.tsx` |
| Hero bloom — animated pastel chroma at horizon | clarasight vertical chroma gradient (inverted to linen) | CSS radial stack + drift keyframes | `globals.css .hero-bloom` |
| Grain overlay | clarasight | feTurbulence data-URI verbatim (opacity .028, soft-light) | `globals.css .grain` |
| Word-stagger headline | taito hero | masked spans translateY(105%)→0, ease [0.23,1,0.32,1], 0.12+i*0.05 | `Hero.tsx WordReveal` |
| Agent marquee ticker | handhold/semaloop logo strips | logoSlide keyframes + edge mask, duplicated track | `globals.css .marquee` |
| Scroll-reveal upgraded (blur-in) | clarasight reveal system | 860ms, cubic-bezier(.16,1,.3,1), y18, blur8 | `Reveal.tsx` |
| Engine-room field scroll-DRIVEN (order emerges with scroll) + typewriter chip | clarasight Rive scrollProgress pattern; taito typewriter (28ms/char, hold 600+len*18) | progressRef into CriterionField; rAF typewriter | `EngineRoomField.tsx`, `CriterionField.tsx` |
| Icon cutouts — set extracted (rembg birefnet-general local), normalized to one scale (800px canvas, 86% fill), floating loose with ground shadow + idle float | semaloop agent-float keyframes verbatim | `agent-float-idle/move` | `AgentCatalogue.tsx`, `public/agents/*-cut.png` |
| Wordmark vector-traced (potrace) — nav legible scale + GIANT footer deployment | brand visibility law (§13) | — | `Wordmark.tsx`, `SiteNav.tsx`, `Footer.tsx` |
| Live iridescent (pill sheen travels, iri-edge chips, shimmer-text) | taito shimmer (oklch color-mix) | iri-travel + tw-shimmer keyframes | `globals.css` |
| `/demo` (real validated form + success state), `/nosotros`, `/contacto`; footer/nav links ALL resolve | completeness law (§13) | — | `app/demo|nosotros|contacto/page.tsx`, `DemoForm.tsx` |
