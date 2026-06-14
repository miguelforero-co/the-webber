---
industry: food & beverage DTC / premium pantry e-commerce
style: packaging-forward editorial, warm product-photo
source: https://brightland.co
analyzed: 2026-06-11
extraction: designlang (dembrandt failed → multimodal fallback)
---

# Brightland — analysis

## Design DNA

Every design decision points outward from the product packaging: the bottle IS the brand. Warm California sunshine palette as a setting for glass bottles; product fills ~60% of the hero with copy as the minority column. Single typeface for all UI with a display accent reserved for two high-emotion moments.

## Palette

- `#f6be00` yellow — 10 element uses but large visual area (quiz/promo register)
- `#0061a0` blue — 30 uses, CTA buttons ONLY (purchase register)
- `#1b1b1b` near-black — 8,849 uses (text)
- `#ffffff` white (structural bg) · `#f5f3ec` cream (editorial sections) · `#f2f2f2` light gray (footer/inputs) · `#f2d4d7` blush (testimonials)
- Color grammar: yellow = discovery/promo · blue = purchase · cream = content · white = structure

## Typography

- **CircularXXWeb** 400/450/700/900 — workhorse, 4,680 uses (weights: 400×3080, 450×1565, 700×332)
- **Advercase** display — 2 uses, discount moments only
- Scale: hero 50px/400/lh65 · section 40px/700 · product heading 32px/700 · product name 20px/450 · price 18px/700 · body/nav 15px/700
- Legacy fonts present but zero active use

## Layout

- Hero: 40/60 text-to-image split; sticky 55px white nav with centered wordmark (13px caps), links split around it; 30px announcement bar above
- Base unit 4px; section outer 40px; product gap 32px; gutter 20px; max-width 1800px
- Section rhythm alternates product-dense (tight ~28px) and testimonial-open (generous)
- Background tonal stepping (white → cream → gray) marks register changes without borders
- Footer ~941px: link grid + newsletter + trust strip above ("Loved by 600,000+ / Free Shipping / Beautifully Packaged / California-Grown"); founder section (photo + signature) placed two-thirds down, AFTER purchase intent established; press marquee above footer

## Motion (designlang, REAL values)

- Durations: 100ms xs / 200ms sm / 300ms md; easing: `ease` keyword (397 uses)
- transform 0.4s card-hover scale · opacity 0.2s fades · background 0.25s button hover
- Keyframes: marquee-scroll (press strip), pulse (skeletons). Scroll-linked: yes. No parallax.

## Voice

Sunny, declarative product romance ("Summer Flavor, Bottled.") — NOT La Pepita's register.

## Per-section patterns worth stealing (for La Pepita)

1. Product ~60% of hero, copy minority column — packaging-led conviction
2. Two-color CTA grammar: warm accent for browse/discovery, one cool color exclusively for purchase
3. Quiz/preference capture as brand-value articulation (adapt to grind/brew preference)
4. Background tonal stepping for section rhythm without dividers
5. Founder/origin narrative placed after purchase intent, not at top
6. Trust strip pattern above footer

## What NOT to take

- Sunny California register and `#f6be00` lemon yellow (use warmer amber-deep for Colombian highland)
- Popup hero interrupt (destroys narrative open for a new brand)
- Single-typeface system (La Pepita's origin story needs a second, serif/display register)
- Shopify theme debt (1,866 `!important` rules, 88% unused CSS)

Sources: screenshots/, designlang/ (design-tokens.json, design-language.md, motion presets).
