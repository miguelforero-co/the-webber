# Founding principles & anti-slop doctrine

## Founding principles

**Carried from the predecessor (proven, kept):**
1. **Steal with criterion, never invent from canned tables.** Taste lives in analyzed real references (sites awarded/celebrated by humans). The negative lesson: product-type → fixed palette/style lookups with zero visual steps → identical recipes → slop.
2. **Critics see pixels — live pixels.** All design critique happens over rendered, navigated output (multi-viewport, multi-state), never code alone. The evaluator drives the running page. A critique without rendered review is invalid.
3. **Anti-convergence is enforced, not assumed.** Models converge on their own. `library/decisions-log.md` persists across projects: a font/palette/structure already used is banned next time without explicit written justification.
4. **The WOW bar.** "Correct but unremarkable" fails. Every site declares ONE iconic element someone will remember.
5. **Frustration doctrine.** When the client is frustrated, return to process — never build faster. The pipeline IS the anti-slop mechanism (`doctrine/gates.md` GATE 0).
6. **Nothing is assumed current — references are ALWAYS consulted fresh.** Every run opens with a freshness sweep and a fresh wide hunt, every run, regardless of what the library holds. The library is a **candidate set to re-verify against live sources, never a settled answer or a substitute for looking** — assuming a library reference is still valid or sufficient (instead of re-consulting it) is a process failure, the same family as building before the bench is closed. Also swept: what's new in the source map's forums/galleries, are library analyses stale (>90 days → re-verify), did new tools/models appear for the techniques this project needs.
7. **The owner's calibration outranks everything.** The active `criterion/profiles/<owner>/` is law over any reference-derived rule.

**New (from the SOTA research — see `research/`):**
8. **Single source of truth.** Every fact lives in exactly one file; the smallest set of high-signal tokens. LLM recall degrades as context grows ("context rot") — duplication is not thoroughness, it is drift waiting to happen.
9. **Stable doctrine ≠ live state.** Different lifecycles, different folders (`doctrine/` vs `state/`). No scratch notes in doctrine; no doctrine buried in state.
10. **Progressive disclosure.** The always-on context (`CLAUDE.md`) is a lean index; skills and agent contracts are thin and link to depth that loads on demand. More lines ≠ better instructions.
11. **Roles by capability, not model.** (`doctrine/orchestration.md`.)
12. **Failure is specification, not capability.** Most multi-agent failures stem from poor role/contract definition, not the model — so invest in clear contracts; quality improves independent of the underlying model.
13. **Disposable scaffolds.** Build so components can be removed when a better model makes them dead weight; re-audit on every model upgrade.
14. **Referencing is the heart.** The 5-dimensional steal (layout · motion/code · type · color · brand/construction) is the standard; every steal must be visible in the build. Research that is documented but not applied is a failed bench.

## Anti-slop (systemic)

- `criterion/profiles/<owner>/slop-tells.md` is the living blocklist (emojis as icons, status badge in hero, italicized hero word, em-dashes in copy, purple/pink gradients, default glassmorphism, default Inter/Roboto/Space Grotesk, three identical cards, "Trusted by…", sparkles, generic centered hero with two buttons, split hero, amber-as-safe-accent, cobalt-on-navy, hand-drawn SVG marks…). It grows: every critique may propose new tells; the owner ratifies them in retro. A ratified tell in a final preview is a critical, blocking issue.
- The deterministic **slop-detector** (`engine/slop-detector/`) lints compiled output for the mechanically-detectable tells (banned fonts/colors/layout signatures) with exit codes the pipeline reads — a cheap objective backstop to the evaluator's judgment.
- The source of taste is analyzed real references; deciding palette/typography from model-internal knowledge or pre-made lists is forbidden.
- Cross-project anti-convergence via `library/decisions-log.md`.
- **Measurable convergence metric:** track, across projects, the distribution of fonts / color strategies / layout archetypes. If the harness keeps reaching for the same "distinctive" choice (the Space-Grotesk problem), that is convergence — flag it and force a different choice.

## Imagery & icons (hard build rules)
- **No emojis in any built site, ever.** Emojis-as-icons is a ratified tell.
- **Icons are hand-written SVG.** Only simple geometric UI icons are hand-authored; brand marks/isotypes are GENERATED (gpt-image-2, flat single-colour) then traced — hand-drawn SVG marks read vibe-coded (ratified tell).
- **Image-model routing is deterministic, never improvised** — route per `library/patterns/imagery-tiers.md` (SVG in code = $0 · decorative no-text → Flux · photo/text/brand → gpt-image-2 · transparency → generate-then-remove-background, since gpt-image-1.5 is unavailable on this account). API keys via environment variables only. Full templates: `research/brand-prompting.md`.
