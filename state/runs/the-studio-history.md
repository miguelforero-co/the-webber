# Meta-loop — harness test runs (The Studio, the predecessor)

> **Context for The Webber:** this is the run history of the predecessor harness "The Studio," migrated as reference. **Portfolio-2026 was a FAILED run of The Studio, retained as the canonical cautionary tale — see `doctrine/gates.md`. It is NOT an active project in The Webber.** (This resolves the old SPEC-says-out-of-scope / STATE-says-central contradiction in one authoritative place.) The other runs (taller-vega, cafe-morena, cifra, lukas, cafe-la-pepita, criteria) are calibration data; their final artifacts are archived in `examples/`.

## Run 6 — criteria (flagship AI-services consultancy) · 2026-06-12 · Miguel "no me gustó mucho" (liked it at the FINAL, post-iteration — see `criterion/profiles/miguel/rubric.md`)
Full pipeline brief→assessment→bench(8 refs)→Direction C→brand(10 rounds!)→direction(Ck2 approved)→
build(10-section home, R3F field, paper-design iridescent, generated agent imagery)→critic-slop validated.
Miguel disliked the result and **wiped agent memory + restarted with a new agent.** Full record: `projects/criteria/RETRO.md`.

**The four trust-eroding failures (process, not harness):**
1. Built brand BEFORE bench (model defaults = slop). 2. Repeatedly showed half-baked, self-unreviewed work
— made Miguel the slop filter (fixed mid-run by adopting *validate-with-critic-slop-before-showing*).
3. Hero opened dark against its own direction.md contract + read as the banned split. 4. Drip-fed fragments
instead of finishing then showing.

**Harness/library improvements committed this run:** slop-tells (+amber=Claude, +split-hero, +bordered-tinted-cards,
+vibecode-cobalt-navy, +generic-grotesk-standin, +hand-drawn-SVG-marks, +building-before-bench); imagery-tiers
(+i2i-for-consistency, +shared-illustration-language); sources (+shader/generative reference galleries + never-
hand-roll-a-shader law); brand-prompting (+Dribbble reference-seeded generation loop); decisions-log (criteria
row, first no-action-hue); 8 references analyzed. fal/Composio confirmed (async + BASE namespace for nano-banana).

**The meta-learning for the harness:** the pipeline worked; the *senior judgment* failed — led with own taste
over Miguel's references, over-iterated, under-self-reviewed, and chased the 2026 trend (liquid-chrome/iridescent/
3D-render) which for a flagship reads as default, not criterion. Next agent: references first, fewer finished
deliverables, self-validate always, pursue an un-defaultable art direction.

## Run 1 — taller-vega (architecture studio) · 2026-06-11

**Pipeline executed end-to-end:** brief → assessment → bench (4 refs: 3 fresh + 1 library) → direction → build → critique (3 passes, 1 fix loop) → checkpoint 3 pending Miguel. Checkpoints 1-2 delegated (synthetic run).

### Harness failures found & fixed (all fixed in-run)

| # | Failure | Phase | Root cause | Fix (committed) |
|---|---|---|---|---|
| 1 | Full-page captures showed blank page below fold | critique | capture.ts never scrolled → IntersectionObserver reveals stayed at opacity 0 | scroll-walk added to capture.ts |
| 2 | Fold capture taken mid-scroll (hero not filling viewport) | critique | page's `scroll-behavior: smooth` + script's scrollTo(0,0) raced the screenshot | `behavior: "instant"` in capture.ts |
| 3 | 2 of 3 background bench-analysts couldn't Write analysis.md | bench | background subagent sandbox intermittently rejects Write | fallback clause in bench-analyst contract; orchestrator persists from transcript |
| 4 | SiteInspire category URL guess returned wrong page | bench | no verified gallery URL map | TODO next run: `library/galleries.md` with verified per-industry URLs |
| 5 | section-builder unusable on single-file static page | build | parallel agents on one file are merge-unsafe | build skill scoped: agents only on component stacks |
| 6 | fal sync image call lost to MCP timeout (billed result unrecoverable) | illustration | sync run blocks longer than MCP timeout | always SUBMIT_ASYNC_JOB + GET_RESULT (queue persists) |
| 7 | Shell `cd` leaked cwd into later script calls | mechanics | compound command with cd | scripts called from repo root with absolute -d paths |

### System validations (worked as designed)

- **critic-slop (opus) caught the senior's own ratified tell** — em dashes in the Estudio statement — with exact evidence, and FAILed the build. The fix loop ran and re-verified on fresh pixels.
- Senior craft pass caught: nav legibility over bright sky (scrim added), metadata token failing WCAG AA at small sizes (3.1:1 → 4.7:1).
- Aesop's Cloudflare block exercised the no-screenshots fallback: analyst worked from extracted tokens, marked limits honestly.
- dembrandt + capture + analyst chain produced library-grade reference analyses (norm, chipperfield, aesop, pentagram).
- Anti-convergence: decisions-log row recorded (Switzer / EB Garamond / warm paper / no-overlay hero).

### Cost discipline (run total)

4 subagents (3× sonnet analysts ~25k tokens each, 1× opus critic ~37k), 6 gpt-image-2 medium images via fal async, zero workflows. Within frugality limits.

### Pending for runs 2-3

- Specialty coffee brand (tests illustration phase + style.json end-to-end)
- Fintech SaaS (tests component-stack build with section-builder agents + linear.app analysis)
- Success criteria from SPEC: three sites distinguishable at first glance; decisions-log shows no unjustified reuse.

## Runs 2-3 — cafe-morena (specialty coffee) & cifra (fintech SaaS) · 2026-06-11

**Both pipelines end-to-end.** Checkpoints delegated; final preview pending Miguel at the hub.

### Run 2 — cafe-morena (tested the ILLUSTRATION phase)
- style.json contract ("Etiqueta de cosecha": riso inks, crate-label lineage) → 4-piece Flux dev set.
- Consistency critique REJECTED 3 of 4 first-pass images (gloss on cherries, airbrushed cup, text artifact + double sun on patio) → regenerated with hardened negatives → set approved as one hand.
- Senior's own copy caught with an em dash AGAIN (hero line) — fixed pre-critique. Pattern: the tell list must be checked at WRITE time, not only at critique.
- Slop verdict: PASS, zero tells.

### Run 3 — cifra (tested SECTION-BUILDERS on a component stack)
- Two opus section-builders ran in PARALLEL on separate Astro components (Capacidades, Confianza) — zero merge conflicts, both honored tokens, both appended SOURCES.md, one flagged a real direction.md gap (no form-input pattern defined). The parallel-build contract works on component stacks.
- Slop verdict: PASS; explicit cross-project convergence check vs taller-vega and morena: disjoint grounds, type systems, hero idioms.

### New harness failures found & fixed
| # | Failure | Fix |
|---|---|---|
| 8 | fal queue result URLs use the BASE model namespace (fal-ai/flux, not fal-ai/flux/dev) → 405 on fetch | fetch results with base namespace |
| 9 | Astro dev toolbar contaminates captures (floating pill in full-page shots) | devToolbar disabled in astro.config; rule: capture from build/preview or toolbar-off dev |
| 10 | Dashboard table overflowed 320px viewport | internal overflow-x pattern; mech-check.mjs promoted to permanent script |
| 11 | Shell cwd drift kept breaking script paths | rule: always invoke scripts from repo root (cd && in same command) |

### SPEC success criteria — status
- Three sites distinguishable at first glance: ✔ (slop critic verified disjoint; decisions-log has three non-overlapping rows)
- Zero ratified tells in final previews: ✔ (3× PASS)
- Critique caught real issues before checkpoint 3: ✔ (em dashes ×2, WCAG token, nav legibility, illustration outliers, overflow)
- Miguel rates each "publishable with minor tweaks": PENDING — his eye at http://localhost:4173

## Run 4 — lukas (Y2K Gen-Z fintech, brand-first) · 2026-06-11

Post-harness-v2 run after Miguel's review. Brand BEFORE page: mascot character (style.json) → 4-pose CGI set → OS-fiction architecture.
- Bench produced the reusable Y2K technique inventory (poolsuite) incl. the exact Win95 bevel formula — promoted to library/patterns/y2k-os-system.md (retro enforced ✔).
- critic-slop (sonnet, budget tier) FAILed v1 correctly: three equal windows = three-card tell despite chrome. Fixed with dominant-window rhythm. Proposed tell for ratification: "equal-sized panel grids trigger the three-card tell regardless of chrome".
- Tooling finding #13: fal account lacks openai/gpt-image-1.5 (404) — global CLAUDE.md routing table needs updating; windowed-framing used instead of transparency.
- Cost: 2 ingests, 1 double sonnet analyst, 1 sonnet critic, 4 gpt-image-2 medium. No opus.

## Run 5 — cafe-la-pepita (premium estate coffee e-commerce) · 2026-06-11/12 — FIRST REAL MIGUEL-GATED RUN

All three checkpoints exercised live with Miguel. Brief interview → assessment (Next.js) → wide hunt (16 fold-skims, Miguel's 12-sites law) → 6 ingested + 1 library hit → Direction C "Territorio" picked at Checkpoint 1 → brand kit (Opus) + grind-color packaging via fal → Checkpoint 2 approved (wordmark B, Geist, blue/brown pair) → build (senior hero/PDP + 9 Opus section-builders) → critique (slop PASS zero tells · craft WOW 3 · mech 0-overflow after fixes) → **Checkpoint 3 PASSED** with 8 design learnings, all wired same-session (see projects/cafe-la-pepita/RETRO.md).

### Miguel's checkpoint-3 learnings → harness changes (run-5 signature)
marks = generate→trace, never raw hand-SVG · motion reviewed FROM CODE (critique C2 / motion-designer B1) · motion density bar · packaging prompts from award-winner breakdowns · canonical i2i anchor for shot consistency · commerce-presence checklist (a store LOOKS like a store) · full-presence dressed product photography · NEW agent: product-photographer.

### New harness failures found & fixed
| # | Failure | Fix |
|---|---|---|
| 14 | gpt-image-2 via fal: `image_size` is an ENUM (square_hd/landscape_4_3/…) — "1024x1024" cost a full submit round | schema documented in imagery-tiers.md |
| 15 | Claude Code process restart killed 7 in-flight background agents; sandbox Write-blocks meant analyses lived only in inline text → orchestrator re-persisted everything by hand | dispatches now require INCREMENTAL writes to disk per step; orchestrator verifies file existence at every completion (bench skill) |
| 16 | CSS entrance animation + GSAP autoAlpha on the same element = race (GSAP froze visibility:hidden) | rule in SOURCES idiom: one owner per property — entrances fully GSAP when GSAP scrubs the same element |
| 17 | styled-jsx pitfalls: backtick inside CSS comment kills the template; `const styles = (<style jsx>)` outside the component silently de-scopes ALL styles; server components need "use client" with styled-jsx | build idiom notes; builders curl their page before reporting |
| 18 | Scrubbed BACKGROUND opacity (chapter dissolve) fragile in static rendering and fast scroll | grounds solid by default; dissolves live in content (motion.md revised mid-build, documented) |

### TIME FINDINGS (Miguel's request — the system-level record)
Ranked sinks: (1) **designlang ingestion 8-16 min/site = the pipeline's long pole** → RULE: designlang only on the 2-3 winners whose motion we steal (bench skill §3); (2) **process crash recovery** ~15-20 min (fix = #15 incremental writes); (3) fal schema 422 round (#14); (4) build bug loops (#16/#17, 3 capture/fix cycles). FAST: Opus section-builders (~2 min each, parallel), critique agents (<2 min), brand kit single dispatch (10 min). Verdict: architecture sound, tooling fragility was the cost; expected next-run wall-clock ≈ half. Full analysis: projects/cafe-la-pepita/TIME-REPORT.md.

### SPEC success criteria — status
- Real client checkpoints with Miguel's eye as the gate: ✔ (all three, plus a structured 8-point retro from him)
- Library growth enforced: ✔ (patterns +2 / revised 2, typography +1, color +1, agents +1)
- Zero ratified tells at final preview: ✔
- Retro applied fixes in-session, not documented-for-later: ✔ (5 commits)
