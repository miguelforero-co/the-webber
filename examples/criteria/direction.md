---
project: criteria
direction: C — light editorial precision + dark engine rooms
approved: 2026-06-12
---

## Stance
Criteria's site is a **precision instrument that proves its own thesis**: the medium is the message — judgment, restraint and craft are legible in every choice, because a generic AI site would disprove "IA con criterio." The page lives **warm-light and editorial** (credibility, investor-grade calm) and drops into **dark "engine-room" chambers** where you watch an agent operate — frontier and motion earned by contrast, never default. The **ONE iconic element**: the `[•]` **criterion field** — the bracket-node isotype multiplied into a living lattice of points that resolves *from noise into ordered structure* in the engine rooms (criterion emerging from many specialized agents). It is the wordmark's idea made kinetic, and the only thing on the page that holds color. Nobody confuses this with another AI site because nobody else turns "criterion" into a material you can watch form.

## Palette
| Role | Hex | Source |
|---|---|---|
| dominant ground (light) | `#F2F1EC` linen | taito `#FAFAF9` / orchid `#F5F3EC` (warmed, instrument-grade, cooler than the coffee creams) |
| ink / headlines | `#161310` | taito `#0F0E0D` warm near-black |
| body / workhorse | `#5C564C` | taito `#524F49` warm brown-grey |
| engine ground (dark) | `#0C0E16` blue-black | authkit `#0C0E1A` (the ONLY correct dark; never `#0A0A0A`) |
| engine surface | `#13161F` | authkit card surface |
| on-dark text | `#E9ECF2` | authkit `#E8EEFF` |
| hairline / divider | `#DBD8CF` | medusa `#E4E4E7` logic (dividers, NOT bordered cards) |
| engine glow (if used) | `rgba(186,207,247,x)` cool-white | authkit glow (NEVER purple) |

**Accent = "Criteria Iridescent" (a single soft metallic-with-color sheen), used MINIMALLY** (Miguel, 2026-06-12: neutral direction-specimen palette + one small *iridescent* accent — the 2026 liquid-chrome+soft-palette trend; reference: the glossy "Download for Mac" pill shot he supplied). Agents are NOT colour-coded; they are named with the logo's brackets: `criteria[LEGAL]`, `criteria[DESIGN]`.

- **Criteria Iridescent spec** — a soft pastel iridescent sheen (Apple-Intelligence-grade), lavender → icy-blue → cobalt → magenta → peach. Pastel/desaturated, glossy, NOT saturated:
  `linear-gradient(110deg, #B9A8EC, #8FB6F7, #5B86F0, #EC9BC6, #F4C49E)`. Engine-room variant: icier/brighter highlights.
- **BINDING RULE (critic-slop condition, 2026-06-12):** the iridescence must always be **bound to glossy material** — a specular sheen + white highlight on a real surface (a glossy pill, an icon chip, a node). The **bare flat gradient band is a token swatch ONLY; it must NEVER become a section background or decorative fill** (that flat-band form is the canonical purple-gradient slop-tell). Gloss, not glow.
- **AMENDED (Miguel, live, 2026-06-12): the iridescent is ANIMATED MATTER, deployed wider.** "El iridiscente solo funciona si se mueve y usado en más lugares; está estático." Every iridescent deployment moves — a traveling specular highlight, a live shader sheen, a slow hue drift — never a static gradient fill. It appears in MORE places than the original <3% allowed: hero shader matter, CTAs, icon chips, field highlights, hover states, section accents. The glossy-material binding still holds (gloss, not flat band), but timidity is now the failure mode, not excess.
- **Where Iridescent is ALLOWED:** hero shader, CTAs (glossy pill), icons, scattered points, the certified node, illustration accents, criterion-field highlights, hovers. **Still BANNED:** body copy fills (fake-gradient-text tell), static flat-band backgrounds.
- **Dominance:** linen ≈ 60% · engine-black chambers ≈ 25% · ink/grey text · Iridescent as recurring LIVE accent across the scroll (the original "<3% of any viewport" cap is REVOKED — Miguel found the result too timid/static). Section grounds alternate light↔engine in an augen-style ABACABAD rhythm — every scroll step crosses a contrast boundary.
- **Every Iridescent deployment is validated against slop-tells / critic-slop BEFORE it ships** (Miguel's process correction, 2026-06-12: validate my own output first — this proposal already passed: verdict SHOW).

## Typography
- **Wordmark (locked, custom):** `[•] criteria` — custom geometric-rounded letterforms, traced to vector (BRAND.md). Not a font; never re-typeset.
- **Display + body:** **PP Neue Montreal** (Pangram Pangram) — source: augen analysis (Miguel's pivot reference; weight held ~400–500, size-only hierarchy). Licensable; **dev/ship stand-in: Hanken Grotesk** (free, OFL, Typewolf-cited) until the license is decided (la-pepita precedent). NOT Inter/Helvetica/Space Grotesk (banned), NOT a generic "X Grotesk" stand-in beyond the noted dev face.
- **Mono — confined to the `IA` + data + notation role only (≤5% of any viewport):** **Berkeley Mono** — source: linear analysis (the confinement principle). Dev/ship stand-in: **Spline Sans Mono** (free). Carries `criteria^LEGAL`, percentages, agent codes, timings, file names.
- **Serif — the label/editorial voice (AMENDED, Miguel ronda 5-6, 2026-06-12):** nav menu, section eyebrows/kickers, footer column heads, link-labels. Replaces mono in every UI-LABEL role cross-site ("no me gusta la monoespaciada en el menú; una serifada que juegue con la sans"). Pairing observed in handhold (Bureau Serif vs sans). Dev/ship stand-in: **Instrument Serif** 400 (+italic). Sizing law: Instrument's x-height is small — labels run 17-19px, never 12-14px ("está muy chiquita, no se lee" — ronda 6).
- **Scale (size-only hierarchy, sentence-case intros — no uppercase eyebrows):** Display 88 / 72 / 52 · Section 40 / 32 · Body 18 / 16 · UI-label 14 / 13 · Mono-notation 13. Line-heights: display 1.03, section 1.1, body 1.58.

## Grid & spacing
- Container max **1320px**, 12-column, 24px gutters; generous outer margins (≥56px desktop).
- Spacing scale (8px base): 8 / 16 / 24 / 40 / 64 / 96 / 120 / 160.
- **Section rhythm:** light↔engine alternation (augen ABACABAD) — never the flat 80px-everywhere rhythm. Compress at proof/notation strips (metrics, agent catalogue), breathe at engine-room reveals. Tight components, generous section gaps (taito asymmetry). Feature/agent rows use **underline-tab / hairline systems, never bordered tinted cards** (medusa).

## Motion language
- **Personality:** precise and instant for UI (durations 150–250ms, ease-out `cubic-bezier(.2,.0,.0,1)`); **ambient and alive for the protagonist** (always moving — never run-once-only, per Miguel §12).
- **The criterion field (protagonist):** GPGPU / instanced points that morph between a **noise state** (scattered) and an **ordered lattice target** (the criterion), with pointer attraction resolving order locally; lives in the engine-room chambers; material quality + fine grain (monopo law), cool-white only. **Reference implementations to source from (Miguel's shader law — never hand-roll):** Codrops "Crafting a Dreamy Particle Effect with Three.js and GPGPU" (2024) + Three.js Journey "Particles Morphing" / "GPGPU Flow Field Particles" + Maxime Heckel "Magical World of Particles with R3F and Shaders". The motion.md spec cites the exact one used.
- **Scroll reveals:** subtle fade + translateY(16px), staggered 60ms, 450ms ease-out — not every element identical (avoid the uniform-fade tell).
- **NEVER animates:** the wordmark; no uniform hover `scale(1.05)`; no purple/glow pulse; reduced-motion → field resolves to a static lattice.

## Imagery & illustration
Tiers used (declared per imagery-tiers law):
- **T1 SVG icons** — hairline, stroke matched to the wordmark; hand-written only for the simplest geometric marks.
- **Agent-representation system (replaces packaging)** — each industry agent gets a consistent identity in the **engine-room visual language** (isometric/lattice, runlayer-grounded but in OUR palette: engine-black grounds, `#E9ECF2` strokes, cool-white nodes, NO violet). **One shared style.json governs the whole set** (Miguel's shared-language principle: orchid blog / arcade UI-bento / runlayer per-section illos).
- **Product-UI imagery** — real agent interfaces shown as the proof (authkit/medusa: float on ground, faint border, no device chrome).
- **Hero generative plate** — the criterion field (above).
- **Photography (restrained):** optional warm human-operator moments (taito) for credibility — hands/operators, warm-neutral grade — used sparingly so the engine stays the protagonist. Generation-first (Miguel), i2i on locked assets for consistency.

## Rebuild contract (Miguel post-run feedback, 2026-06-12 — CALIBRATION §13)

What stays: the brand (logo process + mark approved), the typography system ("me parece que funciona"), the metallic-iridescent icon language ("muy bonitos"), Direction C grounds.
What changes, by his explicit order:
1. **Hero**: kill the split (text-left / cropped-image-right — the exact banned pattern). Award-bar hero: full-bleed ANIMATED shader/gradient matter, stolen as CODE from his references (augen.pro, arcade.software, semaloop.com, taito.ai, clarasight.com, handhold.io), tipografía encima. The grid shader that existed "puede funcionar pero le falta amor" — craft it or replace it.
2. **Logo**: implement it SO IT IS SEEN — correct ground, legible scale in nav, one brand-scale deployment. "Se perdió toda esa identidad de marca" must never be true again.
3. **Icons**: the iridescent set gets CUT OUT (background removed), normalized to one scale/structure, integrated loose on the ground — never cropped rectangles in boxes.
4. **Iridescent**: animated, deployed wider (amendment above).
5. **Completeness**: demo form built and working; every footer/nav link resolves or is cut; more detail, information, illustration, photography, animation throughout.

## Anti-list (nearest slop attractors — must NOT look like)
1. Generic dark-AI SaaS: cobalt/indigo on navy, the "vibecode" scheme.
2. Purple/violet glow anywhere (runlayer's one violet is theirs, not ours).
3. Amber/rust/orange accent (Claude-default).
4. All-caps tracked eyebrow above headlines.
5. Three identical bordered+tinted feature cards in a row.
6. Split hero: copy hard-left / interaction hard-right.
7. Inter / Helvetica / Space Grotesk, or a generic "X Grotesk" stand-in as the brand voice.
8. Sparkle ✨ "AI" icons, glassmorphism, flat 80px-everywhere rhythm, evenly-timid palette.

## Decisions-log check
No unjustified reuse. **PP Neue Montreal** and **Berkeley Mono** are first-time in the studio (not in the log). Palette is first-time and, uniquely, carries **NO action/accent hue** — every prior project had one; this is a deliberate anti-convergence move grounded in taito/orchid/monopo (color from imagery/motion). Engine-black `#0C0E16` ≠ any prior dark (la-pepita's altitude-blue `#0E2A3B` / roast-brown were warmer/coffee-semantic). Hero structure (light editorial scroll + dark engine-room generative chambers) is unlike any logged hero. Row appended to `library/decisions-log.md` (in progress).
