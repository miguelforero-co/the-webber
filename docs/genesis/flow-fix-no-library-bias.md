# Flow fix — kill the cumulative reference library (it biases). 2026-06-14

> Agreed with Miguel. This is a CHANGE TO THE HARNESS, authored by the creator (not a run).
> A fresh context executes this. Nothing here is optional.

## The decision
The cumulative reference library + examples **bias** the agent toward past aesthetics instead of fresh referencing every project. **Evidence:** the gin-premium bench ingested 7 references — ALL from the library, 0 fresh — even with the "consult fresh" law already in place. The mere existence of a library creates a gravitational pull. So: **delete the accumulated aesthetic references; the process is always the same fresh loop.**

## The hard test (blocks "library v2 by the back door")
Keep a thing ONLY if it is **aesthetically neutral** — it tells you WHERE to look, HOW to steal, or WHAT to avoid. Delete anything that is an **example of a good result** (it biases the look).

- **REFERENCE (biases) → DELETE:** `library/references/*` (the 30 analyzed sites), `examples/*` (the 7 past projects), `library/decisions-log.md` (cross-project "don't repeat last project" — a patch for the bias the library created; moot without memory).
- **PRIMITIVE (neutral) → KEEP:** `library/sources.md` (where to hunt), code-theft + prompting templates in `research/` (how to steal a shader / prompt a brand), `criterion/profiles/<owner>/slop-tells.md` (what to avoid = model defaults), the rest of the owner profile (the owner's taste/rubric = desired bias, not aesthetic memory).
- `library/patterns|typography|color` (generic cross-site syntheses): re-evaluate each against the test — a "heroes.md that lists nice hero patterns we saw" is a REFERENCE (delete); a "how transparency/background-removal works" primitive stays. When in doubt, delete (bias risk > re-learn cost only for the HOW, and the HOW is cheap to keep).

## Concrete deletions
- `rm -rf library/references library/examples` → there is no `library/examples`; examples are top-level `examples/` → `rm -rf examples/`
- `rm -rf library/references`
- `rm library/decisions-log.md`
- Audit `library/patterns/*`, `library/typography/*`, `library/color/*` against the hard test; delete the aesthetic-example ones, keep the how-to/process ones.
- Update `library/INDEX.md` generator + the INDEX (no more references section; or repurpose `library/` to hold only primitives → consider renaming `library/` to `primitives/` to kill the "accumulate" framing entirely).
- Remove anti-convergence/decisions-log references from: `doctrine/principles.md` (#3), the `direction` skill (decisions-log pre-check), the `retro` skill (decisions-log update), `criterion` files that cite it.

## Bench redesign (the same loop, sharpened) — rewrite `.claude/skills/bench/SKILL.md`
The process is ALWAYS: brief → definition/assessment → **fresh benchmark every time** (no library to lean on). Hunt in **3 concentric rings**:
1. **In-industry** (e.g. gin: gin websites)
2. **Adjacent-premium** (premium liquors / spirits)
3. **Same use-case, different industry** (premium consumer in general)

**Output = findings organized by the BUILD DIMENSION that consumes them**, each = *fresh reference + the stealable move + the twist*, tagged to its downstream phase:
- branding · photography (art direction) · packaging · product photography · web design (layout/UI) · motion · typography · color · voice/copy · illustration
- **CONDITIONAL on the project** — derive the needed dimensions from the brief/assessment. A consultancy has no packaging/product-photography; a SaaS has no packaging. Only hunt the dimensions this project's downstream phases need.
- "Steal with a twist" per dimension. If the bench produced no finding for a dimension a later phase needs, that phase has nothing to steal from → GATE 1 not closed for it.

GATE 1 closure becomes: a fresh hunt across the 3 rings + ≥N findings per required dimension + the per-section/per-dimension steal map. (No "library hit" shortcut.)

## Rubric
Keep the distilled JUDGMENT in `criterion/profiles/miguel/rubric.md` (the calibration lessons — "criteria failed v1 chasing the model trend, liked post-iteration"). These are owner-taste primitives, not aesthetic references. Just remove any pointer that requires the deleted `examples/` files to exist.

## Cost accepted (owner confirmed)
Fresh hunt every project = each project pays the full bench (more time/tokens, no amortization). Accepted as the price of zero bias.

## Also pending (separate, from this session)
- The **conductor** (`/webber` autonomous run skill) — the missing driver that takes a brief and delivers a website unattended (subagent isolation + automated gates, no human stops, notify on done). Eyes built: `engine/state.mjs` (analyze) + `engine/verify/gate-check.mjs` (+ brand rule). The loop skill itself is unbuilt.
- Reminder to self (the creator): I build/fix THE HARNESS. The harness runs the sites. Do not hand-drive runs.
