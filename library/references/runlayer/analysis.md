---
industry: AI agent control-plane / enterprise AI infrastructure
style: dark technical, illustrated isometric
source: https://www.runlayer.com/
analyzed: 2026-06-12
---

# Runlayer — design analysis

## Overall direction

Runlayer positions itself as infrastructure — the control plane underneath agent activity — and its aesthetic earns that framing through a consistent industrial-dark mode: near-black backgrounds (~#0D0D0D, not pure #000000), restrained near-monochrome surfaces, and a single violet/purple accent reserved exclusively for the hero illustration's glowing core element. The illustration system is the product demo: instead of screenshots or video, every section's concept (connectivity, security, observability, integrations) is rendered as a purpose-built isometric or diagrammatic drawing in the same shared language, making abstract infrastructure legible without a single UI screenshot. The accent color `#E5340C` (a saturated red-orange) appears only in the tools/logo section and select labels — it never bleeds into headlines or navigation. Geist as the sole display face signals developer DNA; a single serif guest appearance (Tiempos 24px) is the one moment of editorial warmth.

## Hero

**Desktop:** Two-column split. Left: headline "All in on AI." at 96px Geist weight-500, lh 1.1 — the period adds declarative finality. Body ~18–20px Geist regular. Below: inline form row — pill input ("Enter your email…", radius ~48px) + "Book a Demo" pill (white fill, black text, radius 64px) side by side. Right (~55% of viewport): the isometric hero illustration bleeds to the right edge with NO bounding box — it floats in the dark field. The Runlayer asterisk mark glows purple (~#7C5CFC, est.) at the illustration's center, emanating a subtle radial light. Floating pill labels ("Auditing," "Observability," "Security") orbit the illustration, naming capabilities spatially rather than in a bullet list. The illustration IS the feature list.

**Mobile:** Stack inversion — the illustration moves ABOVE the headline (visual context before text). Tool icons (Cursor, Claude Code, VSCode, PostgreSQL, Radix — dark rounded-square cards) scroll horizontally. Headline holds ~40px Geist medium with the period. The complex isometric is replaced by a simpler card-carousel strip — a deliberate responsive illustration strategy, not a crop.

## Navigation

Desktop: transparent nav on dark. Left: asterisk wordmark + "Runlayer" in Geist. Right: text links (~15px Geist 500) + pill "Book a Demo" CTA (white bg, black text, radius 64px). A thin medium-purple announcement band sits above nav. Mobile: hamburger replaces all links; the demo CTA drops from the sticky nav — conversion pressure carried by the inline hero form.

## Typography system

Two faces: **Geist** (95%) and **Tiempos** (one weight, one size). Geist scale: 96px/500 display (hero only) · 52px/600 and 48px/500–600 section heads · 20px and 18px/400 body · 15px/500 UI labels · 13–14px micro. **Tiempos** appears at exactly one slot — 24px/400/lh 1.4 — the serif intrusion for a pull-quote/editorial subheading. Contrast is weight+size, not family switching; Geist's near-geometric neutrality states rather than shouts even at 96px. Small steps at the bottom of the scale read as information-rich.

## Color usage

Extracted: `#FAFAFA`, `#E5340C`, `#FFFFFF`, `#000000`. Screenshots show the actual ground deeper: ~`#0A0A0A`–`#111111`. Deployment: dark near-black = ~70% of pixels; white/`#FAFAFA` = headline text on dark + surface for mid-page light sections; violet (~#7C5CFC) = SINGLE use (the glowing asterisk + announcement bar), never in body/nav/headings — its rarity is its authority; `#E5340C` red-orange = tools marquee emphasis + integration logos, NOT a CTA color (CTAs are always white-on-black). Section alternation dark→near-white→dark creates rhythm without extra color.

## Spacing & rhythm

8px base for components; ~80–120px section padding. ~12 distinct blocks alternating dark↔near-white: hero (dark) → logo strip (near-white) → 3-col cards → tools marquee (dark) → control-plane + illustration → local/hosted 2-col → testimonials → enterprise-security (dark) + isometric → integration grid → pricing/CTA (dark) → FAQ (near-white) → footer (dark). Each section has one purpose and one illustration; compression in strips/marquees, breathing in full-width illustration sections.

## Motion

Inferred: the tools marquee auto-scrolls; the hero's floating pill labels suggest ambient drift/parallax; announcement arrow is a hover-translate. No heavy scroll-triggered sections evidenced. Motion personality: slow, ambient, non-distracting — enterprise infra signals depth, not entertainment.

## Illustration system — PRIMARY ANALYSIS (why Miguel chose this ref)

Every section has a custom illustration sharing ONE unified visual language. Parameters:

**Shared constants:**
- **Perspective:** isometric/axonometric, ~30° standard dimetric — same projection on every illustration (the foundational unifier).
- **Line weight:** thin, consistent ~1px strokes everywhere; never thick/calligraphic; no weight variation for emphasis within an illustration.
- **Palette within illustrations:** near-monochrome flat fills (no gradients inside geometry). Dark sections: surfaces ~#1A1A1A–#2A2A2A. Light sections: ~#EFEFEF–#F4F4F4. The hero purple radial bloom is the one exception.
- **Grain/texture:** none — clean flat fills.
- **Element vocabulary:** stacked platform layers, lightly-chamfered boxes (servers/modules), circular rings, small icon-insets on surfaces (tool logos as box-top faces), thin dashed connection lines on the isometric grid.
- **Label integration:** full-radius pill shapes (dark fill ~#1C1C1C, white Geist 13–15px/500) orbit illustrations — part of the composition, not caption overlays.
- **Scale hierarchy:** hero = largest multi-layer stack; later sections downscale to one/two objects.
- **Background integration:** illustrations float directly on the section ground — borderless, no card frame, no drop shadow.

**Dark/light two-variant system:** on light sections the same isometric forms appear with light-gray fills + darker strokes; projection, line weight, labels, connection-lines identical — only the value range inverts. Designed as a toggleable two-variant system, not a dark-mode afterthought.

**style.json reproduction parameters:**
- Projection: isometric, 30° dimetric
- Stroke: ~1px, `#3C3C3C` on dark / `#C0C0C0` on light
- Fill (dark): face-top `#222`, face-left `#1A1A1A`, face-right `#161616`
- Fill (light): face-top `#EFEFEF`, face-left `#E2E2E2`, face-right `#D8D8D8`
- Accent: single violet radial bloom, hero only, ~`#7C5CFC` center → transparent
- Labels: Geist 13px/500, pill (`#1C1C1C` fill, white text), radius 9999px, no border
- Connection lines: 1px dashed, `#3C3C3C`, isometric-grid aligned
- Grain: none · drop shadow on geometry: none

## Footer & secondary sections

Dark footer: asterisk + wordmark left, product/company/legal columns in 14px Geist 400, near-white, no illustration (the dark field rests). FAQ: near-white accordion, thin bottom-border rows, high density, before the closing dark CTA. Social-proof logo marquee (dbt Labs, Instacart…) compressed on near-white just below the hero — a ground transition from dark hero to light explanation.

## Stealable decisions

- **Illustration as feature taxonomy, not decoration:** every capability gets a custom isometric composition whose floating pill labels ARE the feature list — removes UI screenshots while keeping abstract infrastructure concrete; spatial position carries semantic weight.
- **Single accent / total restraint:** the violet appears once (hero center + announcement bar) and nowhere else — one moment of color carries the entire brand-warmth budget.
- **Isometric dark/light two-variant illustration system:** build the palette as a toggleable value range (same geometry+stroke, inverted values) so the page alternates section grounds rhythmically without commissioning new art per section. ONE system serves the whole page — this is the consistency-of-language Miguel wants.
- **Mobile illustration substitution, not crop:** replace the complex isometric with a viewport-appropriate tool-card strip — a decision in the illustration brief, not a responsive afterthought.
- **Geist + exactly one Tiempos moment:** one serif appearance reads as intentional editorial; any more dissolves the contrast.
- **Floating pill labels as spatial architecture diagrams:** compose labels into the isometric space orbiting components — the illustration does double duty as identity and product diagram.
