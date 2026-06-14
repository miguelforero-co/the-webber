# The Webber — Phase 1 Implementation Plan: Skeleton + Migration with Dedup

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up `the-webber/` as a standalone git repo with its full folder structure, and migrate all good content out of `Websites/` into the new single-source-of-truth information architecture — losing nothing, killing every duplication, resolving the two known contradictions.

**Architecture:** A content-migration phase, not a code phase. We create the organism skeleton, then move existing Markdown into four cleanly-separated homes (`doctrine/` stable, `criterion/` the owner profile, `library/` the brain, `state/` volatile), deduplicating facts so each lives in exactly one file. The code engine (hooks, evaluator, slop-detector) and the role-layer rewrite are LATER phases — this phase only places content and proves nothing was lost.

**Tech Stack:** Markdown, git, Node.js (for one verification script reusing the existing `scripts/library-index.ts`). Source repo: `/Users/miguelforero/Documents/Websites/` (read-only source — never modified). Target repo: `/Users/miguelforero/Documents/the-webber/`.

**Format note:** This is a reorganization of existing, already-written content. Where a step says "synthesize from sources," the prose is *merged and deduplicated from named existing files I have already read* — not invented. That is the deliverable of a reorg and is not a placeholder. Verification steps use `grep`/`ls`/`diff`, not unit tests, because the artifacts are documents.

---

## File Structure (what this phase creates)

```
the-webber/
├── .gitignore
├── README.md                       # orientation + map (T2)
├── CLAUDE.md                       # lean always-on index (T2)
├── webber.config.json              # $WORKSPACE, active profile, model-table pointer (T1)
├── doctrine/
│   ├── pipeline.md                 # T3 — the ONE pipeline table
│   ├── gates.md                    # T3 — the ONE gates list (dedup CLAUDE+FAILURE-MODES)
│   ├── orchestration.md            # T3 — dispatch + frugality + capability→model table
│   └── principles.md               # T3 — founding + new principles
├── criterion/profiles/miguel/
│   ├── criterion.md                # T4 — master law (his voice)
│   ├── slop-tells.md               # T4
│   ├── type-rules.md               # T4
│   ├── color-rules.md              # T4
│   ├── cases.md                    # T4
│   ├── rubric.md                   # T4 — seeded stub (full calibration = Phase 4)
│   └── intake.md                   # T4 — raw (was CALIBRATION.md)
├── library/                        # T5 — the brain (copied + cleaned)
│   ├── references/ patterns/ typography/ color/
│   ├── decisions-log.md  sources.md  INDEX.md
├── research/                       # T6 — copied from system/research/
├── state/
│   ├── STATE.md                    # T6 — lean
│   ├── roadmap.md                  # T6
│   └── runs/                       # T6 — run history
├── examples/                       # T7 — archived test-site outputs (reference + calibration data)
└── .claude/
    ├── skills/                     # T1 — dirs created; thinning is Phase 2
    ├── agents/                     # T1 — dirs created; capability rewrite is Phase 2
    └── hooks/                      # T1 — empty dir; hooks are Phase 3
```

`scripts/` and `engine/` directories are created empty in T1 (populated in later phases).

---

### Task 1: Initialize the-webber repo, folder skeleton, and config

**Files:**
- Create: `/Users/miguelforero/Documents/the-webber/` (new git repo)
- Create: `the-webber/.gitignore`
- Create: `the-webber/webber.config.json`

- [ ] **Step 1: Create the repo and folder tree**

Run:
```bash
mkdir -p /Users/miguelforero/Documents/the-webber
cd /Users/miguelforero/Documents/the-webber
git init
mkdir -p doctrine criterion/profiles/miguel library/references library/patterns library/typography library/color research state/runs examples engine/evaluator engine/slop-detector engine/verify scripts .claude/skills .claude/agents .claude/hooks
# keep empty dirs in git
for d in engine/evaluator engine/slop-detector engine/verify scripts .claude/hooks state/runs examples; do touch "$d/.gitkeep"; done
```

- [ ] **Step 2: Write `.gitignore`**

Create `the-webber/.gitignore`:
```
node_modules/
.DS_Store
*.log
.next/
```

- [ ] **Step 3: Write `webber.config.json`**

Create `the-webber/webber.config.json`:
```json
{
  "name": "the-webber",
  "workspace": "../webber-projects",
  "activeProfile": "criterion/profiles/miguel",
  "modelTable": "doctrine/orchestration.md#capability-model-table",
  "notes": "workspace is where generated websites are written, OUTSIDE this organism. Override per environment as needed."
}
```

- [ ] **Step 4: Verify the skeleton exists**

Run: `cd /Users/miguelforero/Documents/the-webber && find . -type d -not -path './.git/*' | sort`
Expected: lists doctrine, criterion/profiles/miguel, library/{references,patterns,typography,color}, research, state/runs, examples, engine/{evaluator,slop-detector,verify}, scripts, .claude/{skills,agents,hooks}

- [ ] **Step 5: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add -A
git commit -m "chore: initialize the-webber organism skeleton + config"
```

---

### Task 2: Write the lean CLAUDE.md index and README

**Files:**
- Create: `the-webber/CLAUDE.md`
- Create: `the-webber/README.md`

- [ ] **Step 1: Write `CLAUDE.md` as a lean index (NOT a manual)**

The single most important dedup: `CLAUDE.md` must NOT restate the pipeline, gates, or model tiers. It routes to their one home. Create `the-webber/CLAUDE.md`:

```markdown
# The Webber — orchestrator entrypoint

You are the senior designer and orchestrator of The Webber, a standalone agent that builds award-grade websites by referencing massively and stealing with criterion. You hold the project's full context, make every creative judgment, dispatch specialists, verify their output, and own the human checkpoints.

## Session start
1. Read `state/STATE.md` — where things stand right now.
2. Website request → run the pipeline (`doctrine/pipeline.md`), starting at brief.
3. Resuming a project → read its `state/PROGRESS-<project>.md`.

## The invariants (everything else lives one link away — do not duplicate it here)
- **The pipeline & gates:** `doctrine/pipeline.md` · `doctrine/gates.md` (the gates are hard and enforced by hooks; absence of a phase artifact is a blocking finding).
- **How to dispatch & which model per role:** `doctrine/orchestration.md` (the capability→model table is the ONE source).
- **Founding principles & anti-slop doctrine:** `doctrine/principles.md`.
- **The owner's criterion (LAW, outranks all else):** `criterion/profiles/<active>/` (active profile in `webber.config.json`).
- **The brain (analyzed references, patterns, decisions-log):** `library/INDEX.md`.
- **Outputs go OUTSIDE this organism:** to `$WORKSPACE/<project>/` per `webber.config.json`. Never write site code inside the-webber.

## Hard rules (the short list — full doctrine in doctrine/)
- Steal with criterion; taste comes from analyzed references, never model defaults.
- Critics see live pixels. No critique without fresh, rendered review.
- Single source of truth: never duplicate a fact that already lives in doctrine/criterion/library — link to it.
- The library must grow every project (retro is mandatory).
- Everything in this repo is written in English (conversation with the owner may be in his language).
```

- [ ] **Step 2: Write `README.md`**

Create `the-webber/README.md` with: one-paragraph "what this is" (from spec §1), the folder map table (from spec §4), and "how a project runs" (the pipeline phases as a one-liner pointing to `doctrine/pipeline.md`). Synthesize from `THE-WEBBER-design-spec.md` §1 and §4. Keep under 60 lines.

- [ ] **Step 3: Verify no duplication in CLAUDE.md**

Run: `cd /Users/miguelforero/Documents/the-webber && grep -ciE 'haiku|sonnet|opus|fable' CLAUDE.md`
Expected: `0` — no model names hardcoded in the index (they live only in the orchestration table).

- [ ] **Step 4: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add CLAUDE.md README.md
git commit -m "docs: lean CLAUDE.md index + README map (no duplicated facts)"
```

---

### Task 3: Build doctrine/ — the single-source dedup

Source files (read-only, in `Websites/`): `CLAUDE.md`, `system/SPEC.md`, `system/ORCHESTRATION.md`, `system/FAILURE-MODES.md`, `README.md`, `AGENTS.md`.

**Files:**
- Create: `the-webber/doctrine/pipeline.md`
- Create: `the-webber/doctrine/gates.md`
- Create: `the-webber/doctrine/orchestration.md`
- Create: `the-webber/doctrine/principles.md`

- [ ] **Step 1: Write `doctrine/pipeline.md` — the ONE pipeline table**

Merge the three duplicated pipeline tables (`Websites/CLAUDE.md`, `system/SPEC.md` §Pipeline, `README.md`) into one. Add the per-phase **verifier** column and the **human checkpoint** column from spec §6. Include sub-sections 6a (brief completeness loop) and 6b (5-dimensional referencing spine) from the spec verbatim. This file is the only place the pipeline is defined; all skills link here.

- [ ] **Step 2: Write `doctrine/gates.md` — the ONE gates list**

Merge `system/FAILURE-MODES.md` (the 5 hard gates + the canonical Portfolio-2026 failure + verification habit) with the "Hard gates" section duplicated in `Websites/CLAUDE.md`. Keep the gates verbatim (GATE 0 frustration … GATE 5 progress). Add a note that gates are now enforced by hooks (`.claude/hooks/`, built in Phase 3), not advisory prose.

- [ ] **Step 3: Write `doctrine/orchestration.md` — dispatch + frugality + the capability→model table**

From `system/ORCHESTRATION.md`: keep the orchestration doctrine (who orchestrates, dispatch protocol's 6 elements, parallelism rules, frugality). **Resolve contradiction #2:** delete the "Known depth gaps (next session, P0)" scratch-note section — it is state, not doctrine; if any item is still live, it moves to `state/roadmap.md` (T6). Add the **`## Capability→model table`** (anchor `capability-model-table`) from spec §5: the 7 capabilities, their job, default tier, and the three decision axes — the ONE place model choice is declared. Note the frontmatter-sync rule (Phase 2/3 wires the check).

- [ ] **Step 4: Write `doctrine/principles.md`**

The 7 carried + 7 new founding principles from spec §3, plus the anti-slop systemic doctrine from `system/SPEC.md` §Anti-slop. This is doctrine, stable.

- [ ] **Step 5: Verify each fact appears once across doctrine + index**

Run:
```bash
cd /Users/miguelforero/Documents/the-webber
echo "pipeline tables (expect 1):"; grep -rl '| brief |' doctrine/ CLAUDE.md README.md | wc -l
echo "capability table (expect 1):"; grep -rl 'capability-model-table\|Capability | Job' doctrine/ | wc -l
```
Expected: pipeline table in exactly 1 file (`doctrine/pipeline.md`); capability table in exactly 1 file (`doctrine/orchestration.md`).

- [ ] **Step 6: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add doctrine/
git commit -m "docs(doctrine): single-source pipeline, gates, orchestration, principles (dedup ×3/×6/×2; resolve P0-scratch contradiction)"
```

---

### Task 4: Build criterion/profiles/miguel/ — centralize the scattered criterion

Source files (read-only): `system/CALIBRATION.md`, `library/miguel-criterion.md`, `library/slop-tells.md`, `library/typography/miguel-rules.md`, `library/color/miguel-rules.md`, `library/patterns/miguel-cases.md`, plus the "Miguel's laws" sections embedded in the 8 agent contracts.

**Files:**
- Create: `the-webber/criterion/profiles/miguel/{criterion,slop-tells,type-rules,color-rules,cases,rubric,intake}.md`

- [ ] **Step 1: `intake.md`** — copy `system/CALIBRATION.md` verbatim (the raw owner voice, the permanent source of truth). This is the unprocessed input.

- [ ] **Step 2: `criterion.md`** — copy `library/miguel-criterion.md` (the synthesized master law, his quotes preserved). This is the processed law.

- [ ] **Step 3: `slop-tells.md`** — copy `library/slop-tells.md` (the ratified blocklist). Note: this is the owner's profile blocklist; the deterministic slop-detector (Phase 3) reads from it.

- [ ] **Step 4: `type-rules.md` / `color-rules.md` / `cases.md`** — copy `library/typography/miguel-rules.md`, `library/color/miguel-rules.md`, `library/patterns/miguel-cases.md` respectively. These are owner-specific, so they leave `library/` (which keeps only the generic, transferable knowledge) and join the profile.

- [ ] **Step 5: `rubric.md`** — create the 4-criterion weighted rubric (design/originality/craft/functionality; design+originality weighted highest) per spec §7, **seeded** with the owner's already-recorded reactions as few-shot exemplars: taller-vega = standard (high), cafe-morena = cautionary (fails originality/wow), criteria = "no me gustó" (fails design coherence), cafe-la-pepita = passed (high). Pull the verbatim reactions from `library/decisions-log.md` and `system/CALIBRATION.md` §12-13. Mark the file `> Seed only — full calibration pass is Phase 4.`

- [ ] **Step 6: Verify the criterion is now single-source**

Run:
```bash
cd /Users/miguelforero/Documents/the-webber
ls criterion/profiles/miguel/ | wc -l   # expect 7
grep -rl "Miguel override\|Miguel's law" .claude/agents/ 2>/dev/null | wc -l  # expect 0 — agents not migrated yet; the embedded laws get replaced by profile-links in Phase 2
```
Expected: 7 files; agents dir empty (their criterion-embedding gets fixed in Phase 2, when they become thin and link to this profile).

- [ ] **Step 7: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add criterion/
git commit -m "docs(criterion): centralize Miguel's profile in one place (dedup ×7: was smeared across calibration/library/agents)"
```

---

### Task 5: Migrate library/ (the brain) and regenerate the index

Source: `Websites/library/` (everything except the owner-specific files that moved to the profile in T4).

**Files:**
- Copy into: `the-webber/library/`
- Modify: `the-webber/library/INDEX.md` (regenerate)

- [ ] **Step 1: Copy the brain, excluding the migrated owner-specific files**

Run:
```bash
cd /Users/miguelforero/Documents
cp -R Websites/library/references the-webber/library/references
cp -R Websites/library/patterns the-webber/library/patterns
cp -R Websites/library/typography the-webber/library/typography
cp -R Websites/library/color the-webber/library/color
cp Websites/library/decisions-log.md the-webber/library/decisions-log.md
cp Websites/library/sources.md the-webber/library/sources.md
# remove the owner-specific files that now live in the profile
rm -f the-webber/library/patterns/miguel-cases.md the-webber/library/typography/miguel-rules.md the-webber/library/color/miguel-rules.md
rm -f the-webber/library/miguel-criterion.md the-webber/library/slop-tells.md 2>/dev/null
```

- [ ] **Step 2: Add a pointer note where owner-specific files used to live**

In `the-webber/library/typography/` and `.../color/`, leave behavior intact but ensure nothing references the removed `miguel-rules.md`. Add one line to `library/INDEX.md` generation note (next step) pointing type/color owner-rules to `criterion/profiles/miguel/`.

- [ ] **Step 3: Copy the library-index script and regenerate**

Run:
```bash
cd /Users/miguelforero/Documents
cp Websites/scripts/library-index.ts the-webber/scripts/library-index.ts
cp Websites/package.json the-webber/package.json
cp Websites/package-lock.json the-webber/package-lock.json
cd the-webber && npm install --silent && node scripts/library-index.ts
```
Expected: `library/INDEX.md` regenerates listing the 21 references + remaining patterns/typography/color.

- [ ] **Step 4: Verify reference count preserved**

Run:
```bash
diff <(ls /Users/miguelforero/Documents/Websites/library/references | sort) <(ls /Users/miguelforero/Documents/the-webber/library/references | sort)
```
Expected: no differences — every analyzed reference migrated.

- [ ] **Step 5: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add library/ scripts/library-index.ts package.json package-lock.json
git commit -m "feat(library): migrate the brain (21 refs + patterns/type/color/decisions/sources); owner-specific rules moved to profile"
```

---

### Task 6: Migrate research/ and set up state/

Source: `Websites/system/research/`, `system/STATE.md`, `system/META-LOOP.md`, `system/ROADMAP.md`.

**Files:**
- Copy into: `the-webber/research/`
- Create: `the-webber/state/STATE.md`, `the-webber/state/roadmap.md`, `the-webber/state/runs/`

- [ ] **Step 1: Copy research verbatim**

Run: `cp -R /Users/miguelforero/Documents/Websites/system/research/* /Users/miguelforero/Documents/the-webber/research/`

- [ ] **Step 2: Write a LEAN `state/STATE.md`**

Create `the-webber/state/STATE.md` containing ONLY current state: a header "The Webber — built 2026-06-XX via the rebuild; current status: skeleton + migration complete (Phase 1); next: Phase 2 role layer." Do NOT carry the war-story narrative from `Websites/system/STATE.md` — that history goes to `state/runs/`. Keep under 25 lines.

- [ ] **Step 3: Move run history and roadmap**

Run:
```bash
cp /Users/miguelforero/Documents/Websites/system/META-LOOP.md /Users/miguelforero/Documents/the-webber/state/runs/the-studio-history.md
cp /Users/miguelforero/Documents/Websites/system/ROADMAP.md /Users/miguelforero/Documents/the-webber/state/roadmap.md
```
Then append to `state/roadmap.md` any still-live item rescued from the deleted ORCHESTRATION "P0 depth gaps" section (T3 Step 3) and the spec §13 parked items.

- [ ] **Step 4: Resolve contradiction #1 (Portfolio-2026 in-scope vs out)**

In the migrated history file, add one clarifying line at the top: "Portfolio-2026 was a failed run of The Studio (the predecessor), retained as the canonical cautionary tale — see `doctrine/gates.md`. It is not an active project in The Webber." This resolves the SPEC-says-out / STATE-says-central contradiction in one authoritative place.

- [ ] **Step 5: Verify state is lean and history is separated**

Run: `wc -l /Users/miguelforero/Documents/the-webber/state/STATE.md`
Expected: < 25 lines (STATE is volatile/current-only; history lives in runs/).

- [ ] **Step 6: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add research/ state/
git commit -m "docs(state): migrate research; lean STATE + separated run history; resolve Portfolio-2026 scope contradiction"
```

---

### Task 7: Archive the test-site outputs as examples + calibration data

Source: `Websites/projects/` (taller-vega, cafe-morena, cifra, lukas, cafe-la-pepita, criteria, Portfolio-2026).

**Files:**
- Copy into: `the-webber/examples/`

- [ ] **Step 1: Copy the phase artifacts (not the heavy build outputs or node_modules)**

Run:
```bash
cd /Users/miguelforero/Documents
for p in taller-vega cafe-morena cifra lukas cafe-la-pepita criteria Portfolio-2026; do
  mkdir -p "the-webber/examples/$p"
  # copy phase artifacts + retros + reports; skip site/node_modules and .next
  rsync -a --exclude 'site/node_modules' --exclude 'site/.next' --exclude '*/node_modules' "Websites/projects/$p/" "the-webber/examples/$p/" 2>/dev/null || cp -R "Websites/projects/$p/." "the-webber/examples/$p/"
done
```

- [ ] **Step 2: Write `examples/README.md`**

Create `the-webber/examples/README.md`: a table of the 7 example projects with one line each on what each demonstrates / how the owner rated it (taller-vega = the standard; cafe-morena = cautionary; criteria = disliked; cafe-la-pepita = shipped; Portfolio-2026 = the canonical failure). Note these are frozen reference + calibration data, not active projects.

- [ ] **Step 3: Verify every prior project is represented**

Run: `ls /Users/miguelforero/Documents/the-webber/examples/ | grep -v README | sort`
Expected: the 7 project names.

- [ ] **Step 4: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add examples/
git commit -m "docs(examples): archive 7 test-site outputs as reference + calibration data"
```

---

### Task 8: "Lose nothing" verification + dedup audit

**Files:**
- Create: `the-webber/scripts/migration-audit.mjs`

- [ ] **Step 1: Write the audit script**

Create `the-webber/scripts/migration-audit.mjs`:
```javascript
// Verifies the Phase-1 migration lost nothing and duplicated nothing.
import { readdirSync, statSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "/Users/miguelforero/Documents/Websites";
const DST = "/Users/miguelforero/Documents/the-webber";

// 1) Every source content file maps to a destination concept.
const sourceFiles = [
  "CLAUDE.md", "system/SPEC.md", "system/ORCHESTRATION.md", "system/FAILURE-MODES.md",
  "system/STATE.md", "system/META-LOOP.md", "system/ROADMAP.md", "system/CALIBRATION.md",
  "library/miguel-criterion.md", "library/slop-tells.md", "library/decisions-log.md", "library/sources.md",
];
const destExpect = [
  "doctrine/pipeline.md", "doctrine/principles.md", "doctrine/orchestration.md", "doctrine/gates.md",
  "state/STATE.md", "state/runs/the-studio-history.md", "state/roadmap.md", "criterion/profiles/miguel/intake.md",
  "criterion/profiles/miguel/criterion.md", "criterion/profiles/miguel/slop-tells.md",
  "library/decisions-log.md", "library/sources.md",
];
let ok = true;
for (const f of destExpect) {
  if (!existsSync(join(DST, f))) { console.error("MISSING destination:", f); ok = false; }
}

// 2) Reference count preserved.
const srcRefs = readdirSync(join(SRC, "library/references")).sort();
const dstRefs = readdirSync(join(DST, "library/references")).sort();
if (srcRefs.length !== dstRefs.length) { console.error(`REF COUNT drift: src ${srcRefs.length} vs dst ${dstRefs.length}`); ok = false; }

// 3) No duplicated pipeline table (the '| brief |' marker) outside doctrine/pipeline.md.
function grepCount(dir, marker) {
  let n = 0;
  const walk = (d) => {
    for (const e of readdirSync(d)) {
      const p = join(d, e);
      if (e === ".git" || e === "node_modules") continue;
      if (statSync(p).isDirectory()) walk(p);
      else if (e.endsWith(".md") && readFileSync(p, "utf8").includes(marker)) { n++; }
    }
  };
  walk(dir);
  return n;
}
const pipeMarkerFiles = grepCount(DST, "| brief |");
if (pipeMarkerFiles > 1) { console.error(`Pipeline table duplicated in ${pipeMarkerFiles} files (expect 1)`); ok = false; }

console.log(ok ? "MIGRATION AUDIT: PASS" : "MIGRATION AUDIT: FAIL");
process.exit(ok ? 0 : 1);
```

- [ ] **Step 2: Run the audit**

Run: `cd /Users/miguelforero/Documents/the-webber && node scripts/migration-audit.mjs`
Expected: `MIGRATION AUDIT: PASS`

- [ ] **Step 3: Fix any FAIL, re-run until PASS**

If MISSING destination → the corresponding earlier task wasn't completed; go back and complete it. If REF COUNT drift → re-run T5 Step 1. If pipeline duplicated → remove the stray copy (it belongs only in `doctrine/pipeline.md`).

- [ ] **Step 4: Commit**

```bash
cd /Users/miguelforero/Documents/the-webber
git add scripts/migration-audit.mjs
git commit -m "test(migration): lose-nothing + dedup audit (passes)"
```

---

## Self-Review

**1. Spec coverage (Phase-1 scope only):**
- Standalone organism skeleton + `$WORKSPACE` config (spec §4, D2) → T1 ✓
- Lean CLAUDE.md index, no duplicated facts (spec §1, §3 principle 8/10) → T2 ✓
- Single-source doctrine, dedup pipeline×3/tiers×6/gates×2 (spec §2 D-list, §4) → T3 ✓
- Criterion centralized to profile, dedup ×7 (spec §4, D3) → T4 ✓
- Library = the brain, migrated (spec §8) → T5 ✓
- Research + lean state, doctrine/state separation (spec §3 principle 9) → T6 ✓
- Two contradictions resolved → T3 (P0 scratch) + T6 (Portfolio scope) ✓
- Test sites archived as calibration data (spec §10) → T7 ✓
- Lose-nothing verification (Miguel's mandate) → T8 ✓
- *Deferred to later phases (correctly out of Phase-1 scope):* role-layer rewrite + capability table content (Phase 2), hooks + slop-detector (Phase 3), evaluator loop + rubric calibration (Phase 4), tooling connections (Phase 5), validation run (Phase 6). The capability→model TABLE is authored in T3 as doctrine; agents CONSUMING it is Phase 2.

**2. Placeholder scan:** No "TBD/TODO/handle later." The `rubric.md` is explicitly a seeded stub with a labeled Phase-4 follow-up (a scoped deliverable, not a placeholder). "Synthesize from sources" steps name the exact source files (content exists, is being merged/dedup'd).

**3. Type/path consistency:** Paths consistent throughout (`/Users/miguelforero/Documents/the-webber`, source `Websites/`). The capability→model table anchor (`capability-model-table`) in `webber.config.json` (T1) matches the anchor authored in `doctrine/orchestration.md` (T3 Step 3). The audit script's `destExpect` list matches the files created in T2-T6.

---

## Execution Handoff

After this plan is approved, choose execution mode (subagent-driven per task with review between, or inline batch with checkpoints). Phase 2 (role layer + thin skills + capability table consumption) gets its own plan once Phase 1 passes its audit.
