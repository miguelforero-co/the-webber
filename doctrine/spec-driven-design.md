# Spec-driven Design — the Webber contract

The Webber is to design what GSD is to development: a spec you invoke, not a folder
you accumulate. This doc states the loop and the one invariant; everything operational
lives one link away — do not duplicate it here.

## The loop (at a glance)

intake → brief → assessment → bench → brand → direction → build → critique → illustration → retro.

The phases, their gates, their verifiers, and the gate-check are defined ONCE in
`doctrine/pipeline.md` + `doctrine/gates.md` (enforced by hooks). Link only — never
restate the table here.

## The zero-accumulation invariant

The harness holds ONLY its current spec (doctrine, criterion, primitives, engine, skills).

- Every project's state, decisions, and learnings live in `$WORKSPACE/<project>/` —
  never inside the harness (`doctrine/principles.md` #8–#9: instructions live in the
  harness, run-state lives in the workspace).
- A project run can NEVER write sediment back into the harness. This is enforced by
  `engine/verify/clean-test.mjs`, and the retro write-back channel was severed so retro
  routes learnings to `$WORKSPACE/<slug>/RETRO.md`, never to a harness file.
- The spec improves by DELIBERATE, owner-reviewed edits that MODIFY a rule in place —
  never by appending dated history, run logs, per-run provenance tags, or "how to add"
  growth contracts. A rule reads as the current rule plus its why, with no archaeology.
- Delete every project/run artifact and the harness is still intact and runnable. That
  is the clean test: nothing the harness needs lives in a project, and nothing a project
  produced lives in the harness.

## Criterion is design law that permeates

The owner's `criterion/profiles/<active>/` is do/don't LAW that shapes EVERY pipeline
phase — it is not a siloed folder off to the side. It is the single canonical home; the
skills that need it reference it (rather than each holding its own copy). The owner edits
it deliberately as standing law (`doctrine/principles.md`: the owner's calibration
outranks every reference-derived rule); it never grows per run.
