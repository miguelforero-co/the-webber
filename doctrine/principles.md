# Founding principles & anti-slop doctrine

## Founding principles

**Carried from the predecessor (proven, kept):**
1. **Steal with criterion, never invent from canned tables.** Taste lives in analyzed real references (sites awarded/celebrated by humans). The negative lesson: product-type → fixed palette/style lookups with zero visual steps → identical recipes → slop.
2. **Critics see pixels — live pixels.** All design critique happens over rendered, navigated output (multi-viewport, multi-state), never code alone. The evaluator drives the running page. A critique without rendered review is invalid.
3. **Anti-convergence comes from fresh referencing, not from memory.** Models converge on their own; the defense is that EVERY project re-hunts real references and steals with a twist — never reaching into model-internal defaults. The harness deliberately keeps NO cross-project aesthetic memory (no reference corpus, no decisions-log): persistent aesthetic memory is itself a convergence pull — the exact bias this system removed (`docs/genesis/flow-fix-no-library-bias.md`). The persistent defense that DOES stay is the owner's `slop-tells.md` blocklist (what to avoid = aesthetically neutral, so it never biases the look).
4. **The WOW bar.** "Correct but unremarkable" fails. Every site declares ONE iconic element someone will remember.
5. **Frustration doctrine.** When the client is frustrated, return to process — never build faster. The pipeline IS the anti-slop mechanism (`doctrine/gates.md` GATE 0).
6. **Nothing is assumed current — references are ALWAYS hunted fresh.** Every run opens with a freshness sweep and a fresh 3-ring hunt, every run. There is **no stored reference corpus** to lean on or "re-verify" — the harness deliberately keeps none (it biased the look; `docs/genesis/flow-fix-no-library-bias.md`). The only persistent reference primitive is `primitives/sources.md` — WHERE to hunt, never WHAT was found. Also swept each run: what's new in the source map's forums/galleries, did new tools/models appear for the techniques this project needs.
7. **The owner's calibration outranks everything.** The active `criterion/profiles/<owner>/` is law over any reference-derived rule.

**New (from the SOTA research — see `research/`):**
8. **Single source of truth — instructions live in the harness, NOT in projects.** Every fact lives in exactly one file; the smallest set of high-signal tokens. **Project artifacts (`$WORKSPACE/<project>/`: brief, assessment, direction, etc.) hold the project's CONTENT and DECISIONS only — never restate a harness law, ratified tell, detector rule name, gate, or enforcement detail.** Those live in `doctrine/`, `criterion/`, the skills and the engine, and apply automatically. A direction.md states "palette: #xxxxxx, source: <fresh reference>" — not "avoid coral because it is a ratified tell." (Owner law, 2026-06-14: "en los proyectos no van instrucciones, van en el harness.") LLM recall degrades as context grows ("context rot") — duplication is drift waiting to happen.
9. **Stable doctrine ≠ live state.** Different lifecycles, different homes: doctrine lives in the harness (`doctrine/`); live run-state lives in the project workspace (`$WORKSPACE/<project>/`), never in an in-harness `state/` folder. No scratch notes in doctrine; no doctrine buried in run-state.
10. **Progressive disclosure.** The always-on context (`CLAUDE.md`) is a lean index; skills and agent contracts are thin and link to depth that loads on demand. More lines ≠ better instructions.
11. **Roles by capability, not model.** (`doctrine/orchestration.md`.)
12. **Failure is specification, not capability.** Most multi-agent failures stem from poor role/contract definition, not the model — so invest in clear contracts; quality improves independent of the underlying model.
13. **Disposable scaffolds.** Build so components can be removed when a better model makes them dead weight; re-audit on every model upgrade.
14. **Referencing is the heart.** The 5-dimensional steal (layout · motion/code · type · color · brand/construction) is the standard; every steal must be visible in the build. Research that is documented but not applied is a failed bench.

## Anti-slop (systemic)

- `criterion/profiles/<owner>/slop-tells.md` is the living blocklist (emojis as icons, status badge in hero, italicized hero word, em-dashes in copy, purple/pink gradients, default glassmorphism, default Inter/Roboto/Space Grotesk, three identical cards, "Trusted by…", sparkles, generic centered hero with two buttons, split hero, amber-as-safe-accent, cobalt-on-navy, hand-drawn SVG marks…). The owner edits this blocklist deliberately; a critique may surface a candidate tell as a proposal (captured in the project's `RETRO.md`), never an automatic write-back. A ratified tell in a final preview is a critical, blocking issue.
- The deterministic **slop-detector** (`engine/slop-detector/`) lints compiled output for the mechanically-detectable tells (banned fonts/colors/layout signatures) with exit codes the pipeline reads — a cheap objective backstop to the evaluator's judgment.
- The source of taste is analyzed real references; deciding palette/typography from model-internal knowledge or pre-made lists is forbidden.
- Anti-convergence is structural, not a ledger: each project hunts fresh references (no stored corpus to lean back on), so there is nothing to converge toward except real, freshly-chosen sources.
- **The convergence smell (within a project):** if a direction reaches for the model's own default "distinctive" move (the Space-Grotesk / purple-gradient reflex), that is convergence surfacing — the `slop-tells.md` blocklist catches the ratified ones; any new repeat of a model-default gets proposed as a tell in retro.

## Imagery & icons (hard build rules)
- **No emojis in any built site, ever.** Emojis-as-icons is a ratified tell.
- **Icons are hand-written SVG.** Only simple geometric UI icons are hand-authored; brand marks/isotypes are GENERATED (gpt-image-2, flat single-colour) then traced — hand-drawn SVG marks read vibe-coded (ratified tell).
- **Image-model routing is deterministic, never improvised** — route per `library/patterns/imagery-tiers.md` (SVG in code = $0 · decorative no-text → Flux · photo/text/brand → gpt-image-2 · transparency → generate-then-remove-background, since gpt-image-1.5 is unavailable on this account). API keys via environment variables only. Full templates: `research/brand-prompting.md`.
