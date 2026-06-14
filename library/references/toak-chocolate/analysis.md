---
industry: luxury food / single-origin chocolate
style: heritage cinematic, editorial dark-ground
source: https://toakchocolate.com
analyzed: 2026-06-11
extraction: designlang (dembrandt failed → multimodal fallback)
---

# To'ak Chocolate — analysis

## Design DNA

To'ak positions itself as a fine-art object that happens to be edible: "museum catalogue meets whisky distillery website." Near-black grounds, an off-white parchment surface, amber-gold as the sole accent, photography that reads as specimen work. Every decision enforces one message — rare, aged, precious material, not a confection. The page oscillates between deep-chocolate/forest dark grounds (mythic origin register) and warm parchment (editorial/commerce clarity); that oscillation is the narrative engine of the scroll.

## Palette

- `#241405` cacao-brown dark ground — commerce register (footer, button backgrounds)
- `#062114` forest-green dark ground — origin/place narrative (Ecuador, jungle source)
- `#fcfaf2` warm parchment — body surface
- `#ce8606` amber — NEVER a background; pure pointer color (CTAs, active links, hovers, price highlights). Restraint gives each instance authority.

## Typography

- **Canela Deck** (display, weight 300, up to 100px) — headline statements, luxury provenance
- **Instrument Sans** (workhorse 14–16px) — body, buttons, nav, prices
- **Neue Haas Unica** — ALL-CAPS labels
- **Times** — journal/editorial sections, serif injection for tonal variety
- Display:body contrast 7.1:1 (100px/14px) unified by weight 300; body line-height 1.7; button tracking .17em uppercase (commerce distanced from editorial)
- Note: 9 families technically present, only 4 carry intent

## Layout & rhythm

Compression/expansion: dense product carousel (32px gutters) followed by ~900–1000px of vertical space holding a single two-sentence thesis at 35–74px. Alternating dark/parchment section rhythm down the full scroll; preserved on mobile with reduced padding.

## Motion (designlang motion-tokens.json)

- Primary easing `cubic-bezier(0.4, 0, 0.2, 1)` (used 42×)
- Durations 100ms (micro) → 500ms (page-level); no theatrical slow motion
- Spring reserved for cart interactions (`.mo-pop`)
- Scroll-linked parallax on hero image; static nav as stable wayfinder

## Voice

Museum-label authority; provenance and rarity stated as documented fact.

## Per-section patterns worth stealing (for La Pepita)

1. Two dark grounds with semantic assignment: cooler dark = origin/place, warmer dark = commerce/footer
2. Amber as pure pointer color, never background — one accent, one job
3. Weight-300 display at extreme scale: large and quiet simultaneously, rare not loud
4. The vast empty statement section after a dense block (thesis lands by contrast)
5. Alternating dark/parchment rhythm: dark holds mythology, parchment holds commerce — map La Pepita story sections (altitude, harvest, roast) to dark, buy sections to parchment
6. Press/authority marquee with de-branded logos on parchment

## What NOT to take

- Third-party review widgets importing their own color tokens (palette pollution)
- Font proliferation (hold to 2 display families max)
- High-SKU carousel structure — dilutes single-flagship focus
- Persistent rewards widget (fixed bottom-right) competing with purchase focus

Sources: screenshots/ (desktop-fold/full, mobile-fold/full), designlang/ (design-tokens.json, design-language.md, intent.json, voice.json, visual-dna.json, motion-tokens.json).
