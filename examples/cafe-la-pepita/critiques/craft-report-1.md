# Craft report 1 — senior pass (2026-06-12)

Judged on fresh captures (home/pdp/checkout × desktop/mobile, separate passes per VLM law), 2x crops for typography (hero meta crop verified), live-scroll verification for scrub-dependent sections (thesis statement, chapter grounds). Rubric: vlm-critique.md 0-4 anchors.

## Scores

| Dimension | Score | Evidence & notes |
|---|---|---|
| Hierarchy | 4 | One move per screen: hero owns the name, chapters own one claim each, PDP eye-path kicker→title→config→price→CTA (pdp/desktop-fold). Nothing competes with the hero. |
| Spacing rhythm | 4 | Contract rhythm visible in home/desktop-full: dense commerce vs 192px chapter breath vs the single 320px void. Compression/expansion lands. |
| Typographic craft | 3 | Caption tracking, mono terroir line and display contrast verified on crop (/tmp/hero-meta-crop). Ledger title needed a 30px floor at 320 (fixed). Not a 4 while the display is the Archivo stand-in, not licensed GT America Condensed. |
| Color deployment | 4 | Parchment dominant; two semantic darks held (blue=origin chapters, brown=commerce/footer); gold scarce after footer-link fix (was: permanent gold links — drift, fixed this pass). |
| Contract fidelity | 3 | Two documented deviations: motion.md §3 revised (solid chapter grounds — scrubbed ground opacity was fragile; spec updated, justified in SOURCES). Footer gold drift fixed. Archivo stand-in flagged for license decision. |
| Distinctiveness | 4 | Forced-choice vs To'ak fold: La Pepita wins (type INSIDE landscape vs type over photo); vs Onyx fold: even on boldness, La Pepita wins on integration (masked foreground makes the name planted, not overlaid). Cover the logo: still identifiable by the grind-color commerce move. |
| Mobile (390) | 3 | Full-bleed hero type reads cinematic; chapters stack correctly; chips wrap at 320 (fixed); meta block low-contrast risk over dark foliage is acceptable (mono mist on dark). |

## WOW gate (Pass D)

**Would a designer screenshot this?** Yes — two candidates: (1) the hero: "LA PEPITA" planted between ridgelines with masked-foreground parallax; (2) the PDP: the pack answering the grind toggle blue↔brown with the whole gallery field recoloring. The ONE memorable element is the hero type-as-landscape; the configurator is the commerce signature. WOW = 3 (above escalation threshold). Not "correct but unremarkable."

## Fix log (this pass)

- critical | mechanics | PDP 320px overflow (117) → fieldset min-width:0 + chips wrap + minmax grid → 0
- critical | build | CheckoutForm styles dead (styled-jsx const outside component) → styled-jsx/css pattern → page fully styled
- major | mechanics | home 320px overflow (16) → registro title floor + overflow-x clip → 0
- major | color | footer links permanent gold → parchment + gold hover
- major | robustness | cart lost on hard refresh → zustand persist (localStorage)
- major | perf | 7 images 0.9-1.6MB PNG → JPEG q85 (145-365KB)
- minor | imagery | family-lineup pack labels vary slightly between sizes (gpt-image-2 medium) → regenerate at high for final assets if Miguel approves
- minor | a11y note | mech-check flags 2 "missing alt" on home = the two decorative hero plates with alt="" + aria-hidden — correct WCAG usage, not a defect

## Pass verdicts

- A (slop): PASS — zero ratified tells (slop-report-1.md)
- B (craft): PASS with the fixes above applied; no blocking findings remain
- C (mechanics): PASS — overflow 0/0/0, console 0, links valid, images ≤365KB
- E (pre-client): links all valid (mech-check), copy facts match brief (San Gil, Santander, 1.800 m, one flagship, grind-color logic), every direction.md promise visible in pixels (two darks, gold-as-action, type-as-landscape, marquee, void, ledger, configurator)

→ Ready for Checkpoint 3.
