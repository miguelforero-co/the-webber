# Taller Vega — site tree & sources

**Stack:** plain HTML/CSS/JS, zero build. Dev server: `python3 -m http.server 4173 -d projects/taller-vega/site`

## Site tree (single page)

1. Header — overlay nav
2. Hero — full-bleed plate, no overlay text
3. Obra — six plates, alternating widths, serif captions
4. Estudio — statement, narrow measure
5. Reconocimiento — quiet list
6. Contacto — single ink link
7. Footer — colophon wordmark

## Build note

Section-builder agents skipped this run: single-file static page makes parallel section dispatch merge-unsafe. Senior built all sections. → retro finding: section-builder contract fits component-based stacks (Astro/Next), not single-file sites.

## Steals per section

| Section | Stolen structure from | Stolen details from | Best practices added |
|---|---|---|---|
| Header | norm-architects (nav as overlay dissolving into hero) | chipperfield (wordmark lightest weight, top-left) | skip-link, keyboard focus styles |
| Hero | david-chipperfield (full-bleed photo, zero overlay, no fold CTA; metadata label below image) | norm (image starts at absolute top of viewport) | width/height attrs to prevent CLS; fetchpriority=high |
| Obra plates | norm (plate pacing — air proportional to plate size; monograph rhythm) | aesop (zero-radius); chipperfield (#placeholder/hairline double-duty token) | loading=lazy below fold; Spanish alt text as one-sentence architectural descriptions |
| Estudio | norm (serif-for-authorship at small size, narrow centered measure) | aesop (line-height as breathing mechanism, 1.6+) | 60ch measure cap |
| Reconocimiento | chipperfield (mid-grey metadata tier, hierarchy by size only) | aesop (hairline rules as the only ornament) | semantic dl list |
| Contacto | aesop (accent-free CTA: ink text, sharp underline) | chipperfield (no button chrome) | mailto with subject prefill |
| Footer | pentagram (wordmark at display scale ONLY in footer — colophon move) | norm (tracked small caps for metadata) | — |
| Motion | norm analysis inference (slow ease-in-out, nothing bounces) | — | IntersectionObserver once-only reveals; prefers-reduced-motion instant |
