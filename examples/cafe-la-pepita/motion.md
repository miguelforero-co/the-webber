---
project: cafe-la-pepita
author: senior
date: 2026-06-12
law: direction.md "Motion language" — geological; one curve; nothing bounces
---

# Motion spec — Café La Pepita

## Global constants (tokens — builders consume these names)

```css
--ease-geo: cubic-bezier(0.25, 0, 0, 1);   /* THE curve. No other easing exists. */
--dur-micro: 150ms;   /* hover, focus rings, underlines */
--dur-ui: 300ms;      /* configurator state, chips, drawer items */
--dur-reveal: 500ms;  /* image/text entrances, pack crossfade */
--dur-chapter: 1000ms;/* scroll-linked chapter dissolves */
```

Stack: Lenis (smooth scroll, `lerp: 0.09`) + GSAP ScrollTrigger (hero pin, chapter scrubs) + CSS scroll-driven animations for simple opacity/translate scrubs. No springs, no overshoot, no loops except TerroirMarquee.

## Choreography by section (entrance order = scroll order)

### 1 Hero (the signature move — pinned, ~180vh of scroll)
- Load: plate fades from parchment (not black) 800ms; "LA PEPITA" letters are ALREADY in the landscape (no letter-by-letter gimmick); terroir caption rises 16px/500ms, 150ms after plate.
- Scroll scrub (pin 0→100vh): sky layer translateY -4%, ridge-mid -8%, "LA PEPITA" -12% (sits between ridge layers via z-stack), foreground -18% (Sey parallaxY logic, layered). Type scales 1.0→1.04. At 70% pin: terroir caption + CTA fade out 300ms; hero releases into marquee.
- CTA hover: gold underline grows left→right 150ms. No lift, no scale.

### 2 TerroirMarquee
- Single infinite marquee, 60s/loop, linear (the ONE exception to --ease-geo: marquees are linear by physics). Pauses on hover. Duplicated track for seamless wrap, aria-hidden duplicate.

### 3/5 Dark chapters (Territorio, Proceso)
- REVISED (build, 2026-06-12): the dark ground is SOLID — the scrubbed ground-opacity dissolve proved fragile (text could sit on parchment mid-scroll / static rendering). The chapter dissolve lives in CONTENT: title rises 24px/--dur-reveal at 30% visibility; facts/icons stagger 80ms apart (max 5 items).
- Plates inside chapters: scale 1.06→1.0 + opacity 0→1, --dur-reveal, once.
- Icons draw NOTHING — they appear with their stagger, static (documentary, not playful).

### 4 ChapterRegistro (ledger)
- Ledger rows reveal one by one on scroll, translateY 12px + opacity, 60ms stagger. Year figures (Geist Mono) get a 150ms gold flash-underline as their row settles — the only gold motion outside actions.

### 6 ThesisVoid
- Statement fades+rises 16px across 40vh of scrub. NOTHING else on screen. No parallax here — stillness is the move.

### 7 ProductSection / PDP configurator (the commerce move)
- Grind toggle: pack image crossfade blue↔brown 500ms --ease-geo (two stacked <img>, opacity swap; never a hue filter). Gold underline slides between chips 300ms. Price/label text swaps with 150ms fade.
- Size select: pack image scale morph (0.82 / 0.91 / 1.0) 300ms; price count NOT animated (prices never animate — they change instantly).
- Add to cart: button fills gold→deeper gold 150ms; cart drawer slides in from right 300ms with content stagger 60ms. No confetti, no pop.

### 8 ManosBand
- Image reveals with a clip-path inset(0 0 12% 0 → 0) + opacity, --dur-reveal. Signature line draws via stroke-dashoffset 800ms AFTER image settles (the one drawn flourish, earned).

### 9 Footer
- No entrance animation. The document simply ends (dark bookend, Onyx).

## Never animates (law)
Nav, prices, body text, legal, breadcrumbs. No hover lifts/scale pops anywhere. No skeleton pulses (content is static-first).

## Reduced motion (`prefers-reduced-motion: reduce`)
- Lenis disabled (native scroll). Hero pin removed — hero becomes a static full-height plate with type visible; all scrubs/parallax off.
- All entrances become opacity-only 200ms. Marquee static (single centered line). Pack crossfade instant. Signature appears without drawing.

## Verification (critique checks against this file)
- One easing in computed styles (grep for cubic-bezier — only --ease-geo + linear marquee allowed).
- Hero pin releases cleanly at marquee; no scroll-jack beyond the 180vh pin.
- Crossfade is image-swap, not filter. Reduced-motion run via motion-capture.ts --reduced.
