---
name: direction
description: Use after the owner picks a bench direction, to lock the project's design contract before any code is written
---

# Direction — the design contract

`direction.md` is law for everyone downstream (builders, makers, critic, evaluator). Nothing vague survives: every value is concrete and every value has a source.

**The lock gate** (every value traces to a FRESH ingested token; `direction-specimen.html` rendered and looked at; checked vs the owner's slop-tells): `doctrine/gates.md` GATE 2 — build is BLOCKED until it passes. **The owner's sourcing laws** (type love/ban lists, palette construction, hero law, the ONE iconic element): `criterion/profiles/<owner>/{criterion,type-rules,color-rules}.md` (the award-bar hero law and split-hero ban live in `criterion.md`).

**`direction.md` records the project's DECISIONS + their reference sources ONLY** (`doctrine/principles.md` #8). Do NOT restate harness laws, ratified tells, detector rule names, gates, or enforcement language inside it — those live in the harness and apply automatically. The Anti-list names this project's concrete nearest-attractors as design intent (e.g. "not a text-left/image-right hero"), never as a recitation of the blocklist or "(ratified tell)". A system law repeated in a project artifact is the duplication this harness exists to kill.

## Contract — write `$WORKSPACE/<project>/direction.md`
```markdown
---
project: <name>
direction: <chosen name>
approved: <pending|date>
---
## Stance
<the committed extreme, one paragraph; name the ONE iconic element>
## Palette
| Role | Hex | Source (reference analysis / DESIGN.md token) |
<dominance strategy: where each color is ALLOWED to appear>
## Typography
- Display / Body: <faces> — source: <reference or Typewolf/Fonts in Use>; pairing rationale (contrast principle)
- Scale: <actual sizes + line-heights>
## Grid & spacing · ## Motion language · ## Imagery & illustration (declare tiers → feeds style.json)
## Anti-list
<5-8 concrete things this project must NOT look like — its nearest slop attractor, named>
```

## Sourcing rules
Typeface choices verified against a human editorial source (Typewolf, Fonts in Use) or an analyzed reference; check licensing before locking. Palette values extracted from references (`DESIGN.md` tokens) then adjusted deliberately — never generated from nothing. The owner's rules outrank all defaults.

## Gate — GATE 2 then Checkpoint 2
Render `$WORKSPACE/<project>/direction-specimen.html` (the actual display+body faces at real sizes, palette swatches in context, one key composition); CAPTURE it and LOOK — if it reads generic/AI-stock, the direction is wrong, fix it here. Verifier confirms GATE 2. Then present palette + the rendered specimen + the hero stance to the owner; on approval, record the date in `direction.md` and the project's `state/PROGRESS-<project>.md`.
