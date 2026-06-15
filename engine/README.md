# engine/ — the thin code layer (deterministic enforcement + the quality loop)

The Webber keeps knowledge as versioned Markdown and mechanics as code. `engine/` is the small, tested code that makes the gates deterministic and the quality loop real. Each piece has tests; run them with `node engine/<dir>/test.mjs`.

## `verify/` — deterministic gate-check
`gate-check.mjs <phase> <projectDir>` exits non-zero if a phase's required artifacts are missing/empty (the mechanical half of the `verifier` agent). Wired into the runtime by `.claude/hooks/gate-guard.mjs`. Source of phase contracts: `doctrine/pipeline.md` + `doctrine/gates.md`.

## `slop-detector/` — deterministic anti-slop backstop
`detect.mjs <path>` lints authored SOURCE for the mechanically-reliable ratified tells (banned display fonts, purple gradients, amber/cobalt accents, emoji-as-icon, "trusted by", generic microcopy). Exit non-zero on any finding. Calibrated against the shipped example sites (all read clean). NOT a replacement for the `critic` agent: structural tells (three-card, split hero) and prose tells (em dashes in copy) are caught by the critic on RENDERED text, where they are unambiguous.
