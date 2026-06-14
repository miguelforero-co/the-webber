---
project: cafe-la-pepita
date: 2026-06-11
phase: bench
checkpoint-1: "Miguel picked Direction C — Territorio (2026-06-11)"
references-ingested: [toak-chocolate, sey-coffee, la-cabra, madre-mezcal, devocion, brightland]
library-hits: [onyx-coffee, aesop, norm-architects, mercury]
hunt-pool: 16 sites skimmed (fold-only), 6 winners ingested
---

# Bench synthesis — Café La Pepita

## Freshness sweep findings (recorded in sources.md)

- CSS scroll-driven animations now in all major browsers (Firefox 144, mid-2026); Lenis = 2026 smooth-scroll standard; GSAP ScrollTrigger still required for pinning/sequencing.
- Heritage-spirits sites are poor fetch targets (Macallan Cloudflare-blocked, Glenfiddich age-gated, Hennessy in maintenance).

## Hunt record

Skimmed (fold-only): onyx, la-cabra, sey, april, cometeer, devocion, pergamino, monogram, canyon, macallan, glenfiddich, brightland, toak, madre-mezcal, hennessy, yesplz.
Dropped: april/cometeer/monogram/canyon/yesplz (wrong tone or weak fold), macallan/glenfiddich/hennessy (unfetchable), pergamino (kept as packaging-color reference for brand phase only).

## Candidate directions

### Direction A — "Bóveda" (the estate as treasury)

**Stance:** Full single-malt register. The page is a dark, cinematic vault that opens into light where commerce happens. Two semantic dark grounds — a deep Andean blue-green for origin/myth chapters, a warm coffee-dark for commerce framing — alternating with a warm parchment surface for product and buying. Gold exists ONLY as a pointer (CTA, price, active state), never as a background. Scroll is chaptered: 1s opacity dissolves between story chapters, parallax plates of the finca, one vast empty thesis section.

**Reference DNA:** To'ak's alternating dark/parchment rhythm + two-dark-grounds semantics + weight-300 display serif at 100px (Canela Deck register) + amber-as-pointer (`#ce8606` logic) · Madre's scroll-linked 1s chapter dissolves + single-easing discipline + terroir marquee · Onyx's documentary farm video hero + dark footer bookend · Devoción's quantified hero claim + multi-stop legibility gradient · Brightland's purchase-CTA color exclusivity.

**Palette tendency:** deep blue-green dark (`#062114`-family shifted toward Andean blue), warm coffee-dark (`#241405`-family), parchment (`#fcfaf2`/`#FBFAF3`), gold pointer (`#ce8606`-family). Miguel's gold/blue instinct lands natively here.
**Type tendency:** light-weight display serif at extreme scale + quiet workhorse sans (To'ak: Canela Deck 300 + Instrument Sans model).
**It would NOT look like:** a bright DTC store, a playful Colombian craft brand, a minimal white gallery. Risk to manage: generic "dark premium" — countered by the finca photography and the blue-not-black grounds.

### Direction B — "Pergamino de montaña" (warm paper, cinematic cuts)

**Stance:** The inverse exposure of A. The base is warm paper — cream/stone surfaces that read as uncoated stock and coffee parchment — with photography carrying all color. The mythic register arrives as black/dark CINEMATIC CUT-INS: full-bleed finca plates and dark editorial panels that interrupt the warm canvas as narrative punctuation. Commerce feels like a beautiful printed catalogue; the story feels like film inserts.

**Reference DNA:** Onyx's warm near-white canvas (`#FBFAF3`) + black panels as cut-in moments + wordmark-as-illustration hero · La Cabra's warm monochrome-as-material (`#F8F1EC`/`#EBE3DE`) + hard serif/sans partition + 0-radius CTAs on soft surface · Sey's single-firing accent + book-margin container (1140px/70px gutters) + lower-left hero text · To'ak's vast thesis section · Brightland's product-60%-of-hero PDP logic.

**Palette tendency:** warm cream + stone bases, black for cut-ins and text, gold single-firing accent (Sey's `#0000ff` logic transplanted to gold), photography supplies green/red/blue chroma.
**Type tendency:** regular-weight editorial serif at large scale (La Cabra Anth model, no bold) + warm tracked sans for transaction.
**It would NOT look like:** a dark luxury site, a loud condensed-caps brand. Risk: too quiet for "cinematográfica inmersiva" — countered by the dark cut-in plates and scroll choreography.

### Direction C — "Territorio" (the land as monument)

**Stance:** Documentary-monumental. Typography IS the landscape: "LA PEPITA" / "SAN GIL · 1.800 M" set near viewport-height behind/over finca photography as territorial declaration. Third-person museum-label voice ("Café La Pepita is grown at 1,800 meters…"), quantified facts instead of adjectives, a terroir marquee band, chapter dissolves. Graphic, proud, more raw than A/B — premium through documentary authority, not luxury cues.

**Reference DNA:** Madre's mega-type-as-landscape + third-person register + 46:1 dominant-to-accent ratio + zero-radius configurator · Devoción's quantified-fact headlines + farm-at-100vh-first + chapter background alternation (white → accent → dark) · Onyx's extreme scale rupture (14px ↔ 150px) + documentary video · Sey's letter-spacing-as-hierarchy.

**Palette tendency:** one dominant field color (high-altitude mist blue OR parchment) at ~46:1 over a gold accent; grayscale-leaning photography with selective warmth.
**Type tendency:** one display face with monumental presence (condensed or wide grotesque — European, not US-highway) + size/tracking hierarchy, minimal weight play.
**It would NOT look like:** a soft luxury boutique or a classic serif heritage brand. Risk: coldness vs. "legado familiar" warmth — countered with handwritten/signature moments and warm photography grading.

## Per-section steal map (applies to whichever direction wins)

- Hero: Onyx (documentary plate + wordmark-as-art) / Devoción (quantified claim, legibility gradient)
- Story chapters: To'ak (dark/parchment alternation), Madre (1s dissolves, marquee)
- PDP/configurator: Brightland (product 60%, variant grammar), Devoción (inverted selected-state, yellow-only-on-CTA logic), La Cabra (0-radius CTAs), Sey (outlined vs filled buttons)
- Thesis moment: To'ak (~900px empty statement section)
- Founder/legacy band: Devoción/Brightland (after purchase intent, with signature)
- Footer: Onyx (dark bookend) or Brightland (trust strip above)

## Motion baseline (from REAL extracted tokens)

Single-easing discipline (Madre: one curve, 123 uses): candidate `cubic-bezier(0.25, 0, 0, 1)` gentle deceleration. Durations 150/300/500/1000ms. Scroll-linked opacity dissolves + hero parallax (Sey `parallaxY: 80px`). Lenis smooth scroll + GSAP ScrollTrigger for pinned chapters; CSS scroll-driven animations for simple scrubs.
