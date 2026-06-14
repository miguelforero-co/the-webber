---
industry: specialty coffee e-commerce
style: editorial restraint, photography-led, typographic austerity
source: https://www.seycoffee.com
analyzed: 2026-06-11
extraction: dembrandt + designlang (full)
---

# Sey Coffee — analysis

## Design DNA

Near-monochrome editorial system where full-bleed photography carries all emotional weight and the UI stays silent: weight 400 exclusively, letter-spacing as the sole typographic axis, zero gradients/shadows/decorative color. Hierarchy is created by restraint, not emphasis.

## Palette

- `#000000` black (533 uses — text, borders, fills)
- `#858585` mid-grey
- `#ffffff` white
- `#0000ff` electric blue — appears EXACTLY ONCE in the DOM (the single filled primary CTA). The monochrome field makes one saturated accent unmissable.
- Product photography supplies all chromatic warmth

## Typography

- **GT-America-Condensed-Regular** at ≤22px for all display (nav, headings, CTAs)
- **GT-Super-Text-Book** for editorial body 14–16px
- Hierarchy via ALL-CAPS + tracking (1.5–2.2px), never size jumps or bold; compressed 10–22px scale

## Layout

- Max-width 1140px, `calc(100% - 140px)` padding (70px gutters) — "book margin" quality
- Non-linear spacing scale: 1, 40, 60, 70, 80, 116, 154, 290, 417px
- 41 flex containers, zero CSS grid
- Lower-left hero text positioning — image occupies right/upper area, diagonal reading path

## Motion (designlang, REAL values)

- Default easing `cubic-bezier(0.25, 0.1, 0.25, 1)`
- Durations: 62.5ms instant / 125ms xs / 250ms sm / 300ms md / 500ms lg
- Scroll-linked parallax `parallaxY: 80px` on images
- Button hover scale +5.76%
- Zero looping/decorative animation; full reduced-motion compliance

## Voice

Quiet, declarative, confident ("Drink beautiful coffee").

## Per-section patterns worth stealing (for La Pepita)

1. Single-frequency accent at max saturation (one color, one firing per page)
2. Letter-spacing as weight axis — hierarchy without bold
3. Product photography as the color source; neutral UI
4. Outlined (secondary) vs filled (primary conversion) button distinction
5. Lower-left hero text block over full-bleed photography
6. Book-margin container pattern for editorial feel

## What NOT to take

- 22px h1 ceiling (works only because photography provides weight; La Pepita's cinematic hero needs larger display)
- Flat zero-shadow material language as a whole (editorial austerity ≠ mythic-origin warmth)
- Times in form fields (placeholder fallback, not designed)
- Transparent mobile nav overlay (untested against warm hero imagery)

Sources: screenshots/, DESIGN.md (dembrandt), designlang/ (31 files incl. motion tokens).
