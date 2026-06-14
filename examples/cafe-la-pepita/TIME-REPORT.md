# Time report — cafe-la-pepita (Miguel's request, retro 2026-06-12)

Wall-clock per phase, reconstructed from agent telemetry (durations in completion notifications) and session timestamps. The run spanned one evening session (brief→bench→brand) + one morning session (direction→build→critique→checkpoint 3).

## Where the time went (ranked)

| # | Sink | Cost | Root cause |
|---|---|---|---|
| 1 | **Bench ingestion (designlang)** | ~25-30 min wall even at 5-parallel; per-site librarian runs of 3-16 min (sey 173s · toak 580s · la-cabra 667s · madre 707s · devocion 753s · brightland ~970s) | designlang launches a full browser per site, crashes at its final step every time (retry/verify overhead), and hung outright on la-cabra (120s kill). It is the long pole of the whole pipeline. |
| 2 | **Process crash mid-bench** | ~15-20 min + duplicated tokens | A Claude Code restart killed 7 background agents (all bench-analysts + 1 librarian). Sandbox Write-blocks had already forced agents to return analyses as inline text, so the orchestrator re-persisted 6 analysis files by hand and re-ran devocion. Notification cross-wiring also produced duplicate analyses from stale task IDs. |
| 3 | **Image-generation round-trips** | ~8 min | First gpt-image-2 batch failed on schema (`image_size` must be enum `square_hd/landscape_4_3/...`, not `"1024x1024"`) — full submit+poll+fetch round wasted (422s are free in money, not in time). Queue wait itself is fine (~75s for 4 images). |
| 4 | **Build bug loops (3 capture/fix cycles)** | ~12 min | (a) CSS-animation/GSAP race hid the hero meta; (b) styled-jsx backtick-in-comment broke ProductSection compile; (c) styled-jsx const-outside-component killed ALL checkout styles. Each cost inspect→patch→recapture. |
| 5 | Agent boilerplate re-reads | diffuse | Every section-builder re-reads direction.md + motion.md + globals + 1-2 analyses (~15-20 tool calls each). Acceptable, but a shared "build context" digest could cut it. |

What was FAST: section-builders (74-118s each, parallel waves, 9 units in ~12 min wall) · critique agents (slop 84s, mech 23s) · brand kit single Opus dispatch (9.6 min, complete) · senior hero+PDP (~15 min including the fix loop).

## Fixes to make run N+1 faster

1. **designlang only on hunt WINNERS' winners (2-3 sites, not 6).** dembrandt + screenshots carry the rest; designlang's unique value (real easings, motion tokens) is only needed for the sites whose motion we steal. Expected save: ~15 min. → applied to bench flow (this retro).
2. **Agents write artifacts FIRST, report second** — and the orchestrator verifies file existence at each completion instead of trusting reports (the crash proved in-flight inline content is fragile). Already doctrine; now enforced as the first line of dispatch REPORT shapes.
3. **fal schemas documented at point of use**: gpt-image-2 `image_size` enum (square_hd · square · portrait_4_3 · portrait_16_9 · landscape_4_3 · landscape_16_9 · auto) + `quality` low/medium/high — recorded in imagery-tiers.md so no future 422 round. → applied.
4. **Builder self-check**: when a dev URL exists, builders curl their page (200 + no compile error) before reporting; the styled-jsx pitfalls (no backticks in CSS comments, no style-const outside component, "use client" with styled-jsx) are now in SOURCES.md as build idiom notes.
5. **Crash resilience**: bench dispatches now ask librarians/analysts to write files incrementally (capture → write, extract → write) so a process restart loses at most one step, not the whole batch.

## Honest bottom line

The pipeline's design (parallel cheap agents + senior on signatures) is sound — builders and critics are fast. The real costs were tooling fragility (designlang, sandbox writes, the restart) and schema ignorance (fal). Items 1-3 attack exactly those; expected next-run wall-clock: roughly half.
