---
project: taller-vega
direction: Monografía
approved: 2026-06-11 (checkpoint 2 delegated — synthetic test run)
---

## Stance

A printed monograph that happens to scroll. The interface is paper; the photographs are plates; typography is the quiet apparatus of a book — captions, folios, a colophon. Nothing on the page asserts itself over the buildings. Warmth enters through the paper tone and the materials inside the photographs, never through decoration. The single memorable move: the page opens with a building and closes with the studio's name set monumentally — quiet entry, monumental exit.

## Palette

| Role | Hex | Source |
|---|---|---|
| paper (ground) | #F4F0E8 | norm-architects DESIGN.md (#F5F1E5), nudged one step toward clay per bench rationale |
| ink (text) | #1F1D1A | norm/aesop pure black, warmed to match paper |
| metadata (secondary text) | #8A857C | chipperfield #76767A warmed to sit on paper |
| placeholder/line | #E7E1D5 | chipperfield's double-duty token move: same value for image placeholders and hairlines |

**Dominance strategy:** paper everywhere; ink only as text; metadata grey only for project data (location · year) and nav at rest; NO other color on the UI surface — all saturation belongs to the photographs (chipperfield/pentagram move).

## Typography

- **Display/structure: Switzer** (Fontshare, free webfont) — quiet neue-grotesque; used for nav, project titles, and the footer colophon wordmark. Editorial backing: Fontshare/ITF curated library; the register matches the proprietary grotesques observed in norm (Euclid) and chipperfield (DCA) without imitating either.
- **Authorship serif: EB Garamond** (Google Fonts) — used ONLY small: the studio statement and image captions. Pairing rationale: norm's serif-for-authorship-at-small-sizes move — the serif signals hand and patience at 14-17px and never appears above 20px.
- **Scale (suppressed ceiling):** 13 / 15 / 17 / 22 / 30 — line-heights 1.4-1.6 for prose, 1.15 for titles. No hero headline exists. ONE exception: the footer wordmark "TALLER VEGA" at clamp(64px, 10vw, 128px), Switzer, tracked wide — the pentagram colophon move.

## Grid & spacing

Container 1280px max; 12-column mental grid. Plates alternate three widths to build pace: full-bleed → 10-col inset → 6-col offset (never the same twice in a row). Spacing scale: 8/16/24/40/64/104/160. Air around plates is proportional to plate size (norm): full-bleed gets 160px below, inset plates 104px. Metadata clusters compress to 8px internal. Mobile: full-width plates, 64px between projects, 16px margins.

## Motion language

ONE idea, executed once per element: images reveal on first scroll-into-view — opacity 0→1 + translateY 12px→0, 800ms, cubic-bezier(0.22,1,0.36,1), staggered 80ms when two captions follow. Nav links: opacity 150ms. NOTHING else animates — no hover scales, no parallax, no marquee. `prefers-reduced-motion`: reveals become instant.

## Imagery

The photography is shown unfiltered, uncropped beyond the grid's aspect needs. Plates carry serif captions (project · place · year) at 14px metadata grey. Alt text written as one-sentence architectural descriptions in Spanish, same care as visible copy. 6 stand-in photographs generated for the test (gpt-image-2, consistent overcast Andean light, brick/concrete/timber).

## Anti-list

1. No cards, no card grids, no borders-with-radius (zero-radius everything — aesop).
2. No buttons that look like buttons: actions are ink text links, underline 1px on hover.
3. No headline over the hero photograph. No CTA at the fold (chipperfield).
4. No purple, no gradients anywhere, no dark sections.
5. No parallax, no scroll-jacking, no hover-scale on images.
6. No badge, label, or pill anywhere. No emoji, icons only hand-drawn SVG if ever needed.
7. No tech-startup grammar: "features", three-up benefit rows, logo bars.
8. Display ceiling holds except the footer colophon — if a second display moment appears, it is a defect.

## Decisions-log check

decisions-log.md is empty (first project through the harness). Row appended as `in progress`. No reuse to justify.
