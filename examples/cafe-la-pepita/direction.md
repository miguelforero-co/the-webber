---
project: cafe-la-pepita
direction: "C — Territorio (documentary-monumental)"
approved: 2026-06-12
brand-kit: brand/BRAND.md (approved by senior 2026-06-11; wordmark option B "Acta" + Geist + blue/brown grind pair confirmed by Miguel)
---

## Stance

Café La Pepita's site is a **territorial document**: the estate, its altitude and its family record presented as monumental fact, sold through a real store. The ONE iconic element: **"LA PEPITA" set as landscape** — condensed capitals at near-viewport scale, layered INTO the finca photography (behind ridgelines, masked by foreground), so the name reads as something planted in the terrain, not printed over it. Third-person museum-label voice throughout; numbers where adjectives would go (1.800 M, 226 g, LAVADO). The page is an immersive scroll of chapters — territory → record → process → product — that lands in a working configurator where the pack color answers the grind. Premium is proven by the document and the packaging, never argued (brief gate: no coffee-theory paragraphs). Intentionality over intensity: one accent, one easing, one voice.

## Palette

Full token family (Miguel's structure: base + lights + darks + accents + gradients):

| Role | Token | Hex | Source |
|---|---|---|---|
| base (canvas) | parchment | `#F2EAD8` | Onyx `#FBFAF3` / To'ak `#fcfaf2` family, warmed; distinct from banned anchors (decisions-log) |
| light | parchment-2 | `#E7DBC1` | derived from base (cards, section separation) |
| light | mist | `#9DAEB6` | derived cool-grey of field-bean (captions, hairlines on dark) |
| dark (origin) | field-bean | `#0E2A3B` | To'ak cooler-dark-=-origin `#062114`, hue-shifted to Andean blue; = EN GRANO pack |
| dark (commerce) | field-ground | `#2A1A10` | To'ak warmer-dark-=-product `#241405` family; = MOLIDO pack |
| ink | ink | `#0E2A3B` | double-duty with field-bean (deployment.md, Chipperfield same-token pattern) |
| accent | gold | `#C9962F` | To'ak amber `#ce8606` pointer logic → harvest-gold |
| accent (in-image only) | gold-bright | `#E2B254` | foil specular; never a flat UI fill |
| gradient | photo-legibility | `rgba(0,0,0,.9)→.8→.4→0` bottom-up | Devoción hero gradient, verbatim |

**Dominance strategy:** parchment is the page; field-bean dark hosts origin/story chapters; field-ground dark hosts commerce framing and footer (To'ak semantic assignment). **Gold fires ONLY on actions + the mark** — CTA, price, active configurator state, isotype (Madre 46:1 rarity; Sey single-firing discipline). Mist only on dark grounds. No other colors enter the UI; photography carries all remaining chroma.

## Typography

- **Display: GT America Condensed Bold (Grilli Type), ALL CAPS, tracking 0** — source: Typewolf coverage of GT America + Devoción analysis (condensed-caps authority on imagery, LydiaBoldCondensed pattern) + Madre (type-as-landscape scale). Chosen as wordmark option B "Acta" by Miguel. LICENSING: paid (Grilli). **Dev stand-in until license: Archivo Condensed Bold (Google Fonts, variable width axis)** — same condensed-grotesque construction; swap is one CSS variable; flagged for Miguel before launch.
- **Body/UI: Geist (Vercel, free)** — pairing rationale: condensed-display vs normal-width quiet grotesque = width contrast within the same grotesque temperature (Devoción's condensed/sans split; La Cabra's display/transaction partition). Excellent numerals for prices/data. Chosen by Miguel.
- **Accent (sparing): Geist Mono** — for the record/data register (lot numbers, coordinates, terroir marquee), replacing Devoción's dated Courier instinct with a current mono. Max 5% of any viewport.
- **Scale (px, lh):** hero display `clamp(96→176)` lh 0.92 · chapter title 64/1.05 · section 40/1.1 · h4 24/1.3 · body 16/1.6 · caption-tracked 13/1.4 (+0.14em, ALL CAPS) · price 20/1.2 (Geist Medium).
- Weight discipline: display Bold only; Geist 400/500 only. Hierarchy via size, case and tracking — never decorative tracking stretches (Miguel's rule).

## Grid & spacing

- Container: 1200px content column, 40px gutters (Devoción `40 1200 40`); full-bleed for photographic plates and dark chapters.
- 12-col grid inside container; product/commerce sections 3-col (desktop) → 1-col (mobile).
- Spacing: base-8 (8/16/24/32/48/64/96) for components (Miguel's law) + TWO cinematic section values outside the scale: 192px (chapter breathing) and 320px (the thesis void — To'ak's empty statement section, used once).
- Rhythm strategy: compress in commerce (dense product/config UI, 24–32px), breathe in narrative (192px+); the contrast IS the rhythm (To'ak compression/expansion).
- Radius: 0px on configurator chips, panels, rules (material precision, Madre/La Cabra); 4px max on inputs for usability; never pills.

## Motion language

Personality: **geological** — slow, certain, nothing bounces. The land does not spring.

- ONE easing everywhere: `cubic-bezier(0.25, 0, 0, 1)` (gentle long deceleration; Madre single-curve discipline, curve softened for the coffee register).
- Durations: 150ms micro (hover, focus) · 300ms UI (configurator state) · 500ms reveals (image/text entry, pack-color crossfade) · 1000ms scroll-linked chapter dissolves (Madre).
- Scroll: Lenis smooth scroll + GSAP ScrollTrigger for pinned type-as-landscape hero (the name parallaxes against ridgeline layers, Sey `parallaxY` ~80px) and chapter pins; CSS scroll-driven animations for simple scrubs (2026 baseline, all browsers).
- The configurator move: selecting EN GRANO/MOLIDO crossfades the pack imagery blue↔brown in 500ms with a 300ms gold underline slide on the active chip. Size change = pack scale morph, same curve.
- NEVER animates: nav, prices, body text, legal (Devoción). No loops except the terroir marquee (one, slow). Full `prefers-reduced-motion` compliance (Sey). Hover: opacity/underline only — no lifts, no scale pops.
- Full motion.md spec written at build (law).

## Imagery & illustration

Photographic treatment as token (feeds style.json in illustration phase):
- **Register:** documentary estate record — hard directional light upper-left (Aesop material register), warm neutral grade, creamy highlights, shadows open, natural color but restrained saturation; mist/altitude atmosphere allowed in wide plates. NO golden-hour stock warmth, no HDR.
- **Tiers declared (menu, per law):** (1) hero/chapter cinematic plates — finca, ridgelines, harvest hands, beneficio; (2) product/packaging shots — DONE in brand kit (extend angles per build needs); (3) hands-in-use editorial (humans mandatory, Miguel); (4) hand-written SVG icons — the 10-icon system in brand/icons/ (1.6px, miter/square); (5) micro-illustrations ONLY if a process diagram demands it, small scale, same ink-blue stroke language. NO large illustrations (brief).
- Workflow: screenshot-extract the photographic structure of Onyx/To'ak plates → JSON → our prompts with the Santander twist (Miguel's steal-with-twist law). gpt-image-2 for plates with no brand text only when photography; packs always carry text → gpt-image-2.
- Wordmark/isotype: never generated — SVG/CSS from brand kit.

## Anti-list

1. The canonical AI hero (centered headline + badge + two buttons + screenshot) — ratified anti-pattern.
2. Text-left/image-right split hero — last resort, NOT this project (hero is full-height type-in-landscape).
3. Oaxacan terracotta/clay temperature or US-highway type vernacular (Madre's geography, not ours).
4. Luxury-boutique cues: script/serif "heritage" logo, gold backgrounds, foil texture as UI, beige-on-beige hush.
5. Specialty-coffee jargon walls (cupping scores, brew-theory paragraphs) — the brief gate.
6. DTC commerce noise: promo bar above nav, popup interrupts, "add to cart" repeated down the homepage (PDP only).
7. Rounded friendly icon sets, emoji anywhere, springy/bouncy motion.
8. Generic "dark premium" black — our darks are blue `#0E2A3B` and roast `#2A1A10`, never `#000` fields.

## Decisions-log check

No reuse: GT America Condensed, Archivo Condensed (stand-in) and Geist appear in no prior row (Switzer/Bricolage/General Sans/Silkscreen untouched). Palette anchors `#F2EAD8` parchment + `#0E2A3B`/`#2A1A10` darks + `#C9962F` gold match no prior anchor (`#F4F0E8`, `#F5E9D0`, `#FAFAF7`, `#D8E4F5` all avoided). Hero structure (pinned type-as-landscape in photography) matches no prior row. Row appended as `in progress`.
