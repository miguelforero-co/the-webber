---
project: cafe-morena
direction: Etiqueta de cosecha
approved: 2026-06-11 (checkpoint 2 delegated — synthetic test run)
---

## Stance

A harvest-crate label come alive as a webpage. The illustrated world IS the brand: flat riso inks on cream paper, brave color, naive-confident shapes. The page is loud and joyful where taller-vega was hushed — but never corporate, never cute. The one unforgettable move: the hero is a full illustrated hillside with the wordmark planted in it like a crate stamp.

## Palette

| Role | Hex | Source |
|---|---|---|
| cream (ground) | #F5E9D0 | style.json ink; warmer/deeper than onyx's #FBFAF3 (analyzed) — crate-label paper, not gallery paper |
| leaf (primary ink) | #1E4D2B | style.json |
| tomato (action ink) | #E0452B | style.json — the ONLY action color: CTAs, links, prices |
| cacao (text ink) | #3E2A1E | style.json brown deepened for AA body text |
| ripe yellow (sparing) | #F2A93B | style.json — backgrounds of single emphasis moments only |

**Dominance strategy:** cream everywhere; leaf for structure and large stamps; tomato exclusively for action (onyx lesson inverted: they have no accent — we commit to ONE); yellow appears max twice per page.

## Typography

- **Display: Bricolage Grotesque** (Google Fonts) — warm, characterful grotesque with crate-stamp energy at heavy weights; verified active editorial use. Used big and unapologetic (the anti-taller-vega).
- **Body: Epilogue** (Google Fonts) — clean and warm, stays out of the illustrations' way.
- **Scale: 16 / 19 / 28 / 44 / clamp(56-104) hero stamp.** Display moments allowed throughout (onyx's extreme-contrast lesson) — line-height 1.05 display, 1.55 body.

## Grid & spacing

Container 1180px. Emblem logic: centered compositions, generous cream margins (style.json). Spacing 8/16/28/48/80/120. Sections alternate cream ↔ leaf-ink full panels (onyx's cinematic black-panel cut, in green) — max two ink panels per page.

## Motion language

Playful but cheap: illustrations get a 4s gentle float (translateY ±6px, ease-in-out infinite); hover on lot cards lifts the vignette 4px with the shadow staying put (print-on-paper feel); CTA underline thickens. Durations 200-300ms. `prefers-reduced-motion`: float off, all instant.

## Imagery

The 4-piece riso set per `style.json` (hero hillside, cherry branch, cup, drying patio). Consistency critique mandatory before integration. No photography anywhere.

## Anti-list

1. Not beige-minimal specialty sameness (the brief names this hate).
2. No latte-art or farm stock photos; no photography at all.
3. Not taller-vega: no monograph hush, no serif authorship moments, no paper #F4F0E8.
4. No dark moody roaster look; no black panels (ours are leaf green).
5. No emoji, no sparkles; icons only if hand-drawn SVG matching style.json.
6. No three-identical-cards rhythm: the three lots differ in size/arrangement.
7. No gradients (riso = flat inks).

## Decisions-log check

vs taller-vega: different display (Bricolage ≠ Switzer), different body (Epilogue ≠ EB Garamond), different anchor (cream+leaf+tomato ≠ warm paper monochrome), different hero (illustrated stamp hero ≠ photo-no-overlay). No reuse. Row appended `in progress`.
