# Roadmap — state-of-the-art gaps to close

Honest inventory (2026-06-11). What the harness has is logged in SPEC/META-LOOP; this is what it does NOT have yet, prioritized by impact on output quality.

## P1 — directly raises design quality

1. **Component-level benchmarking in practice** — the Magic MCP (21st.dev) tools are connected but unused: wire `21st_magic_component_inspiration` into the bench skill's component pass, and audit-then-adapt flows for marketing components (Aceternity/React Bits) on component stacks.
2. ~~partially DONE~~ scripts/motion-capture.ts built+verified; frame-sampling review procedure — motion-designer Mode B exists on paper; implement Playwright video capture (`recordVideo`) + frame sampling in `scripts/` so critics judge actual animation, not code.
3. **Transparent spot-iconography pipeline executed once** — tier 2 is specced; first real run must verify the fal background-removal slug and record it in imagery-tiers.md.
4. ~~DONE 2026-06-11~~ **VLM critique rubrics** → system/research/vlm-critique.md, wired into critique skill — formalize the craft-pass rubric into a scored instrument (hierarchy/spacing/type/color per viewport) so critiques are comparable across projects.
5. **Morena renacida** — the pending proof that the brand phase (wordmark, packaging product shots, icon system) produces award-grade consumer-brand work.

## P2 — capability breadth

6. designlang INSTALLED (v12.16.0) as second extractor; **dembrandt MCP server** — the package ships `dembrandt-mcp`; registering it gives in-session token extraction without shell round-trips. Also use `--dtcg` (W3C Design Tokens) output for machine-readable tokens per project.
7. ~~DEPRIORITIZED (CALIBRATION §10: Miguel works without Figma)~~ **Figma bridge:** push approved directions as Figma styles/components for Miguel's manual exploration, and pull his Figma sketches into briefs.
8. **Gallery scrapers with verified URL maps** — sources.md status column is mostly `try`; one librarian session should verify each gallery's fetchable URLs (and the Apify Awwwards actor cost, with Miguel's approval).
9. **Deploy lane** — vercel skills are installed; add a ship skill step: preview deploy per project so checkpoints use real URLs instead of localhost.
10. **OG/social images + favicons** as a standard build deliverable (generated per brand kit).

## P3 — robustness

11. **genimg.ts** standalone script (global CLAUDE.md references it; currently generation goes through Composio in-session).
12. **Performance budget in mechanics pass** (image weights, LCP on throttled profile) — mech-check.mjs extension.
13. **Background-subagent Write flakiness** — root-cause the sandbox denial pattern instead of relying on the fallback clause.
14. **Update global ~/CLAUDE.md image table** — gpt-image-1.5 row is wrong for this fal account (Miguel's edit).

## The Webber rebuild — open items (rescued from predecessor doctrine + design spec §13)

> The old `ORCHESTRATION.md` "Known depth gaps (next session, P0)" scratch section was deleted from doctrine (doctrine carries no scratch notes). Items that are still live land here:

- **Agent contract expansion (Phase 2):** rewrite each `.claude/agents/<role>.md` as capability-based (no model name in body), with worked examples and per-case guidance; bind to the capability→model table.
- **Skill thinning (Phase 2):** each `SKILL.md` links to `doctrine/` and `criterion/profiles/<owner>/` instead of embedding copies (progressive disclosure).
- **Hooks + slop-detector (Phase 3):** build the deterministic gate hooks and the CSS/font/layout linter.
- **Evaluator loop + rubric calibration (Phase 4):** the generator-evaluator runner; tune the rubric anchors/weights/thresholds with a short owner scoring pass.
- **Tooling (Phase 5):** connect Playwright MCP; wire Magic MCP (21st.dev) into bench; confirm Apify + (if useful) Firecrawl/Exa for code-theft of bot-walled sites; verify the fal background-removal slug.
- **Validation (Phase 6):** opposed-context test run (e.g. one for kids, one for adults); compare against the predecessor's test sites.
- **Disposable-scaffold re-audit:** on every model upgrade, remove components a better model makes dead weight (`doctrine/orchestration.md`).
- **Brief intake mechanism:** slash-command vs free-conversation trigger — decided at Phase 1 of the build-out (or first real run).
- **`webber.config` schema** finalization (workspace override conventions).
