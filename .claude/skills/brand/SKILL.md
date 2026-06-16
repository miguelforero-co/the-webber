---
name: brand
description: Use after Checkpoint 1 (direction territory chosen) when the project has NO existing identity — create the brand kit the site inherits, before direction.md closes
---

# Brand — the kit the site inherits

Runs when the brief/assessment says **brand scope = create** (no wordmark/identity exists). Sits between Checkpoint 1 (direction territory picked) and the close of `direction.md` — the kit is approved as part of Checkpoint 2 (`doctrine/pipeline.md` phase 4). Consumer/physical-product brands without an identity ALWAYS get this phase.

**The work is dispatched to the `brand` maker** (`.claude/agents/brand.md`, anchoring — the orchestrator reviews the kit before anything consumes it). Packaging/product shots go to the `product-photographer` maker. This skill is the phase procedure; the brand laws live in `criterion/profiles/<owner>/criterion.md` and the prompting playbook in `research/brand-prompting.md` — linked, not restated.

## 0. Reference the brand world FRESH (nothing assumed current)
Brand references are hunted fresh too — The Dieline / BP&O / Brand New / Fonts-in-Use brand tags (`primitives/sources.md`), plus the owner's isotype hunting ground (Dribbble/Pinterest/Behance "startup logo"). Never reach for a remembered brand pattern — source it live each project. The bench's fresh analyzed references inform the brand world, but the mark territory gets its own look.

## 1. Wordmark + isotype direction (2-3 options, each citing its reference lineage)
Typeface, weight, case, tracking, any modification. The owner's isotype style: "abstracción de la inicial, muy vectorial, muy plano" (`criterion/profiles/<owner>/criterion.md`).

Marks are ALWAYS generated, never hand-authored SVG — the generate→vectorize→trace law and the by-mark-type routing live in `criterion/profiles/<owner>/criterion.md` (a hand-drawn SVG mark is a ratified tell, `criterion/profiles/<owner>/slop-tells.md`). Follow that law here; do not restate it.

## 2. Icon system spec
Technique (stroke weight, corner language, grid, fill/stroke) + the 6-10 named icons the site needs — each drawn as inline SVG by hand (interface icons, per above).

## 3. Palette + type system
The brand's color and type behavior — feeds `direction.md` (the direction phase locks the site palette; the brand kit supplies the identity colors/faces and how the mark behaves on grounds).

## 4. Packaging / application mockups (physical products → `product-photographer` maker)
Breakdown 2-3 award-winning category references first (substrate/label anatomy/finish/light → JSON), generate ONE canonical render, approve it, then the shot set anchors to it via i2i. Routing per `doctrine/principles.md`; async queue; costs logged. (`.claude/agents/product-photographer.md`.)

## 5. BRAND.md + assets
Write `$WORKSPACE/<project>/brand/BRAND.md`: wordmark direction (chosen + rationale), isotype, palette, type, icon-system rules, packaging, and the brand-world do/don't list. Assets in `$WORKSPACE/<project>/brand/`.

## Gate
The kit traces to references (name the steal per element). **The brand must SURVIVE implementation** (owner law): prominent lockup, correct ground, one brand-scale moment — a good mark buried tiny on a grey ground is a brand failure. **But the brand-scale moment is a REQUIREMENT, not a device** — derive its form from THIS brief's stance, and do NOT default it to a giant footer wordmark (ratified recurrence tell, `criterion/profiles/miguel/slop-tells.md`; cross-sibling check, `.claude/skills/direction/SKILL.md`). A loud brand may shout the wordmark; a restraint/vitrine brand's scale moment is the object/photography or the editorial system, and its footer stays quiet. The orchestrator reviews the kit; it is approved as part of Checkpoint 2 before `direction.md` closes.
