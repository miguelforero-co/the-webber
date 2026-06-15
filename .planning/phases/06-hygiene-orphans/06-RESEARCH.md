# Phase 6: Hygiene & Orphans - Research

**Researched:** 2026-06-15
**Domain:** Repo hygiene — archive build/run history, de-date reference material, resolve the image-model contradiction, wire-or-remove orphans (verdict.mjs, genimg.ts, .gitkeep)
**Confidence:** HIGH (every claim verified against live files + grep in this session; the only LOW items are the two genuine owner forks)

## Summary

Phase 6 is the last structural cleanup before the invocability capstone (Phase 7). It is almost entirely **mechanical and verifiable** — archive 5 dead genesis files, strip dated provenance from `primitives/` + `research/`, collapse three duplicate image tables to one canonical source, remove 6 stale `.gitkeep` files — plus **two genuine owner product forks** (`verdict.mjs` wire-vs-remove, `genimg.ts` adopt-vs-leave-out) and **one owner flag that must NOT be auto-edited** (the global `~/CLAUDE.md` transparency contradiction).

The test infrastructure is already shaped for this work. `engine/verify/clean-test.mjs` Assertion 8 already bans dated provenance — but **only over `criterion/` + `doctrine/`**; extending that allowlist to `primitives/` + `research/` is the HYG-02 verification gap. `engine/verify/links-test.mjs` already excludes `docs/genesis/`, so archiving the 5 files cannot break it **as long as no live file references them** — verified: only `flow-fix-no-library-bias.md` is live-cited (6 sites). All four suites are GREEN right now (clean-test, links-test, evaluator/test, verify/test) and must stay GREEN.

**Primary recommendation:** Archive the 5 genesis files to `docs/genesis/ARCHIVE/` (move, don't delete); de-date in place by stripping date tags while preserving every timeless rule (and edit the INDEX generator, not INDEX.md); make `imagery-tiers.md` the ONE in-harness image source and fix the two in-harness contradictions (`brand-prompting.md §1.1`, and confirm `principles.md:34` already points to it); **REMOVE** `verdict.mjs`+`test.mjs` (dead code, no caller — conservative default), and **LEAVE genimg.ts OUT** (owner's global tool, untracked) — both flagged to the owner as forks. FLAG the global `~/CLAUDE.md` to the owner; do not touch it.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Build/run history archival | Repo / docs filesystem | — | `docs/genesis/` is dead build history; archive is a `git mv` + README, not code |
| De-date reference material | Doc content (`primitives/`, `research/`) | Generator (`scripts/primitives-index.ts`) | INDEX.md is generated — its wording must change at the generator source |
| Image-model routing SSOT | Doctrine + primitives (`imagery-tiers.md`) | research (`brand-prompting.md` references it) | One canonical table; others become pointers |
| Evaluator scoring | Engine (`engine/evaluator/`) OR orchestration (`critique` skill) | — | The genuine fork: is scoring deterministic code or an agent process? |
| Image generation | scripts (`genimg.ts`) OR not-the-organism | owner global doctrine (`~/CLAUDE.md`) | The genuine fork: harness tool vs owner's personal cross-project tool |
| Hygiene verification | Engine verify (`clean-test.mjs`, `links-test.mjs`) | — | Extend existing static-grep guards; same idiom |

---

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| HYG-01 | Build/run history archived out, only load-bearing docs remain | §1 Genesis Archive — 5 confirmed-orphan files to move; flow-fix (6 live cites) stays; `state/runs/` already gone (Phase 2) |
| HYG-02 | Reference material timeless; ONE correct image table; gpt-image-1.5 contradiction resolved | §2 De-date Inventory (every file:line) + §3 The ONE Image Table (collapse map + contradiction precisely documented) |
| HYG-03 | Orphans wired or removed — verdict.mjs, genimg.ts home, .gitkeep, library/ leftovers | §4 verdict.mjs verdict + §5 genimg.ts verdict + §6 .gitkeep list; library/ leftovers already fixed in Phase 5 (links-test GREEN) |

---

## 1. Genesis Archive (HYG-01)

**Verified by grep** (live refs, excluding `.planning/` and self):

| File | Lines | Live citations (outside genesis dir) | Verdict |
|------|-------|--------------------------------------|---------|
| `flow-fix-no-library-bias.md` | 45 | **6 live cites** — `CLAUDE.md:17`, `.claude/skills/retro/SKILL.md:8`, `doctrine/principles.md:8,11`, `doctrine/pipeline.md:33`, `doctrine/orchestration.md:48`, `doctrine/gates.md:25` | **KEEP** (load-bearing) |
| `cloud-research-brief.md` | 230 | NONE | ARCHIVE |
| `design-spec.md` | 249 | NONE live (only `RESEARCH-agentic-architecture.md` references it, intra-genesis — moves together) | ARCHIVE |
| `plan-phase-1.md` | 490 | NONE (it references `design-spec.md` intra-genesis) | ARCHIVE |
| `plan-phase-2.md` | 28 | NONE | ARCHIVE |
| `RESEARCH-agentic-architecture.md` | 112 | NONE live (only `design-spec.md:4` references it, intra-genesis — moves together) | ARCHIVE |

The 5 archive candidates reference each other (`plan-phase-1`→`design-spec`, `design-spec`→`RESEARCH-agentic-architecture`) but **nothing live** points at any of them. They move as a set; intra-set links stay valid inside `ARCHIVE/`.

**Recommended mechanism: MOVE, don't delete** (matches the Guardrail "prefer archive/move over delete"):
- `git mv docs/genesis/{cloud-research-brief,design-spec,plan-phase-1,plan-phase-2,RESEARCH-agentic-architecture}.md docs/genesis/ARCHIVE/`
- Write `docs/genesis/ARCHIVE/README.md`: one line stating only `flow-fix-no-library-bias.md` (parent dir) is load-bearing; the rest is executed/superseded build history kept for provenance, read by nothing live.

**links-test stays GREEN — verified two ways:**
1. `links-test.mjs` header + SCAN allowlist **explicitly excludes `docs/genesis/`** (line 26-28), so paths *inside* archived files are never existence-checked.
2. No live SCAN-surface file references the 5 archived paths (grep confirmed) — so no dangling link is created.
- One caveat to verify post-move: `research/README.md:13` says *"the agentic-architecture research… lives in `docs/genesis/`"* — this is **prose, not a backticked path token**, so links-test won't flag it; but for accuracy the planner may update it to `docs/genesis/ARCHIVE/` (cosmetic, non-blocking).

**Run histories:** `state/runs/` was deleted in Phase 2 (confirmed in git status: `D state/runs/...`). No in-harness run history remains. State explicitly in the plan: "None — `state/` tree removed in Phase 2."

---

## 2. De-date Inventory (HYG-02)

Every dated freshness-sweep tag / `VERIFIED 2026-` / dated-prose in `primitives/` + `research/`, with the strip action. **Principle: strip the DATE and the run-provenance ("dental-kids run", "cafe-la-pepita retro"), KEEP the timeless content** (the WHERE-to-hunt map, the how-to-steal technique, the verified endpoint slugs that are still the current route).

### primitives/sources.md
| Line | Dated content | Action |
|------|---------------|--------|
| `:4` | "`research/sources-verified.md` **(2026-06-11)** — use its patterns verbatim" | Drop `(2026-06-11)`; keep the pointer + "use verbatim" |
| `:5` | "**Freshness sweep 2026-06-14 (dental-kids run):**" entire paragraph | Strip the dated header + run tag. The *content* (which galleries/sites are live/fetchable) is run-specific archaeology — but the harness law is "hunt fresh every run" (principles #6), so a *frozen* sweep result contradicts that. **Recommend: delete the dated sweep paragraph entirely** (it is exactly the "stored what-was-found" the harness forbids); the WHERE-to-hunt tables below stay |
| `:64` | "Freshness note **(2026-06-11, cafe-la-pepita sweep)**: CSS scroll-driven… (2026-06-11)" | Strip dates + run tag; the *technique facts* (CSS scroll-driven ships in all browsers, GSAP for pinning, Lenis standard) are timeless-enough to keep as neutral motion guidance, OR move to `research/motion-stack.md`. Recommend: strip dates, keep the neutral technique sentence |
| `:72` | "Generative / shader references **(Miguel's law, 2026-06-12:** …)" | Strip date; keep "Miguel's law" attribution + the quote (it's a standing rule, not a dated event) |

### primitives/patterns/imagery-tiers.md  (the canonical table — but itself heavily dated)
| Line | Dated tag | Action |
|------|-----------|--------|
| `:3` | "Promoted from Miguel's harness feedback **(2026-06-11, post-cifra/lukas review)**" | Strip the parenthetical date+run; keep "from Miguel's feedback" or drop the provenance line entirely |
| `:7` | "**(REVISED — cafe-la-pepita retro, Miguel: "...")**" | Strip "REVISED — cafe-la-pepita retro,"; keep Miguel's quote + the rule |
| `:11` | "**VERIFIED 2026-06-14 (dental-kids run):** `fal-ai/birefnet`…" | Strip "VERIFIED 2026-06-14 (dental-kids run):"; **keep** the birefnet route (it is the current transparency answer — load-bearing) |
| `:12` | "**Generation quality notes (VERIFIED 2026-06-14):**" | Strip the VERIFIED tag; keep the quality notes (timeless technique) |
| `:14` | "**…(VERIFIED 2026-06-14, dental-kids re-run).**" | Strip the tag; keep the Nano-Banana-Pro routing (current fallback truth) |
| `:17` | "**…(VERIFIED 2026-06-14):**" | Strip the tag; keep the PIL flood-fill technique |
| `:21` | "**REVISED (cafe-la-pepita retro):**" | Strip "REVISED (cafe-la-pepita retro):"; keep the 3 product-shot rules |
| `:29` | "(Miguel, 2026-06-12)" | Strip the date; keep "Miguel" attribution |
| `:36` | "fal schema notes (**verified 2026-06-12** — saves a 422 round-trip)" | Strip the date; keep the schema notes (current API shape) |

> **Note:** imagery-tiers.md is "canonical" in CONTENT but is the single most date-encrusted file. De-dating it is the bulk of HYG-02's edit volume. The *content* is current and load-bearing — only the `VERIFIED 2026-` / run-name tags go.

### primitives/INDEX.md  (AUTO-GENERATED — do not hand-edit)
| Line | Dated/stale wording | Action |
|------|---------------------|--------|
| `:15` | "where to hunt for fresh references (**verified source map**)" | "verified" implies dated provenance. **Edit `scripts/primitives-index.ts:36`** (the generator string), not INDEX.md — INDEX.md says "Generated by scripts/primitives-index.ts — do not edit by hand." Recommend: change to "(the hunt map)" or "(where to hunt)". Then regenerate: `node scripts/primitives-index.ts`. INDEX has no date tags otherwise. |

### research/README.md
| Line | Dated content | Action |
|------|---------------|--------|
| `:3` | "**Verified, citation-backed** research" | Keep — describes the doc class, not a date |
| `:7` | table row links to `2026-06-11-foundation.md` (dated FILENAME) | If the founding doc is renamed/archived (see below), update this row |
| `:8` | links to `sources-verified.md` | Keep link; the file's internal `Date:` is what gets stripped |

### research/2026-06-11-foundation.md  (dated FILENAME + dated body)
- `:3` `**Date:** 2026-06-11 · **Method:** …` and many "3-0 verified" cells.
- Live refs: ONLY `research/README.md:7` + `vlm-critique.md:3` ("Resolves: `research/2026-06-11-foundation.md §4`"). **No skill/agent consumes it.**
- **This is founding archaeology, not live craft reference.** Two clean options for the planner:
  - **(A) Archive it** to `docs/genesis/ARCHIVE/` alongside the other founding docs (it IS founding research) → but then `vlm-critique.md:3` + `README.md:7` need repointing. Cleaner conceptually.
  - **(B) De-date in place**: strip `:3` `**Date:**`, rename the file to `foundation.md` (drop the dated filename), update `README.md:7` + `vlm-critique.md:3`.
  - **Recommend (B)** — keep it in `research/` (it backs vlm-critique's lineage) but drop the dated filename + date line. Renaming a file referenced by exactly 2 known sites is low-risk and grep-verifiable.

### research/sources-verified.md  (dated FILENAME-adjacent + dated body)
- `:1-3` title + `**Date:** 2026-06-11`; `:86` "latest v12.15.0 **(2026-05-21)**".
- Live refs: `README.md:8` + `primitives/sources.md:4`. **Consumed verbatim by the bench hunt** (it holds working URL patterns) — load-bearing.
- Action: strip `:3` `**Date:** 2026-06-11`; strip the `(2026-05-21)` version-date at `:86` (or keep version, drop date). **Keep the URL patterns** (the load-bearing content). Filename has no date prefix — no rename needed.

### research/brand-prompting.md
| Line | Dated content | Action |
|------|---------------|--------|
| `:3` | "*Researched **June 2026**. ~18 sources… Updated **2026-06-14** with owner correction…*" | Strip both dates; keep "owner correction on brand-guide workflow" as a standing note or drop |
| `:7` | "## 0. Brand identity workflow — OWNER LAW **(2026-06-14 correction)**" | Strip "(2026-06-14 correction)"; keep "OWNER LAW" + the workflow |
| `:122` | "Reference-seeded generation — the Dribbble loop **(Miguel, 2026-06-12)**" | Strip the date; keep "Miguel" attribution |
| `:51-58` | **§1.1 model-routing table — see §3 (CONTRADICTION)** | Collapse to a pointer to `imagery-tiers.md` (the gpt-image-1.5 row is WRONG here) |

### research/motion-stack.md
- `:1` "# Motion Stack Research — The Studio **(June 2026)**". Action: strip "(June 2026)" from the title. Body is timeless technique (verify no other dates — grep found none).

### research/vlm-critique.md
- `:2` `**Date:** 2026-06-11`; `:3` `**Resolves:** research/2026-06-11-foundation.md §4`.
- Live refs: `critique/SKILL.md:19` + `rubric.md:25` — **LAW, load-bearing.** Action: strip `:2` `**Date:**`; update `:3` if the foundation file is renamed (option B above).

**What STAYS (the preservation manifest for HYG-02):**
- All WHERE-to-hunt tables in `sources.md` (Miguel's source list, galleries, component libs, motion refs, shader galleries, type/color, brand/packaging).
- All how-to-steal technique in `brand-prompting.md` (T-1..T-7 templates, packaging vocabulary, lens table, character consistency).
- The current image-routing facts in `imagery-tiers.md` (birefnet transparency, Nano-Banana-Pro fallback, the 5 tiers).
- The URL patterns in `sources-verified.md`; the motion stack in `motion-stack.md`; the rubric mitigations in `vlm-critique.md`.
- Only DATES, `VERIFIED 2026-` tags, and run-names ("dental-kids run", "cafe-la-pepita retro", "streetwear-store/PARCERO retro" at `commerce-presence.md:27`) GO.

> **Also flag:** `primitives/patterns/commerce-presence.md:3,27` and `product-photography.md:3` carry "Origin: …retro (2026-06-12/14)" run-provenance. CONTEXT scopes HYG-02 to "sources.md, patterns/*" — **these two patterns are in `patterns/` and in scope.** Strip the dated "Origin:" lines (keep the LAW-grade rule bodies).

---

## 3. The ONE Image Table (HYG-02 — the contradiction, precisely)

### Four tables exist; one is canonical:

| Source | Status | Transparency route it states |
|--------|--------|------------------------------|
| `primitives/patterns/imagery-tiers.md:11` | **CANONICAL, CURRENT** | "gpt-image-1.5 unavailable on this fal account → `fal-ai/birefnet` (generate-then-remove-background)" |
| `doctrine/principles.md:34` | Already a POINTER (Phase 5 fixed the `library/` token) | "transparency → generate-then-remove-background, **since gpt-image-1.5 is unavailable on this account**" — **ALREADY CORRECT + already routes to imagery-tiers.md** |
| `research/brand-prompting.md:51-58 (§1.1)` | **IN-HARNESS CONTRADICTION** | "Any PNG with transparent background → **`openai/gpt-image-1.5`**" ← WRONG, contradicts canonical |
| `~/CLAUDE.md` (GLOBAL, outside repo) | **OWNER'S FILE — FLAG, DO NOT EDIT** | ":10,14,31 use `gpt-image-1.5` for transparency" ← stale, but it's the owner's personal cross-project file |

### Precise statement of the contradiction:
- The harness's **verified truth** (`imagery-tiers.md`): `openai/gpt-image-1.5` is **unavailable on this fal account**; transparency = generate on flat ground (`fal-ai/flux/dev` or `gpt-image-2`) then background-remove with `fal-ai/birefnet`.
- The **global `~/CLAUDE.md`** still routes "any transparent PNG → `openai/gpt-image-1.5`" and `genimg.ts --type transparent` implements exactly that (it calls model `gpt-image-1`).
- The **in-harness `brand-prompting.md §1.1`** *also* still says `openai/gpt-image-1.5` for transparency — a live contradiction **inside the organism** that IS in scope to fix.

### Recommended collapse:
1. **`imagery-tiers.md` is the ONE in-harness image source** (after de-dating per §2). Make this explicit at the top: "Canonical image-model routing — every other doc references this, never restates it."
2. **`principles.md:34`** — already a correct pointer; leave as-is (verified date-clean, so it won't trip clean-test Assertion 8). No table to collapse here, just confirm it stays a pointer.
3. **`brand-prompting.md §1.1`** — replace the routing table (lines 51-58) with a one-line pointer: "Model routing is canonical in `primitives/patterns/imagery-tiers.md` — see it, don't restate." Removes the gpt-image-1.5 in-harness contradiction. (Keep §1.2 quality tiers, §1.3+ prompt anatomy — those are timeless and not duplicated.)
4. **`~/CLAUDE.md`** — **FLAG TO OWNER, DO NOT EDIT.** It is the owner's personal cross-project file outside this repo; silently editing it violates the Guardrail. Surface it as an owner decision (see Owner Decisions Needed).

**After collapse, verify (new clean-test assertion):** no in-harness file under `primitives/` or `research/` contains `gpt-image-1.5` as a transparency route except where imagery-tiers.md documents *why it's unavailable*. (Anchor the regex to the routing form, not the bare token, to avoid flagging the "unavailable" explanation — same collision-guard discipline as existing Assertion 8.)

---

## 4. verdict.mjs Verdict (HYG-03 — GENUINE OWNER FORK)

**Is it called by anything? — grep result (this session):**
- `scoreVerdict` / `selectWinner` / `DEFAULT_RUBRIC` / `verdict.mjs` referenced ONLY in:
  - `engine/evaluator/verdict.mjs` (self)
  - `engine/evaluator/test.mjs` (its own unit test — GREEN)
  - `engine/README.md:12,14,15,17` (DOCUMENTATION describing it as part of the critique loop)
- **ZERO skill, agent, or hook invokes it.** It is tracked in git (`git ls-files` confirms), unit-tested, and documented — but never wired into a runtime path.

**How the evaluator actually runs (read `critique/SKILL.md`):**
- Pass B is described as "a separate skeptical **evaluator** scores the build… **navigating the live page**" — an **AGENT process**, not a script call.
- `engine/README.md:17` claims the loop "scores via `verdict.mjs`" — but the SKILL.md (the actual orchestration) **never calls it**. The README describes an intended wiring that was never implemented in the skill.
- Contrast with `slop-detector/detect.mjs`, which `critique/SKILL.md:13` invokes explicitly (`node engine/slop-detector/detect.mjs …`). detect.mjs is genuinely wired; verdict.mjs is not.

**Recommendation: REMOVE** `verdict.mjs` + `engine/evaluator/test.mjs` (and the `engine/evaluator/` dir if empty after, minus its `.gitkeep` which is removed in §6 anyway).
- **Rationale:** The conservative default from CONTEXT is "remove dead code unless wiring is trivial and the harness genuinely needs deterministic scoring." The evaluator runs as an AGENT scoring against `rubric.md` (the SSOT for weights/thresholds) — the agent applies the rubric directly. A parallel `DEFAULT_RUBRIC` constant in code is a **second home for the same weights** (an SSOT violation in waiting). Keeping a tested-but-uncalled scorer implies a code path that doesn't exist — the exact "imply no dead code path" the CONTEXT wants gone.
- **If removed:** also strip the `engine/README.md:12-17` paragraph describing it (otherwise README becomes a dangling description). Verify `engine/evaluator/test.mjs` removal doesn't break `verify/test.mjs` (it's a standalone runner — confirmed separate).
- **The WIRE alternative** (if owner wants deterministic scoring): add `node engine/evaluator/verdict.mjs` as a Pass-B step in `critique/SKILL.md` parallel to detect.mjs, and have the evaluator agent emit its verdict JSON to a file that verdict.mjs validates+scores. This is real new wiring (non-trivial) and re-homes the rubric weights — only do it if the owner wants the determinism.

**→ This is an OWNER DECISION** (see Owner Decisions Needed). One-line question below.

---

## 5. genimg.ts Verdict (HYG-03 — GENUINE OWNER FORK)

**Called by any harness skill? — grep result (this session):** `genimg` appears **NOWHERE** outside `scripts/genimg.ts` itself (excluding `.planning/`). Zero harness callers. The only doctrine that references it is the **global `~/CLAUDE.md`** (the owner's personal file, lines 22-35).

**Git status:** `?? scripts/genimg.ts` — **UNTRACKED.** It is not committed to the harness.

**What it does (read the file):** A unified image-gen CLI. Routing: `illustration`→Flux/fal, `photo`→gpt-image-2/OpenAI, `transparent`→**`gpt-image-1`** (comment says gpt-image-1.5), `placeholder`→SVG stub. **Its routing matches the GLOBAL `~/CLAUDE.md`, NOT the canonical `imagery-tiers.md`** — it uses gpt-image-1 for transparency (the contradicted route) and assumes `OPENAI_API_KEY` (which imagery-tiers.md:14 notes is often absent on the fal-only setup, where Nano-Banana-Pro is the route).

**Recommendation: LEAVE OUT** (do not adopt, do not delete).
- **Rationale:** It is the owner's GLOBAL tool, referenced only by the owner's GLOBAL `~/CLAUDE.md`, and it is **untracked** — meaning the owner never committed it to the organism. Its routing is built around the *global* doctrine (gpt-image-1.5 + OPENAI_API_KEY), which **contradicts** the harness's verified routing. Adopting it would import the contradiction and a second routing home into the organism. The harness's image phases already work via the agents (brand/illustrator/product-photographer) dispatching against `imagery-tiers.md` + `brand-prompting.md` — they don't need this CLI.
- **Do NOT delete it** — it's an untracked owner file; deleting an untracked file is irrecoverable (no git history) and it lives with the owner's global workflow. Leaving it untracked is the safe state; it simply isn't part of the harness.
- **The ADOPT alternative** (if owner wants a harness image CLI): track it (`git add`), **reconcile its routing with `imagery-tiers.md`** (transparent→birefnet pipeline + Nano-Banana-Pro fallback, not gpt-image-1.5), and wire the brand/illustration/photography skills to call it. This is real work + a routing rewrite — only if the owner wants a committed CLI in the organism.

**→ This is an OWNER DECISION** (see Owner Decisions Needed). One-line question below.

---

## 6. .gitkeep Removals (HYG-03 — pure mechanics)

All 6 `.gitkeep` files sit in dirs now populated with real files (verified `ls -A`):

| `.gitkeep` path | Dir now contains | Remove? |
|-----------------|------------------|---------|
| `scripts/.gitkeep` | capture.ts, extract.ts, genimg.ts, hunt.ts, mech-check.mjs, motion-capture.ts, primitives-index.ts | ✓ |
| `.claude/hooks/.gitkeep` | entrypoint-links.test.mjs, gate-guard.mjs, gate-guard.test.mjs, README.md | ✓ |
| `primitives/patterns/.gitkeep` | commerce-presence.md, imagery-tiers.md, product-photography.md | ✓ |
| `engine/evaluator/.gitkeep` | test.mjs, verdict.mjs *(may be empty after §4 REMOVE — then remove the dir too)* | ✓ |
| `engine/verify/.gitkeep` | clean-test.mjs, gate-check.mjs, links-test.mjs, test.mjs | ✓ |
| `engine/slop-detector/.gitkeep` | __fixtures__, detect.mjs, test.mjs | ✓ |

`git rm` all six. **Caveat:** if §4 REMOVE empties `engine/evaluator/`, decide whether to keep the empty dir (then its `.gitkeep` must STAY) or remove the dir entirely (preferred — no dead dir). The planner should sequence §4 before deciding on `engine/evaluator/.gitkeep`.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Detecting dated provenance in primitives/research | A new bespoke linter | **Extend `clean-test.mjs` Assertion 8** — add `primitives/` + `research/` files to its corpus | The regex set (anchored to provenance FORM, collision-guarded) already exists and is proven; reuse it |
| Verifying one image table | A diff tool | A grep assertion in clean-test (no gpt-image-1.5 transparency-route outside imagery-tiers' "unavailable" note) | Same static-grep idiom as every other assertion |
| Verifying genesis archive didn't break links | Manual link audit | **`links-test.mjs` already covers it** (excludes genesis, checks live surface) — just run it post-move | It's the standing guard from Phase 5 |
| Moving files | `rm` + recreate | `git mv` | Preserves history; matches archive-over-delete |

**Key insight:** Phase 6 needs almost **zero new test machinery** — the two verify guards are already shaped for it. The only additions are (a) widening Assertion 8's file list, (b) one image-SSOT assertion. Don't build a new test harness; there is no package.json / test runner (plain-node `check()` idiom).

---

## Common Pitfalls

### Pitfall 1: Hand-editing the auto-generated INDEX.md
**What goes wrong:** You strip "verified source map" from `primitives/INDEX.md`; next `node scripts/primitives-index.ts` run regenerates the stale wording.
**How to avoid:** Edit `scripts/primitives-index.ts:36` (the generator string), then regenerate. The file says "do not edit by hand."
**Warning sign:** INDEX.md changes appear in a diff without a corresponding generator change.

### Pitfall 2: Date-regex collision (the #1 trap, already documented in clean-test)
**What goes wrong:** A naive `\d{4}-\d{2}-\d{2}` strip over primitives deletes a *legitimate* hex/version/URL that happens to contain a date, or flags "verified" the concept-word vs "VERIFIED 2026-" the tag.
**How to avoid:** Anchor every new sediment regex to the provenance FORM (`VERIFIED\s+\d{4}-`, `\(.*retro\)`, `Date:\s*\d{4}`), never the bare word — mirror clean-test's existing collision-guard (lines 156-163). Keep concept words ("Verified, citation-backed research" in README:3) alive.
**Warning sign:** clean-test PRESERVATION-style assertion goes RED after a strip.

### Pitfall 3: Stripping content, not just dates (over-strip)
**What goes wrong:** "Strip the dated sweep" turns into deleting the WHERE-to-hunt tables or the birefnet route.
**How to avoid:** The de-date is surgical — only the date tags, `VERIFIED 2026-`, and run-names go. Add a PRESERVATION assertion (mirror clean-test Assertion 7 / links-test preservation proxy): grep that `birefnet`, `Nano Banana`, the source tables, T-1..T-7 still exist after the strip.
**Warning sign:** primitives/research line count drops far more than the ~20 dated lines warrant.

### Pitfall 4: Renaming foundation.md without updating its 2 referrers
**What goes wrong:** Rename `2026-06-11-foundation.md`→`foundation.md`; `vlm-critique.md:3` + `README.md:7` now dangle → links-test RED (both are in the SCAN allowlist).
**How to avoid:** Update both referrers in the same commit as the rename. Grep `2026-06-11-foundation` after → zero hits.

### Pitfall 5: Removing verdict.mjs but leaving its README description
**What goes wrong:** Delete `verdict.mjs`; `engine/README.md:12-17` still describes `scoreVerdict`/`selectWinner` → a doc describing nonexistent code.
**How to avoid:** Strip the README paragraph in the same change. (engine/README.md is NOT in links-test SCAN, so it won't auto-flag — manual diligence required.)

### Pitfall 6: Removing engine/evaluator/.gitkeep while the dir is still needed
**What goes wrong:** If §4 keeps verdict.mjs (WIRE), the dir is populated → remove .gitkeep. If §4 removes everything → remove the whole dir. Removing .gitkeep from a soon-empty dir leaves a dir git won't track.
**How to avoid:** Sequence the verdict.mjs decision before the .gitkeep removal for that one dir.

---

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | **None** — plain-node assertion scripts (`check()` helper, `process.exit(pass?0:1)`). No package.json, no test runner. |
| Config file | none |
| Quick run command | `node engine/verify/clean-test.mjs` (or `links-test.mjs`) |
| Full suite command | `node engine/verify/clean-test.mjs && node engine/verify/links-test.mjs && node engine/verify/test.mjs && node engine/evaluator/test.mjs` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| HYG-01 | Genesis archived, no live link broken | link guard | `node engine/verify/links-test.mjs` | ✅ (covers it; archive excluded by design) |
| HYG-02 | No dated provenance in primitives/research | static grep | `node engine/verify/clean-test.mjs` | ⚠️ EXISTS but corpus = criterion+doctrine ONLY → **Wave 0: widen Assertion 8 to primitives/+research/** |
| HYG-02 | ONE image table (no gpt-image-1.5 transparency route in-harness) | static grep | `node engine/verify/clean-test.mjs` | ❌ Wave 0 — new assertion |
| HYG-02 | Timeless content preserved (birefnet, source tables, T-templates) | static grep | `node engine/verify/clean-test.mjs` | ❌ Wave 0 — new PRESERVATION assertion (anti-over-strip) |
| HYG-03 | verdict.mjs resolved (removed → its test gone; wired → called) | n/a (removal) or skill grep | suite still GREEN after removal | ✅ (suite) |
| HYG-03 | .gitkeep removed from populated dirs | filesystem | `find . -name .gitkeep` returns only legitimately-empty dirs | ✅ (find) |

### Sampling Rate
- **Per task commit:** `node engine/verify/clean-test.mjs` (the file most edited this phase).
- **Per wave merge:** full suite (4 scripts above) — all must be GREEN.
- **Phase gate:** full suite GREEN + `git grep -nE "VERIFIED 2026-|[0-9]{4}-[0-9]{2}-[0-9]{2}" primitives/ research/` returns only legitimately-timeless hits (none, ideally) before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] `engine/verify/clean-test.mjs` — widen Assertion 8's corpus to include `primitives/sources.md`, `primitives/patterns/*.md`, `research/*.md` (RED-first: it'll fail on the current dated tags, GREEN after the de-date).
- [ ] `engine/verify/clean-test.mjs` — new image-SSOT assertion: no `gpt-image-1.5` transparency-routing token in `brand-prompting.md` / `principles.md` (collision-guarded against imagery-tiers' "unavailable" note).
- [ ] `engine/verify/clean-test.mjs` — new PRESERVATION assertion: `birefnet`, `Nano Banana`, Miguel's source list, `T-1`..`T-7` still grep-present after the strip (anti-over-strip safety net).
- [ ] No new framework install — plain-node idiom already in place.

*(The de-date / archive / orphan EDITS turn the RED Wave-0 assertions GREEN — same RED-first rhythm as Phases 2-5.)*

---

## Owner Decisions Needed

These are genuine product forks, not mechanics. The planner/orchestrator should checkpoint with the owner before executing (or proceed on the stated recommendation if the owner defers).

| # | Fork | Recommendation | One-line owner question |
|---|------|----------------|-------------------------|
| **O1** | `engine/evaluator/verdict.mjs` (+ test.mjs): WIRE into critique vs REMOVE as dead code | **REMOVE** — no caller; evaluator runs as an agent against `rubric.md`; the code duplicates the rubric weights (SSOT risk). Conservative default per CONTEXT. | "The evaluator scoring code (`verdict.mjs`) is tested but never called by any skill — the critique evaluator scores as an agent. Remove it as dead code, or wire it in as a deterministic scoring step?" |
| **O2** | `scripts/genimg.ts` (untracked): ADOPT into harness vs LEAVE OUT | **LEAVE OUT** — owner's global tool, untracked, routing matches the global `~/CLAUDE.md` (gpt-image-1.5), which contradicts the harness's verified routing. Don't import the contradiction; don't delete an untracked owner file. | "`genimg.ts` is your global image CLI (untracked, used by your `~/CLAUDE.md`), not called by any harness skill, and its transparency routing contradicts the harness. Leave it as your personal tool, or adopt + reconcile it into the organism?" |
| **O3** | Global `~/CLAUDE.md` transparency contradiction (says gpt-image-1.5; harness-verified says it's unavailable) | **FLAG ONLY — DO NOT EDIT.** It's your personal cross-project file outside this repo. | "Your global `~/CLAUDE.md` routes transparency to `gpt-image-1.5`, but this account doesn't have it — the harness uses flux/gpt-image-2 + birefnet. Want to update your global file to match? (I won't touch it without your say-so.)" |

---

## Scope & Risk

**In scope, pure mechanics (do without checkpoint):**
- Archive 5 genesis files (move to ARCHIVE/ + README).
- De-date primitives/ + research/ (strip dates, keep content; edit INDEX generator).
- Collapse brand-prompting §1.1 → pointer to imagery-tiers.md; confirm principles.md:34 stays a pointer.
- Remove 6 .gitkeep files.
- Extend clean-test (Assertion 8 corpus + image-SSOT + preservation).

**In scope, owner forks (checkpoint per Owner Decisions):** verdict.mjs (O1), genimg.ts (O2), global CLAUDE.md flag (O3).

**Out of scope / DO NOT TOUCH (Guardrails):**
- Engine LOGIC: `gate-check.mjs`, `engine/state.mjs`, `slop-detector/detect.mjs` and their tests (wired, GREEN — never regress).
- The pipeline spine, the capability→model table (`orchestration.md`).
- Phases 1-5 outcomes (criterion/doctrine de-historicization, skill thinning, dead-link fixes).
- `~/CLAUDE.md` (owner's global file — flag, never edit).
- `flow-fix-no-library-bias.md` (load-bearing, 6 live cites).

**Risk: owner has unrelated WIP in primitives/ + research/.**
git status shows these files already MODIFIED in the working tree: `primitives/sources.md`, `primitives/patterns/{commerce-presence,imagery-tiers}.md`, `research/brand-prompting.md`, plus criterion/doctrine files. **These overlap exactly the files Phase 6 edits.** The planner must instruct **per-hunk staging** (`git add -p`) so the de-date commits don't sweep up the owner's unrelated in-flight edits. Verify the working tree state at execution time before any bulk edit; consider stashing/coordinating with the owner first. (Note: interactive `git add -i` is unavailable in this harness — use `git add -p` non-interactively or explicit path staging.)

**Risk: deleting an untracked file (genimg.ts) is irrecoverable.** Recommendation LEAVE OUT avoids this entirely. Never `rm` an untracked owner file in this phase.

---

## Sources

### Primary (HIGH confidence — verified this session)
- Live files read in full: `06-CONTEXT.md`, `DIAGNOSIS.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `~/CLAUDE.md`, `primitives/patterns/imagery-tiers.md`, `primitives/sources.md`, `primitives/INDEX.md`, `doctrine/principles.md`, `research/brand-prompting.md`, `research/README.md`, `engine/evaluator/verdict.mjs`, `scripts/genimg.ts`, `.claude/skills/critique/SKILL.md`, `engine/verify/clean-test.mjs`, `engine/verify/links-test.mjs`.
- grep audits (this session): genesis live-citation map; verdict.mjs / genimg.ts caller search; dated-tag inventory across primitives/+research/; INDEX generator string; clean-test corpus scope.
- Suite run (this session): clean-test PASS, links-test PASS, evaluator/test PASS, verify/test PASS.
- `git ls-files` + `git status --porcelain`: verdict.mjs tracked; genimg.ts untracked; primitives/research files have owner WIP.

### Secondary
- `engine/README.md:12-17` (the doc claiming verdict.mjs is wired — contradicted by the actual SKILL.md).

## Metadata

**Confidence breakdown:**
- Genesis archive list: HIGH — grep-verified zero live citations for the 5; 6 cites for flow-fix.
- De-date inventory: HIGH — every file:line read directly.
- Image table contradiction: HIGH — all 4 tables read; contradiction is literal.
- verdict.mjs orphan status: HIGH (it IS uncalled) — but WIRE-vs-REMOVE is an owner judgment (LOW on which the owner picks).
- genimg.ts orphan status: HIGH (zero harness callers, untracked) — ADOPT-vs-LEAVE is an owner judgment.
- .gitkeep removals: HIGH — `ls -A` confirms every dir populated.
- Verification approach: HIGH — extends proven existing guards.

**Research date:** 2026-06-15
**Valid until:** stable until the working tree changes (owner WIP overlaps the targets — re-verify file state at execution time).
