---
name: illustration
description: Use when a project's direction calls for custom illustration or image sets that must share one consistent style
---

# Illustration — steal a style, systematize it, generate consistently

Imagery tiers and the transparency pipeline: `library/patterns/imagery-tiers.md`. Routing + key laws: `doctrine/principles.md` (imagery rules) + `research/brand-prompting.md`.

## Modes
- **Spot iconography (tier 2):** small transparent illustrations used like icons — generate per style.json on a flat key background, then background-removal (verify slug at first use). Always transparent PNG, consistent set.
- **Set/plate illustration (tier 5):** the full-image flow below.
- **Product shots (tier 3):** handled by the `product-photographer` maker.

## 1. Steal the style
Collect 5-10 reference images of the target style (the direction's imagery section, owner links, or visual hunting in the bench galleries). Save to `$WORKSPACE/<project>/illustration-refs/`.

## 2. Interpret → style.json (orchestrator, multimodal, main loop — anchoring)
Write `$WORKSPACE/<project>/style.json`: `name`, `palette` (colors + behavior), `line`, `shapes`, `texture`, `composition`, `lighting`, `subjects`, `do[]`, `dont[]`. Every field concrete enough that two images generated from it look like siblings. The owner's law: style.json derives from a REAL reference system (extract its construction prompt, modify two things) — `criterion/profiles/<owner>/criterion.md` §7.

## 3. Generate (`illustrator` maker)
Dispatch with style.json + the subject list from build's content gaps. See `.claude/agents/illustrator.md`. Iterate at medium quality; `high` only on the owner's explicit ask for finals. Character consistency via canonical-pose + image-to-image edit is absolute.

## 4. Consistency critique (orchestrator)
Lay the set side by side; score each image against style.json field by field. Outliers → regenerate with the deviation named in the negative constraints. Ships only when it reads as one hand. Every set also ships cutout-at-icon-scale versions, used loose in sections — never only framed photos.

Promote successful styles to `library/patterns/illustration-<name>.json` during retro.
