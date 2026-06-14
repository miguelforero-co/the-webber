---
industry: specialty coffee, e-commerce
style: origin-first photographic, direct-trade editorial
source: https://www.devocion.com
analyzed: 2026-06-11
extraction: designlang (dembrandt failed → multimodal fallback)
---

# Devoción — design analysis

## Overall direction

Devoción's entire aesthetic argument is speed of supply chain made visible. The site opens with a hand picking red coffee cherries — not a cup, not a cafe, not a roasting drum — and the headline "FROM ORIGIN TO YOUR CUP AS FAST AS 10 DAYS" lands on top of that image. The brand is making the farm the product. Every design decision reinforces this: the typography is bold, uppercase, condensed (LydiaBoldCondensed as heading face), which reads as urgency-authority rather than luxury warmth. The color system is almost entirely black-and-white with one aggressive accent — `#ffcf2b` saturated amber-yellow — used exclusively for CTAs, banners, and high-contrast sections, giving the site the feel of a newsstand rather than a boutique. The Shopify-native e-commerce layer is unambiguously visible: product cards, variant pickers, "Add to cart" dominant CTA. The design stance is: premium product, commodity-transparent pricing, no mystification about process — the origin story IS the luxury signal.

Source: desktop-fold.png, desktop-full.png, devocion-DESIGN.md, devocion-intent.json.

## Palette

| Role | Hex | Deployment |
|---|---|---|
| Primary accent | `#ffcf2b` | CTAs (background), promo bar, section backgrounds, star ratings — 168 uses |
| Black | `#000000` | Nav background, hero overlay base, body text, selected variant swatch — 4,870 uses (dominant) |
| White | `#ffffff` | Page background, cards, reverse text — 1,879 uses |
| Mid-gray | `#999999` | Secondary text — 489 uses |
| Dark-gray | `#666666` | Supporting text — 271 uses |
| Off-white | `#f7f5f0` | Warm card/section background — sparse, subtle separation |
| Near-black | `#2c2c2c` | Secondary text on light — 63 uses |

**Mechanism:** functionally monochrome with one bright accent; black dominates the accent ~29:1, so `#ffcf2b` fires with no chromatic competition. The one gradient — `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.8), rgba(0,0,0,0.4), rgba(0,0,0,0))` — sits bottom-to-top over hero photos for white-text legibility. Source: devocion-gradients.json, desktop-fold.png.

## Typography system

| Face | Role | Uses |
|---|---|---|
| ElementaPro | Body, nav, product meta, buttons | 2,034 |
| Courier New | Accent editorial text (process copy, labels) | 1,173 |
| LydiaBoldCondensed | H1–H4 display headings | 549 |

- All headings `uppercase` via CSS custom props (`--font-h1--case: uppercase` … h4); body sentence case.
- Scale: 65.8/48/40/36/32/28/24px headings (all weight 400), 14px body (lh 19.6).
- Three-way contrast: condensed display (urgency) vs geometric sans (UI) vs typewriter slab (artisan-process authority). Weight is almost exclusively 400 (3,671 uses) — contrast from face changes and size, never weight.

Source: devocion-design-language.md, devocion-design-tokens.json, desktop-fold.png.

## Layout system

- Grid: 43 grid vs 719 flex containers; primary template `40px 1200px 40px`.
- Columns: 3-col (21×, product grids), 2-col (8×, split editorial), 1-col (13×, hero/testimonials).
- Spacing scale: 1→28→35→40→46→60→70→80→95→108→124→192→238px (the 108→192 jump gives sections cinematic height).
- Section heights: 15rem/25rem/35rem vars; hero `100vh`.
- Desktop rhythm: 100vh hero → product table → 3-col grid → editorial bands → founder video block → newsletter → footer; yellow full-width bands break the white baseline.
- Mobile: single column; hero type stays large (weight preserved); CTA ~80% width; hamburger nav.
- Radius: essentially 0px everywhere (rare 48/100px pills).

Source: devocion-design-language.md, mobile-fold.png, mobile-full.png.

## Imagery strategy

Farm-level photography dominates: cherries at harvest, hands on plants, canopy — no cafe lifestyle in the hero. Hero is full-bleed 100vh, deliberately unprocessed-looking (high saturation, natural light) with the bottom-up gradient. Product shots are clean, straight-on, on white or `#f7f5f0`. Founder portrait band (Steven Sutton) mid-page on dark background — trust device after product proof. Source: devocion-visual-dna.json, desktop-fold/full.png.

## Navigation

Black static bar; above it a `#ffcf2b` promo strip (free-shipping offer, 14px). Desktop: logotype left (LydiaBoldCondensed), 5 items centered (SHOP, SUBSCRIBE, OUR CAFÉS, OUR DIFFERENCE, WHOLESALE), "FIND YOUR FLAVOR PROFILE" yellow button + account/cart right. Mobile: hamburger / wordmark / cart. ~70px total stack. Source: desktop-fold.png, mobile-fold.png, devocion-intent.json.

## Motion language (designlang, REAL values)

- Durations: xs 100ms / sm 200ms / md 300ms (baseline) / lg 500ms.
- Easings: `ease` dominant (184 uses); `cubic-bezier(0.25,0.46,0.45,0.94)` hover ease-out (5); `cubic-bezier(0.4,0,0.2,1)` slideshow (4); `cubic-bezier(0.34,1.56,0.64,1)` spring overshoot for `.mo-pop` (1); `--ease-out-cubic (0.33,1,0.68,1)`; `--ease-out-quad (0.32,0.72,0,1)`.
- Keyframes: fadeInUp (10px), slide-up (16px), scale-in (0.96→1), pop (0.9→1.03→1 spring), grow (1→1.2→1 pulse).
- Meta-feel "springy", `scrollLinked: true`.
- What does NOT move: nav, prices, body text. Motion gated to image reveals, drawer slides, CTA hover lift (4px + scale 1.03, .25s ease-out). Card hover: rgba(0,0,0,0.05) barely-there darkening.

Source: devocion-motion-tokens.json, devocion-motion.css.

## Voice and copy register

Friendly, direct, declarative — facts not moods. Headings UPPERCASE. CTA verbs: "add" (24, all add-to-cart), "visit" (6), "shop" (2), "explore" (2). Sample headings: "FROM ORIGIN TO YOUR CUP AS FAST AS 10 DAYS" (quantified freshness) · "FIND YOUR FLAVOR PROFILE" · "FOLLOW THE JOURNEY FROM FARM TO CUP" · "WILLIAMSBURG, BROOKLYN" (geography as credibility). No adjectives without nouns — they say "as fast as 10 days", not "extraordinary". Source: devocion-voice.json, devocion-intent.json.

## Per-section patterns worth stealing

### Hero
100vh full-bleed harvest photograph; condensed ALL-CAPS white headline (~48–65px, weight 400), two lines; single `#ffcf2b` zero-radius CTA, left-aligned in the text block. The photo does the differentiation before any word is read; the headline quantifies what you just saw; the yellow CTA is the first chromatic signal on the page. Mobile: same crop, headline stacks to 3 lines (~40px), CTA ~80% width, bottom-left anchored.

### Origin storytelling
Chapter structure alternating proof modes: product commerce (buy) → process explainer on yellow band with 3 small icons → press logos strip → dark geographic band ("WILLIAMSBURG, BROOKLYN") → supply-chain journey. Each chapter changes background (white → yellow → white → dark → white).

### Product cards / PDP
Square-ish image on white/`#f7f5f0`; name ElementaPro 18px/600; price 12px muted rgba(0,0,0,0.52); "ADD TO CART" in `#ffcf2b`, radius 0; variant picker 1px `rgb(230,230,230)` border, radius 0. **Selected variant state = black fill + white text (inverted, not colored)** — keeps yellow reserved for CTAs only. Flat, no shadows.

### Founder / narrative band
Dark band with large founder portrait + signature, placed after the product grid, before newsletter — commerce first, then human face, then re-entry to commerce.

### Footer
White multi-column (SHOP/LEARN/SUPPORT), 14px, B-Corp certification marks, ~382px tall.

## Stealable decisions (for La Pepita)

1. **Quantify the origin claim in the hero headline** — estate name, altitude, harvest as numbers/facts, not adjectives.
2. **Single chromatic accent reserved for commerce CTAs only** — La Pepita's gold could operate identically: never decorative, always actionable.
3. **Farm photograph at 100vh before any product shot** — place first, product second; category established in one second.
4. **Condensed ALL-CAPS display at weight 400** — density without bold; urgency-authority on dark imagery.
5. **Alternating section backgrounds as chapter markers** (white → accent → white → dark → white) — zero extra imagery cost.
6. **Flavor/preference quiz as top-level nav item** — adapt to grind/brew guided flow for undecided browsers.
7. **The multi-stop bottom-up gradient (0.9 → 0.8 → 0.4 → 0)** — lets full-bleed photography carry legible text without a harsh vignette.

## What NOT to take

- **Universal border-radius 0px** — editorial severity reads corporate for a warm mythic brand; small radii (4–8px) preserve warmth.
- **Near-monochrome surfaces** — works because Devoción's photos carry all warmth; La Pepita's gold/blue needs surfaces with atmospheric weight for the cinematic register.
- **Courier New as artisan accent** — right instinct, dated face; find a current monospace/typewriter.
- **Promo bar above nav** — commerce-first signal that breaks a cinematic homepage entry; route to cart/checkout pages only.
- **"Add to cart" repeated page-wide** — with one flagship, narrative CTAs carry the scroll; add-to-cart belongs once, on the PDP.

Sources: designlang/ (devocion-design-language.md, design-tokens, motion-tokens, motion.css, voice.json, intent.json, visual-dna.json, gradients.json), screenshots/ (desktop-fold/full, mobile-fold/full).
