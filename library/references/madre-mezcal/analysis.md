---
industry: spirits / artisanal mezcal
style: brutalist craft heritage, typographic-first
source: https://madremezcal.com
analyzed: 2026-06-11
extraction: dembrandt + designlang (38 files); screenshots partially blocked by age-gate — interior evidence from designlang (1332 elements)
---

# Madre Mezcal — analysis

## Design DNA

A deliberate refusal of the craft-spirits playbook: highway-sign industrial typography against terracotta fire, documentary (not styled) photography. Single 400-weight font system — no prestige hierarchy, just consistent material. Even the age-gate is a design statement: the word "YES" alone as sole CTA.

## Palette

- `#ebdec7` cream — 1,953 uses (dominant field)
- `#f26c32` fire orange — 42 uses → **46:1 dominant-to-accent ratio**; fire as punctuation
- `#b7412a` terracotta — age-gate/accents on `#fcf0ed`
- Zero gradients, shadows, radius

## Typography

- **Highway Gothic** (581) + **Highway Gothic Wide** (570) + Expanded (53) — body/nav
- **Nouveau Hippie JNL** (104, display-only) — hero letterforms 64px, lh 0.94, tracking -1.28px
- **Letter Gothic Std** (21) — legal fine print
- ALL weight 400; hierarchy through size + tracking only

## Layout & spacing

Non-linear, cinematic spacing: 1→16→29→40→48→68→78→97→111→124→149→173→213→224→256→304→320px (major breaks 304–320px). 190 flex vs 4 grid. Non-8 increments derived from type rhythm, not grid. Hero: full-bleed grayscale landscape with MADRE/MEZCAL letterforms as textural mask over the photo.

## Motion (designlang, REAL values)

- Single easing `cubic-bezier(0.4, 0, 0.2, 1)` used 123× — one-curve discipline
- Durations: 150ms micro / 300ms nav / 500ms reveals / 1000ms scroll-linked opacity
- Keyframes: fade-in, slide-up, scale-in, pop (0.9→1.03→1.0 overshoot), infinite marquee
- Scroll-linked yes; no parallax

## Voice

Third-person documentary register — the land and the maker described as documented fact, not first-person marketing.

## Per-section patterns worth stealing (for La Pepita)

1. Mega-scale type-as-landscape: estate name/"COLOMBIA" near viewport-height behind hero photo at low opacity — territorial declaration, not headline
2. Third-person copy register ("Café La Pepita is grown at 1,800 meters…") — museum-label distancing elevates product to documented artifact
3. Single easing curve discipline (La Pepita could adopt a gentler deceleration, e.g. `cubic-bezier(0.25, 0, 0, 1)`)
4. 46:1 dominant-to-accent ratio — accent earns authority by rarity
5. Scroll-linked 1s opacity fades as chapter dissolves
6. Marquee band for terroir facts ("SINGLE ESTATE · COLOMBIA · 1800M…")
7. Zero border-radius on product configurator elements — material precision

## What NOT to take

- Terracotta/orange/clay temperature (Oaxacan volcanic soil + smoke; La Pepita is altitude, mist, green slope, roast gold)
- Highway Gothic (US road-sign vernacular, wrong geography)
- All-400-weight flatness (anti-prestige artisanalism; La Pepita's tier benefits from one weight contrast)

Sources: screenshots/ (age-gate visible), DESIGN.md, designlang/ (motion presets, design-tokens.json).
