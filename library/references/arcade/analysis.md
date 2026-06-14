---
industry: AI product-demo / interactive-demo builder
style: soft gradient field, rounded utility
source: https://arcade.software
analyzed: 2026-06-12
---

# Arcade — design analysis

## Overall direction

Arcade positions itself as the accessible, no-code alternative to custom demo production, and the visual language enforces that promise. The dominant move is a white-ground site bathed in a large radial blue gradient that fades from saturated cobalt (center-bottom of the hero) to near-white by mid-page — atmosphere without darkness, warmth without pastels. This is the deliberate counter-argument to dark-lab AI aesthetics: the brand says "fast, bright, human" rather than "powerful, mysterious, enterprise." Inter throughout at optical sizes keeps it SaaS-legible rather than editorial. The single dark interruption — a near-black navy section for integrations — is held for maximum contrast value and deployed exactly once, which is what makes it work.

## Hero

**Desktop (desktop-fold.png):** The hero is fully centered, both text block and CTA. Headline reads "Your product story, built by AI in minutes." at 48px / weight 600 / line-height 1.08, sitting on the blue gradient field. Below it, a short subhead at 20px/400 weight delivers three punchy "no X" clauses. The CTA mechanism is a pill-shaped URL input field — white background, rounded full on the right-side submit button (solid blue #2142E7 circle with arrow icon), and a small toggle above it letting users switch between "Demo" and "Video" output modes. This toggle is pill-shaped with a soft shadow, icons plus labels, and sits between headline and input — it is the product's value proposition compressed into a single widget. Below the input, a secondary "Try with your website!" link with a left-hook arrow icon functions as social proof activation rather than navigation. The gradient bleeds off the bottom fold edge so there is no visible "end."

**Why the centered hero works here:** Centered heroes become slop when they have no focal object. Here the focal object IS the input field — a single interactive element that demonstrates the product in the act of using it. The centering places the URL input directly in the user's eye-line after reading the headline, making it the natural next action. The mode-toggle tab above the input also gives the centered block a vertical rhythm that prevents it from feeling flat.

**Mobile (mobile-fold.png):** The headline scales up to approximately 36–40px at full viewport width, breaking across three lines — notably heavier and larger in proportion than desktop. The gradient field deepens: on mobile the blue is richer and occupies more of the visible fold. The "Demo / Video" toggle and the URL input stack vertically wider (full-width minus ~16px margins). The submit button becomes a large blue circle with an upward arrow — finger-tappable at ~44px. Nav collapses to hamburger top-right; logo and hamburger are the only nav elements. Social proof ("30k companies") appears below the fold on a white card.

## Navigation

Desktop: a slim white top bar, lightly separated from the gradient hero by its own white ground. Left: "ARCADE" wordmark in small-caps weight with a logomark. Center: five text links — Product, Solutions, Resources, Enterprise, Pricing — in Inter 14px/500. Right: "Talk to sales" ghost link + "Sign up for free" filled button in #2142E7, rounded-lg (12px). The bar is minimal enough to functionally disappear against the white-before-gradient surface.

Mobile: wordmark left, hamburger right. No visible links. Full-width gradient hero immediately below; the input field takes over as the primary action surface.

## Typography system

Single face: Inter. The scale in practice:
- Hero headline: 48px / weight 600 / lh 1.08 — the only large display copy on the page
- Section headlines: 36px / weight 500 / lh 1.17 — feature section headings
- Sub-section heads: 32px / weight 500 and 24px / weight 500 — card-level and secondary titles
- Body / subhead: 20px / weight 400 / lh 1.4 — the main readable copy tier
- UI / labels / nav: 16px / weight 400–600 and 14px / weight 500–600

Contrast comes entirely from weight and size. The jump from 48px/600 to 20px/400 for the hero subhead is a 2.4× scale step with a simultaneous weight drop from semibold to regular — that gap is where the hierarchy lives. No italic, no display alternative, no serif. The system is deliberately utilitarian: Inter's neutrality becomes an asset because the gradient and UI components carry the personality.

## Color usage

- `#2142E7` (primary blue): Reserved for exactly three functions — the URL input submit button, the "Sign up for free" nav CTA, and the deep end of the hero gradient. Every blue element reads as interactive or directional.
- `#FFFFFF`: Ground. The body of the page below the gradient hero is pure white. Feature sections sit on white with no fills, which makes content cards and product screenshots visually float.
- `#111827` (near-black): Body text, nav text, all labels.
- `#4B5563` (surface/gray): Subheads, secondary labels — a mid-tone reading tier without a new color.
- The hero gradient is not a named token — it reads visually as a radial expansion from ~`#2142E7` at center-bottom out to icy near-white (~`#E0EEFF`) at the top corners. No hard edge; it dissolves into the white body, which is how the hero merges seamlessly with the white sections below.
- One dark navy section (~60–65% down): background ~`#0D1B40` (visual estimate), used exclusively for "Integrated with the tools you rely on." Colorful integration logos pop against this dark ground and create a visual break without a different layout language.

## Spacing & rhythm

The 8px base grid is applied tightly within components but section-level spacing reads as ~80–120px vertical padding between major sections. This creates a two-speed rhythm: component density is high (cards, stats, logos packed), section breaks are wide.

Feature sections alternate: text-left / screenshot-right, then text-right / screenshot-left — standard alternating layout executed on pure white so neither column feels constrained. The single dark navy band breaks the alternation and announces itself as a different zone. After it, the metrics/social-proof section returns to white, and pricing uses a card grid on white.

On mobile the alternating layout collapses to stacked — image above text — with consistent full-width padding. The dark integrations band maintains its visual weight and still functions as the single contrast break.

## Motion

Not directly observable from static screenshots. Expected: (1) the blue submit button likely has a hover/focus pulse; (2) product screenshots in feature sections are almost certainly embedded live Arcade demos (the product is a demo builder — it would be incoherent not to show its own output running); (3) the gradient may have a slow breathe or float animation. From the screenshots alone: no scroll-triggered layout shifts or parallax — a calm, low-motion frame where motion is concentrated in the product embeds, not the layout.

## Footer & secondary sections

- Metrics band: large bold numerals ("9+", "70%", "65%", "5+") at ~32–36px weight 600, labeled in 14–16px secondary text, on white. The heavy numerics create a visual drumbeat without color — the numbers ARE the graphic.
- Logo strip: customer brand marks in uniform gray — grayscale eliminates logo-brand color competition while preserving recognition. Reads as a unified texture, not a logo salad.
- Pricing: three-tier card grid on white. The recommended tier card uses a solid `#2142E7` blue background — the only full blue card surface on the page, immediately readable as "this one" without a badge.
- Footer: dark/near-black background with multi-column links, logo, social icons. The dark footer echoes the integrations band and provides bookend symmetry.

## Stealable decisions

- **Gradient-as-atmosphere, not gradient-as-decoration**: The hero gradient is a single radial wash from brand blue to white with no visible boundary — it dissolves into the white body at the same value, making the atmospheric zone feel infinite rather than boxed. Mechanism: match the gradient's lightest edge to the page background so the effect reads as depth, not a contained colored header.

- **One dark band, one time**: A single near-black section on an all-white page creates maximum contrast precisely because nothing else is dark. Deploying one chromatic rupture is structurally stronger than alternating light/dark throughout.

- **The inline input as the hero CTA**: Instead of a button saying "Start free trial," the primary CTA is a URL field that starts the product. "Try with your website!" converts the action from a commitment into a preview. Transferable: any product that ingests user content should consider making the input itself the hero CTA.

- **Context-setter above the input, not beside it**: The "Demo / Video" mode toggle sits one tier above the URL field, establishing what the input will produce before the user types. Pre-frames the action and reduces hesitation.

- **Weight-only hierarchy in a single typeface**: 48px/600 → 20px/400 in Inter, no typeface changes. The 2.4× scale drop paired with a semibold-to-regular weight shift registers as full hierarchy.

- **Grayscale logo strips**: All customer logos in a single mid-gray tone — eliminates visual noise while preserving name-recognition signal.
