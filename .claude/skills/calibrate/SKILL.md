---
name: calibrate
description: Use when the owner has written or updated answers in their profile intake, or asks to calibrate the harness to their criterion
---

# Calibrate — ingest the owner's criterion into their profile

The owner's answers outrank every reference-derived rule. This skill turns raw intake into system behavior, **centralized in one profile** (no longer smeared across the library).

## Procedure
1. Read `criterion/profiles/<owner>/intake.md` fully. For each answered section, extract: hard rules (always/never), preferences (defaults), vocabularies (named sources, faces, styles), and stories (unique cases).
2. Apply, with one commit per area — all within `criterion/profiles/<owner>/`:
   - sources/tooling → update the owner's notes + `primitives/sources.md` (owner sources go first)
   - color → `color-rules.md`
   - typography (love/ban lists are LAW) → `type-rules.md`
   - hero/layout, motion, imagery → fold into `criterion.md` + the relevant maker contracts' linked laws
   - critique order / WOW bar / scored reactions → `rubric.md` (exemplars) + `slop-tells.md` additions (ratified — they come from the owner)
   - unique cases → `cases.md`
3. Where an answer contradicts a reference-derived rule: the owner wins; note the override inline ("owner override, intake §N").
4. Mark ingested sections in `intake.md` with `<!-- ingested YYYY-MM-DD -->` so re-runs only process new/edited answers.
5. Report: rules added per file, conflicts resolved, questions the answers raised (ask max 3, batched).

## Rule
Never paraphrase the owner's taste into blandness — preserve their words in quotes where the specificity IS the criterion. The profile is the single source; doctrine and skills LINK to it, never copy it.
