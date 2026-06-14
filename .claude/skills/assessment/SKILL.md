---
name: assessment
description: Use after a brief is approved, to inventory existing material and decide the project's stack before benchmarking
---

# Assessment — what survives, what stack

## Salvage inventory
Verify each "existing material" item from the brief by actually looking at it (fetch the current site, read provided files):

| Item | Questions |
|---|---|
| Copy | Usable as-is? Rewrite? Missing? |
| Photography/imagery | Quality bar? Coverage? Rights? |
| Logo & brand manual | Real manual or just a logo? Token-extractable (`scripts/extract.ts` on their site)? |
| Current site | Anything worth keeping (structure, SEO equity, components)? |
| Domain/analytics | Exists? Migration constraints? |

Verdict per item: **keep / rework / discard**. Overall: **retrofit** (current site survives) or **from scratch**.

## Stack decision — "as simple as possible, as hero as needed"
```
Mostly static, light interaction                 → plain HTML/CSS/JS (zero build)
Multiple pages, shared components, collections    → Astro (+ Tailwind optional)
Heavy app-like interactivity, React (Motion, R3F) → Next.js
3D hero / Spline scenes                           → above + Spline embed, or Three.js/R3F where native
```
Justify the choice in one paragraph against the brief's motion/3D appetite and content volume. Upgrading later costs more than starting one level up — but only one level.

## Output — `$WORKSPACE/<project>/assessment.md`
Salvage table with verdicts, from-scratch/retrofit call, stack decision with justification, and **open gaps** (content that must be produced: copy, photos, illustration → flags the illustration phase).

No human gate — verifier confirms the stack is justified and gaps are listed, then proceed to bench.
