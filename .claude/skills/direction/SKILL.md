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

**Every PAID typeface names an available/OFL build-fallback at lock time** (gin-premium 2026-06-14: a direction locked GT Alpina *with* a Cormorant fallback but Neue Haas Unica with NONE, forcing a build-time scramble for the workhorse face). If the licensed face is not available to the static build, the named OFL fallback is what ships — and the specimen should be rendered in that fallback so GATE 2 verifies what will actually build, not an unlicensed approximation. Pick fallbacks that stay distinct from sibling projects' faces (anti self-convergence).

## Cross-sibling divergence check (mandatory at lock — orchestrator-default convergence, `doctrine/principles.md` #3b)
Fresh referencing does NOT stop the orchestrator from solving a recurring REQUIREMENT with the same DEVICE across projects (proven 2026-06-14: a giant footer wordmark in three sibling sites). Before locking, run this check — it is the guardrail:
1. List THIS direction's **signature devices** — the *solution* chosen for each recurring requirement: the brand-scale moment (how the mark is SEEN big), the hero structure, the "always-something-moving" element, the section-rhythm device, the age-gate/commerce treatment, the iconic element's form.
2. Read the recently-shipped siblings in `$WORKSPACE/*/` (their `direction.md` + `SOURCES.md` steal maps — DECISIONS only). For each signature device, confirm it is NOT the same solution a sibling already used.
3. Any repeat → RE-DERIVE the device from THIS brief's stance, or justify in one line why this brief genuinely demands the same form (rare). Shared requirement ≠ shared solution: a loud brand may shout its wordmark in the footer; a restraint/vitrine brand must not — its scale moment is the object or the editorial system.
This reads siblings to DIVERGE, never to reuse — it accumulates no corpus, so it does not reintroduce the library bias. (Replaces the old per-project "decisions-log check"; the ledger is gone, the divergence check stays.)

## Gate — GATE 2 then Checkpoint 2
Render `$WORKSPACE/<project>/direction-specimen.html` (the actual display+body faces at real sizes, palette swatches in context, one key composition); CAPTURE it and LOOK — if it reads generic/AI-stock, the direction is wrong, fix it here. Verifier confirms GATE 2. Then present palette + the rendered specimen + the hero stance to the owner; on approval, record the date in `direction.md` and `$WORKSPACE/<slug>/PROGRESS.md`.
