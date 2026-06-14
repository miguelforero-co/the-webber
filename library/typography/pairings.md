# Typography pairings & systems — cross-reference synthesis

Promoted from analyzed references (retro, 2026-06-11). Observed systems, not invented lists.

## Observed in references

| System | Where | Mechanism |
|---|---|---|
| Caslon (small, authorship) + Euclid (structure) | Norm | Serif ONLY at 13px captions/credits; suppressed scale ceiling (30px max); hierarchy via tracking/case, not size |
| DCA Monument Grotesk + DCA, regular-weight-only | Chipperfield | All hierarchy from SIZE alone (47/31/19), zero bold body — quieter, editorial |
| Bajern script (display ~150px) + Room-205 (mid) + Montserrat (workhorse, 6 weights) | Onyx | Three registers with extreme scale rupture (14→153px); display face as illustration |
| arcadiaDisplay + arcadia, weight 480/360 | Mercury | Custom pair as THE brand differentiator; narrow weight range, size-only hierarchy |
| Inter Variable w510 + `cv01`,`ss03` + Berkeley Mono (code-only) | Linear | Commodity face made proprietary via OpenType flags and a non-round weight; mono confined to literal code |

## Used in our projects (decisions-log: no reuse without justification)

- taller-vega: Switzer + EB Garamond (small only) — norm's serif-authorship move on free faces
- cafe-morena: Bricolage Grotesque + Epilogue — stamp energy ≠ achieved brand level (see retro: needs custom-feeling wordmark work)
- cifra: General Sans + JetBrains Mono (data-only) — linear's confinement lesson
- lukas: Silkscreen (pixel display+labels) + Verdana/Tahoma system stack — poolsuite's pixel-identity mechanism on free faces; flat scale, face-contrast hierarchy
- cafe-la-pepita: GT America Condensed Bold caps (display; dev stand-in Archivo Condensed via variable wdth axis) + Geist 400/500 + Geist Mono (data/record register only) — WIDTH contrast inside one grotesque temperature (Devoción's condensed/sans split); mono carries terroir facts/years, ≤5% of any viewport. Proved: condensed caps at viewport scale read as territorial declaration without bold-weight noise.

## Transferable principles

1. The pairing rationale is a CONTRAST PRINCIPLE (serif-for-authorship, mono-for-data, script-as-illustration), never "these look nice together".
2. Free faces gain identity via deployment discipline (weight stops, OpenType features, scale ceilings) — steal the mechanism, not the font.
3. Wordmarks deserve display-scale treatment somewhere unexpected (footer colophon, hero stamp).
