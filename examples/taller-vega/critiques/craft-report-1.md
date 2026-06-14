# Craft report 1 — 2026-06-11 (senior pass, final-1 captures)

| Severity | Dimension | Evidence | Fix |
|---|---|---|---|
| critical | Contract fidelity / copy | slop-report-1: two em dashes in the Estudio statement (ratified tell) | Recast sentence with a colon list; strip both dashes |
| major | Hierarchy / fold | desktop-fold.png: hero does not fill the viewport — caption and next plate intrude. Root cause is a CAPTURE artifact: `scroll-behavior: smooth` + `scrollTo(0,0)` left the page mid-scroll. Harness fix in capture.ts (instant scroll), then re-verify | Fix script, recapture |
| major | Color deployment / legibility | desktop-fold + mobile-fold: paper-colored nav sits over the sky/eucalyptus band of the hero — contrast is marginal at small sizes | Functional legibility scrim on header (28% ink → transparent, 120px); documented as legibility device, not decoration |
| major | Mechanics (WCAG) | metadata token #8A857C on paper #F4F0E8 ≈ 3.1:1 — fails AA for 13-15px text used in captions/recognition | Darken metadata token to #6B665D (≈4.7:1); single token change |
| minor | Typographic craft | statement measure is good (60ch); recognition `dd` lines could orphan at narrow widths | accept for v1 |

**What is working (against direction.md):** plate rhythm alternates as contracted (bleed → inset → offset, never repeated); type ceiling held — no display moment exists before the footer colophon; photography is the only color source; zero radius everywhere; the colophon lands as the single monumental moment. Distinctiveness check: covered the wordmark — the page does not read as anyone's template; it reads as a printed monograph.

**Loop:** critical + 3 major → fix list applied → recapture → re-critique.
