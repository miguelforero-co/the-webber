# Retro — cafe-la-pepita (2026-06-12)

Checkpoint 3: PASSED ("está bueno, me gustó") with 8 learnings from Miguel, all wired into the harness THIS session.

## What the harness got wrong

| Failure | Phase/skill | Root cause | Fix applied |
|---|---|---|---|
| Isotype/marks drawn as hand-written SVG look amateur ("muy feos") | brand | Claude's raw SVG drawing skill is below the bar for organic/letterform marks | imagery-tiers.md Tier 1 + brand-designer contract: generate mark with gpt-image-2 → trace to SVG (vtracer/potrace) → hand-clean. Hand-SVG only for simple geometric icons |
| Scroll jank (pin sticks, layers overlap) shipped to checkpoint 3 unseen | critique | Motion was verified on screenshots/video; jank classes are invisible there | critique SKILL Pass C2 + motion-designer Mode B1: mandatory CODE review of choreography (pin arithmetic, layer stacking at intermediate progress, Lenis↔ScrollTrigger wiring, competing tweens) |
| Motion density too low ("aparte del parallax no vi más motion") | build/motion | motion.md spec'd the signature + entrances, but the bar for appear/dimension choreography and ambient detail was not enforced | motion-designer density bar: signature + per-section dimensioning + 1 ambient detail + micro-interactions; "only the hero moves" = major finding |
| Packaging images information-poor ("le falta mucha información, mucho detalle") | brand | Prompts written from imagination, not from category winners | brand-designer + product-photography.md: mandatory breakdown of Dieline/BP&O winners → JSON → derived prompts with twist |
| Packaging inconsistent across shots (in-use pour changed the design) | brand | Each shot re-described the pack from text → drift | Canonical-anchor law: first approved render anchors all other shots via i2i. Owner: NEW agent `.claude/agents/product-photographer.md` |
| Store didn't look like a store (no persistent buy CTA, no product list, text-link CTA) | build | Editorial restraint suppressed commerce affordances | library/patterns/commerce-presence.md (checklist) + build SKILL rule |
| Size selector scale-morphs the photo; product image lacks presence/decoration | build (senior PDP) | Treated gallery as a stage for one cutout instead of full-presence dressed photography | library/patterns/product-photography.md §1-2 + build SKILL rule; product-photographer owns PDP shot sets |
| CheckoutForm shipped with ALL styles dead (styled-jsx const outside component) | build/section-builder | Builder didn't verify its page rendered before reporting | (process) builders' reports must include a compile/render check when a dev URL exists — dispatches now include the dev URL |

## What worked unexpectedly well

- The type-as-landscape hero (masked foreground re-print) — promoted to library/patterns/heroes.md.
- Grind-color configurator (pack answers the toggle, whole gallery field recolors) — Miguel liked it; promoted inside product-photography/commerce notes.
- Two semantic darks (To'ak steal) doing double duty page-register + product-variant — promoted to color/deployment.md.
- Opus section-builders with full dispatch contracts: 8 sections, ~2 min each, near-zero rework beyond the two bugs above.
- fal async queue via Composio: 7 images, ~$0.30 total, no lost results.

## Pipeline friction (see TIME-REPORT.md for the full analysis)

1. designlang ingestion is the bench long pole (8-16 min/site, crashes at final step, one hang).
2. A Claude Code process restart killed 7 background agents mid-bench; sandbox Write-blocks forced the orchestrator to re-persist every analysis by hand from inline text.
3. fal gpt-image-2 `image_size` schema (enum, not "1024x1024") cost a full submit round — now documented.
4. CSS-animation/GSAP races and styled-jsx pitfalls cost 3 capture/fix loops — patterns now documented in SOURCES.md entries.

## Slop tells

critic-slop proposed zero new tells; nothing to ratify.

## Library growth (verification)

patterns: +commerce-presence.md, +product-photography.md, heroes.md updated, imagery-tiers.md revised · typography: pairings.md +1 system · color: deployment.md +1 pattern · agents: +product-photographer.md · INDEX regenerated.
