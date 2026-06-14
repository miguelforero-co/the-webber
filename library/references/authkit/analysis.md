---
industry: developer auth / identity infrastructure
style: dark precision, product-UI as hero, restrained violet
source: https://www.authkit.com/
analyzed: 2026-06-12
---

# AuthKit — design analysis

## Overall direction

AuthKit earns its dark treatment by grounding every decision in the product itself: the hero IS the login card, not an illustration of it, so the darkness reads as environment rather than decoration. The ground is a deep desaturated blue-black — visually closer to `#0D0F1A` than pure `#0A0A0A` — which gives the space an atmospheric quality without the flat-void feeling of generic AI-SaaS backgrounds. Accent use is austere: a single violet (`#663AF3`) appears almost nowhere in the first viewport, which means when it does appear (a button fill in the floating card) it lands with genuine weight. The secondary blue (`#027DEA`) stays even more restrained, surfacing only as a link-level signal. The result reads as craft confidence — an opinionated product that doesn't need saturated gradients to explain itself.

## Hero

**Desktop (desktop-fold.png):** A centred layout with a tight three-level hierarchy. At top: the word "Introducing" in small all-caps tracking-wide label treatment. Then "AuthKit" in Aeonik Pro at ~72–80px (visual estimate, a hero override above the 48px token), weight 500, near-white `#F0F4FF`. Below, a single-line descriptor in Untitled Sans at ~20px, mid-grey, creating a sharp luminosity drop. Below the type, the product UI floats: two or three overlapping login-card instances rendered with a subtle 3D tilt/perspective offset — stacked and slightly rotated on the z-axis, not flat. The foreground card is sharpest (full "Sign in to SuperApp" form); background cards ghost into near-opacity. The cards use a dark surface (`#10131D` range) with very thin `rgba(186,215,247,0.12)` inset borders and a barely-perceptible blue-tinted ambient glow (box-shadow `rgba(186,207,247,0.32) 0 0 6px`). The glow radiates from behind the stack but is cool-white, not purple — the key mechanism that avoids the "purple vibe-code glow" tell. The CTA "Get started" sits in the nav, not the hero body — no below-fold CTA, which makes the product card feel like the primary action.

**Mobile (mobile-fold.png):** Hierarchy collapses gracefully. "Introducing" survives. "AuthKit" drops to ~56–60px, same weight and near-white. The floating card composition is replaced by a single card, straight-on (no 3D rotation), centred and nearly full-width — the correct mobile decision, since the perspective stack would be illegible at 390px. Nav shows WorkOS wordmark left, diamond mark centre, "Get started" right — three-element bar, no hamburger.

## Navigation

A three-column fixed nav: WorkOS text logo (left), central diamond mark (centre), "Get started" pill CTA (right). No complex dropdown — single-product marketing page. The "Get started" pill uses a thin-bordered light treatment on dark, NOT the filled violet — reserving the violet fill for the in-product button inside the hero card. Nav CTA = ghost/border, product CTA = filled. Intentional, legible hierarchy.

## Typography system

Two faces, divided by function:

**Aeonik Pro** — display/heading. 44–48px tokens, weight 500, line-height 1.16–1.17. Geometric terminals, slightly squared circles — technical without cold. The hero "AuthKit" is a larger override (~72px+).

**Untitled Sans** — body, UI, label. 12–24px, weight 400–700. At 16px/500 handles nav labels; at 14px/400 with airy line-height handles running body on dark.

**dotDigital** — a third face at 15px with `tnum` (tabular numerals), used exclusively inside the product-UI cards for data/number display — a terminal-adjacent face signalling "real system data" without full-monospace harshness. The third face earns its presence by being confined to a single semantic role.

Contrast comes from luminosity, not weight heroics — near-white headline → mid-grey subhead → dimmer body. Aeonik Pro 500 carries all display work.

## Color usage

**Ground:** deep navy-black, warmer/bluer than neutral dark grey — likely `#0C0E1A`–`#0E1020`. The blue-black prevents the oppressive flatness of `#0A0A0A` while staying dark enough for full contrast. This is the primary mechanism separating it from generic AI-SaaS dark.

**Violet accent (`#663AF3`):** exactly one place in the first viewport — the filled "Continue" button inside the login card. Nowhere in headline or nav. The extreme restraint keeps it a signal, not ambient. A purple-tinted card variant lower on the page is explicitly a customisation demo, not the site's own palette.

**Secondary blue (`#027DEA`):** link-level only ("Sign up" text link). Never a fill at viewport scale.

**Card surfaces:** slightly lighter dark (`#141826` range) with `rgba(186,215,247,0.12)` inset borders — an almost-invisible cool-white border. The ambient glow uses the same blue-shifted rgba, so the halo reads cool/atmospheric, not purple bloom.

**Text:** near-white `#E8EEFF` primary, mid-grey `#6B7A99` secondary, dimmer `#3A4560` tertiary inside cards — three luminosity steps on one dark ground.

## Spacing & rhythm

8px base for component internals. At section level, generous vertical breathing — hero to first feature ~120–160px; darkness needs room to register as intentional. The auth-provider icon strip floats with tight horizontal spacing and generous vertical padding. The "Your brand. Your style." section compresses horizontally into a contained dark panel with two card demos — a denser zone contrasting the open hero.

## Motion

Inferred: the hero card stack suggests scroll-parallax or entrance animation (the depth composition only pays off if cards float independently). "Introducing" reads as a fade-up trigger. The ambient glow behind the stack reads as a subtle low-frequency pulse or scroll-anchored radial — slow, nearly imperceptible light motion, the correct approach for dark premium (aliveness without seizure-palette flashing). No hard easing values from screenshots.

## Footer & secondary sections

A feature section built around an icon-grid of OAuth/provider logos at low contrast — a "whisper section" the eye skims, conveying broad compatibility without competing with the hero. The brand-customisation section splits a login-card demo against style controls — the one place violet and a warm purple appear together as theme options. Footer is minimal dark-on-dark, no heavy borders.

## What makes this dark feel premium, not templated

1. **Ground value is navy-black, not neutral black** (`#0C0E1A` range) — reads as designed environment, not "default dark mode."
2. **The glow is cool white, not purple** — `rgba(186,207,247,0.32)` vs the generic `rgba(139,92,246,0.4)`. Atmospheric, not neon.
3. **The violet accent is withheld until it matters** — one button fill in the whole hero.
4. **The product IS the imagery** — no separate illustration/photo. Eliminates illustration slop, reads as product confidence.
5. **Three-face type system with strict role segregation** — Aeonik / Untitled Sans / dotDigital. The data face confined to one role is the tell of a real system.

## Stealable decisions

- **Reserve the primary accent for exactly one element in the first viewport.** One violet button fill; everything else dark surface + near-white text. The accent feels like a decision, not a fill bucket.
- **Make the dark ground blue-black, not neutral black** (`#0C0E1A`–`#0E1020`). Avoid pure `#000000` and warm-grey `#111111`.
- **Use cool-white (blue-tinted rgba) for all glows and borders on dark.** Replacing purple-glow with `rgba(186,207,247,x)` is the single most effective move to escape the vibe-code dark look — light reads as blue-sky ambient, not LED underglow.
- **Float the product UI as the hero centrepiece with a z-axis perspective offset.** Stacking instances at slight rotation creates depth with no illustration work. Collapse to single straight-on card on mobile.
- **Use a third typeface confined to a single semantic role (data/terminal).** Signals system depth without polluting the main pairing.
- **Omit a hero-body CTA; put the CTA in the nav.** Forces the eye to sit with the product — reads as confidence, not hard sell. (Note: our client's brief requires a strong book-a-demo CTA, so adapt rather than copy this omission.)
