---
name: build
description: Use after the design contract is approved, to construct the site section by section with cited references
---

# Build — by parts, citing the steal (by dimension)

**The build gate** (do not write site code until these exist — bench closed, direction verified by specimen, motion.md exists, imagery declared): `doctrine/gates.md` GATE 0/2/3. Verify with `ls` before starting; a missing artifact is a blocking finding, never "I'll backfill."

## 1. Site tree first
From brief + assessment: single vs multipage, the ordered section list per page, content per section. Write it at the top of `$WORKSPACE/<project>/SOURCES.md`. Resolve content gaps before building (copy drafts approved inline; illustration needs → queue the illustration phase).

## 2. Motion spec (mandatory, before sections)
`$WORKSPACE/<project>/motion.md` — by the orchestrator or the `motion` maker — translating `direction.md`'s motion language into concrete choreography (entrance order, named/cited easings, per-component states, reduced-motion). No designed motion = slop (GATE 3).

## 3. Scaffold
Set up the assessment's stack in `$WORKSPACE/<project>/site/`, dev server runnable via one documented command. `direction.md` tokens become CSS custom properties / Tailwind config FIRST — builders consume tokens, never raw values.

## 4. Section loop (hero first — it sets the bar)
- **Hero + signature sections:** the orchestrator builds these in the main loop — full craft, the one unforgettable move.
- **Standard sections:** ONLY on component stacks (one file per section) → dispatch `builder` agents (≤5 parallel, disjoint files) with the contract excerpt, the cited reference analyses (by dimension), exact paths, and copy. Single-file pages → orchestrator builds all (merge-unsafe otherwise).
- Every section appends its `SOURCES.md` entry: `section | structure-from | motion/code-from | type-from | color-from | brand-from | best-practice added`.

## 5. Capture as you go
After each section: `node scripts/capture.ts --url <dev-url> --name <slug> --out $WORKSPACE/<project>/critiques/captures/`. Look before moving on — obvious misses fixed immediately.

## Rules & checklists
- Tokens only; semantic HTML; keyboard-reachable; real alt text. Imagery/icon rules: `doctrine/principles.md`.
- E-commerce: run `primitives/patterns/commerce-presence.md` (a store must LOOK like a store). PDP galleries: `primitives/patterns/product-photography.md` (full-presence, shots via the `product-photographer` maker).
- **Completeness** (owner law, `criterion/profiles/<owner>/criterion.md` §13): every link resolves; the primary conversion path is BUILT (not a button to nowhere); the brand is SEEN (legible lockup on correct ground + one brand-scale moment); generated image sets ship integrated (cut out, normalized), not cropped rectangles; doubts went to the owner BEFORE piloting; every SOURCES.md steal is VISIBLE in the build (code-theft steals trace to rebuilt code, not from-memory imitation).
- **Detail QA** (each shipped wrong once): favicon = the brand isotype (`app/icon.svg`); nav persistent + condensing; type masks compensate descenders (g/j/p/y); body copy over texture gets a local scrim; tickers never pause on hover and repeat enough for ultra-wide; all conversion CTAs land on THE form; sibling offers get equal hierarchy.
- **Copy QA (lexical, author-time — saves a critique loop; consulting-agency 2026-06-14):** the slop-detector reads STRINGS, not intent. (1) Sweep em-dashes from ALL text nodes, not just visible prose — `<title>`, SVG `<text>`, `aria-*`, `alt`, and `<meta>` all ship as copy and all get flagged. (2) NEVER write a ratified banned phrase even to disclaim it (`no "trusted by"` trips the `trusted-by-bar` rule, and reads the same to a skimming exec) — state what you DO instead.

Proceed to critique when the tree is fully built.
