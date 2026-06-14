---
industry: AI wearable / humanware tech
style: scientific restraint, monochrome-plus-one
source: https://augen.pro
analyzed: 2026-06-12
---

# Augen — design analysis

## Overall direction

Augen operates as a precision-instrument brand, not a consumer-tech brand. The aesthetic stance is white-lab silence broken in exactly two places: one photograph (the head) and one hue (cobalt #0071E3). Everything else — copy, layout, the tiny pills, the section labels — is drained of chromatic noise so that when the blue appears it reads as empirical evidence, not decoration. The lowercase wordmark "augen" and the tagline "Beyond Humanware." are set at near-equivalent weights, refusing the usual hero-headline power move; the result is confidence rather than announcement. The scientific-notation pill system ("A¹ Sense", "B² Eye", "A³ Neuro") signals a formal catalog taxonomy — the site is performing a product classification system, not a marketing brochure. That combination of laboratory restraint and the single-charge blue makes the brand feel like it exists in a near-future where wearable AI has acquired the institutional gravity of medical devices.

## Hero

**Desktop (desktop-fold.png):** The hero is a near-full-viewport white field with a dark-brown head in right-of-center profile, rendered with a vignette fade: the subject dissolves into the white ground at neck and crown with zero hard masking edge. The ambient lighting on the head is dark enough that figure-ground separation is atmospheric, not illustrative — it reads as a study rather than a product photo. Bottom-left anchor holds three elements stacked at low visual weight: "augen" (wordmark, ~16px, weight 350), "Beyond Humanware." (~27px, weight 350, sentence-case — not title case), then the row of three notation pills. A top-center navigation bar floats as a light-gray pill container with five links. The scroll indicator (a small downward arrow in a micro-pill) sits bottom-left.

**The notation pills** are the hero's CTA mechanism. Three pills — "A¹ Sense", "B² Eye", "A³ Neuro" — rendered with a thin #0071E3 border, #0071E3 text, and a transparent fill. The superscript (¹, ², ³) is the critical move: it positions each product as a lineage/series entry in a formal notation system. The blue border + blue text on white means these pills simultaneously serve as navigation and as visual proof that blue is reserved for interactive/product elements. No traditional button-CTA is present in the hero.

**Mobile (mobile-fold.png):** Layout inverts: the wordmark and "Beyond Humanware." move to center-top, the three pills follow immediately below in a centered row, and the head image fills the lower ~55% of the viewport from a lower vantage angle. The type is centered vs. the desktop's left-anchored approach. The head bleeds into the bottom of the viewport rather than fading laterally, making the mobile fold feel more intimate and portrait-oriented.

## Navigation

**Desktop:** A floating pill-shaped nav bar centered at page top. Background ~#F2F2F4 (surface token), no visible border. Links: Wearable, Neural, Programs, Updates, Search. The wordmark asterisk/star glyph sits left of the links inside the same pill. This is a contained-nav pattern: the nav pill is ~40–45% of viewport width, which keeps it from owning the top of the hero and lets white space breathe above and around it.

**Mobile:** The navigation pill does not appear on the mobile fold. The mobile-full view shows no visible hamburger on the scrolled view — entry routes through the three notation pills in the hero rather than a traditional nav.

## Typography system

**Single typeface throughout:** PP Neue Montreal (Pangram Pangram Foundry), used at weight 350 (light-regular) as the universal setting. There is no bold, no italic, no serif counterpoint. Contrast within the type system is achieved exclusively through **size**, not weight — weight 350 is held constant from 38px headings down to 10px micro-labels.

**Scale logic:** Steeply compressed — 186.667px (display, the "Invisible Approach" moment) → 38px → 27px (covers many heading/body slots) → 20px → 18px → 16px → 14px → 13.333px → 12px → 10px. The 27px level covering several slots means most page content lives at a single medium size — section hierarchy comes from spatial position, color, and notation labels, not typographic weight graduation.

**The "Invisible Approach" moment:** The large blue text mid-page is a serif display face (visual estimate) — the only typeface departure on the page, a single headline in #0071E3 with a product device sitting over the letters. It works because it is immediately flanked by all-Neue-Montreal surrounds.

**Notation label voice:** Section identifiers ("Breakthrough", "Our Mission", "For Vision") are set in PP Neue Montreal at ~12–14px, weight 350, in #5E5E5E, left-aligned in a narrow label column — functioning as margin notes / catalog section headings.

## Color usage

Four functional roles, one hue:

1. **White (#FFFFFF / near-white):** Dominant ground (~55% of page area).
2. **Light gray (#F2F2F4):** Secondary ground for "Breakthrough" and the "Scientific Evidence" pre-section. A one-stop-light section division — detectable only on close reading, which is the intent (~20%).
3. **Near-black (#0F1012):** Two dark sections (product-features block, "New Method"). Function as visual rest — temperature drops, white type reverses out, eye resets before the next light section (~15%).
4. **Electric cobalt (#0071E3):** Deployed in exactly three roles — notation pill borders/text, an inline emphasis link in body copy, and the full-bleed "Scientific Evidence" panel background. On dark sections, cobalt appears as highlighted pill borders. The Scientific Evidence panel is peak saturation — an entire section at #0071E3 with white reversed type. No other hue appears anywhere.

**The discipline:** blue is never decorative. Every cobalt instance is either a category marker (pills), an emphasis on a claim (inline link), or a section that is evidence-backed. The monotone restriction means the blue carries information weight.

## Spacing & rhythm

**Section rhythm (desktop-full):** Backgrounds alternate — white (hero) → light gray → near-black → white → near-black → full cobalt → light gray → near-black (footer). This ABACABAD choreography prevents any two same-value panels from touching; the eye crosses a contrast boundary at each scroll step.

**Internal density:** Sections are low-density by intent. The dark product-features section shows three items in a wide three-column layout at 27px, weight 350, with large white space — each item a 4–6 word phrase. Data-card thinking applied to mission statements: assertions displayed like spec-sheet line items.

**Mobile:** Section density is higher (three-column collapses to stacked). The "Invisible Approach" headline maintains its very large size on mobile — nearly full-bleed type with the device image overlapping the letterforms; the overlap is preserved (designed to be responsive, not cropped).

## Motion

The fold shows a small downward-arrow scroll indicator in a micro-pill. The "Discover the future in every update" banner above the hero appears to be a ticker/auto-advancing band. Beyond these, no heavy scroll-triggered animation is evidenced at the screenshot stage. The easing personality suggested is slow-decay, long-duration — consistent with the restraint. No parallax hero layers, no particle systems. Section entrances, if any, are likely opacity/translate-Y fades.

## Footer & secondary sections

**Footer:** Near-black (#0F1012). Left: "augen" wordmark + asterisk icon. Center: "Pages" label with links (A¹ Sense, B² Eye, A³ Neuro, Programs, Updates). Right: "Follow" with LinkedIn, X. The notation product names appear as plain text without pill styling — confirming the blue-pill treatment is a hero/navigation-only device.

**"Scientific Evidence" panel:** Full-bleed #0071E3 with a superscript section indicator "10" (notation extends to page architecture), white heading, short descriptor, and a "Learn More" CTA — the only button-style CTA on the page, staged inside the only fully saturated panel. Evidence earns the color.

## Scientific notation system — detailed inventory

Three layers:
- **Product series codes:** "A¹ Sense", "B² Eye", "A³ Neuro" — letter prefix (product line) + superscript integer + plain-English name. Pill components, thin cobalt border, cobalt text, `border-radius: 9999px`. Reads first as a code (A¹), second as the product (Sense) — two-register labeling mimicking chemical/anatomical nomenclature.
- **Technology domain badges:** "Phy¹", "ICT²", "ABC³" — same pill format, abbreviations. Mirror scientific-journal notation; claim peer-reviewed taxonomy without stating it.
- **Section numbering:** The "Scientific Evidence" panel carries a superscript "10" — the site is organized like a numbered specification document, not a marketing scroll.

**Why it works for precision/criterion:** the format looks like a WHO technical brief or IEEE standard, not a pitch deck; and it forces specificity — "A¹ Sense" implies a model number, a series, a technical identity. With the cobalt-only restriction, the pills are both navigation and brand language at once.

## Stealable decisions

- **Reserve a single hue for a single epistemic role.** Cobalt #0071E3 appears only where something is classified (pills), linked/evidenced (inline body text), or proven (the full-bleed Evidence panel). Zero decorative use — when the color appears, it means something.

- **Superscript catalog notation as the navigation system.** Labeling products with alphanumeric codes (letter + superscript integer + name) instead of standard CTAs transforms navigation into a classification system. Pill + thin colored border + superscript = a component that reads simultaneously as UI and scientific vocabulary. Transferable to any brand where authority and precision are core.

- **A single alternating-background rhythm instead of card grids.** White → light gray → near-black → full cobalt — no cards, just full-width tonal shifts. Each section change is a contrast event. Cheaper than a card system, cleaner scroll pacing.

- **Monochrome fade-into-ground portraiture instead of product renders.** The head dissolves into the white background with no masking edge (dark subject, overexposed ground). Reads as art photography, elevating a wearable above gadget aesthetics. Mechanism: match the lightest image tones to the page background so the fade is optical, not digital.

- **Hold typeface weight constant; let size alone carry hierarchy.** PP Neue Montreal weight 350 from 27px headings to 12px labels. Document-like uniformity reinforcing the laboratory voice, avoiding weight-contrast noise in a system already working with light/dark alternation.

- **The full-bleed color panel as earned evidence, not decoration.** One section — the one making a scientific claim — gets the full cobalt treatment. The impact of that panel is bought entirely by the restraint surrounding it.
