---
project: cafe-la-pepita
date: 2026-06-11
verdict: from-scratch
stack: nextjs
---

# Assessment — Café La Pepita

## Salvage inventory

| Item | State | Verdict |
|---|---|---|
| Copy | None exists. All site copy (Spanish) must be written in the mythic-origin register. | produce |
| Photography/imagery | None exists. All imagery generated: cinematic finca plates, packaging/product shots (2 grind colors × 3 sizes, multiple angles), attribute micro-illustrations. | produce |
| Logo & brand manual | Nothing. Full brand system from scratch (wordmark, icon system, packaging). | produce (brand phase) |
| Current site | Does not exist. No structure, SEO equity or components to inherit. | n/a |
| Domain/analytics | Not discussed; no migration constraints. Flag for client before launch phase. | open |

**Overall: from scratch.** Nothing survives because nothing exists — this is a zero-to-one brand + site build.

## Stack decision: Next.js

The brief sits squarely in the top tier of the decision table: cinematic immersive scroll storytelling (deep parallax, film-like transitions, breathing imagery) **plus** real app-like interactivity — a product configurator (size × grind) whose state drives live packaging-color swaps in the imagery, a cart with persistent state, and a simulated checkout flow. That combination is the React-ecosystem case: Motion (Framer) for the scroll choreography, Lenis-style smooth scroll, and stateful commerce components sharing one state tree. Astro + islands could fake it, but the home and the store share motion language and cart state across every page — the "upgrade later costs more" rule says start at Next.js, and no higher (no 3D/R3F requirement; the brief explicitly skips 3D-protagonist).

- Next.js (App Router), static-first where possible — it's a one-product store, nearly everything prerenders
- Motion for scroll-driven narrative + configurator transitions (packaging color cross-fade)
- Cart state client-side (context/zustand), simulated checkout — payment gateway deferred by brief
- Spanish-only content; architecture leaves i18n possible but builds none of it now

## Open gaps (content to produce)

1. **Brand system** — wordmark, icon set, packaging design with grind-color variant logic → **brand phase triggered** (brief: nothing exists)
2. **Packaging/product imagery** — both grind colors, three sizes, hero + angle shots → illustration/imagery phase, depends on brand
3. **Cinematic plates** — finca, Santander mountains, process vignettes in one consistent photographic style → style.json required (illustration phase)
4. **Attribute icons / micro-illustrations** — hand-written SVG (harness law), small scale only per brief
5. **All Spanish copy** — mythic-origin register, short and evocative; written during build with direction.md voice rules
6. **Motion spec** — motion.md is load-bearing here (motion IS the narrative spine), drafted at direction, verified at critique
7. Domain/analytics — ask client before launch phase (not blocking design)

No gate — proceeding to bench.
