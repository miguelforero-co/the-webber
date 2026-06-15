# Phase 2: State Externalization - Research

**Researched:** 2026-06-15
**Domain:** Brownfield surgical refactor — relocating in-harness run-state references to `$WORKSPACE/<slug>/`; a deterministic "clean test"
**Confidence:** HIGH (all claims verified against live files in this session)

## Summary

Phase 1 already did the load-bearing work: the Stop hook (`gate-guard.mjs`) and the entrypoint (`CLAUDE.md`) are fully externalized and machine-guarded, and the physical `state/` directory is **already deleted from disk** (confirmed: `ls state/` → not found; the owner's working-tree deletions in `git status` are exactly the `state/*` files). What remains for Phase 2 is **purely textual**: five prose references in skills/doctrine still *instruct* writes to the now-deleted `state/` tree, plus the README state-row and two principles/doctrine concept lines. None of these are executable code — they are skill/doctrine instructions a future run would follow. There is no runtime code left writing `state/`; `engine/state.mjs` and `gate-check.mjs` already operate on `$WORKSPACE/<slug>/` and need no change.

The deliverables are therefore: (1) repoint the 5 write-instructions + 3 doctrine concept refs to the externalized model (or delete the dead `state/roadmap.md` concept), and (2) add a deterministic `.mjs` clean-test in the `engine/verify/test.mjs` idiom that *locks in* the externalization — asserting no `state/` dir exists, no skill/doctrine/hook names an in-harness state write target, and the gate-guard still exits 0 on a clean idle harness.

**Primary recommendation:** Treat this as a documentation-correctness phase guarded by one new test. Repoint the 5 writers verbatim to `$WORKSPACE/<slug>/PROGRESS.md` (drop the global `state/STATE.md` write entirely — no global state), delete the `state/roadmap.md` re-audit concept (relocate the *idea* into doctrine prose without a file), then add `engine/verify/clean-test.mjs`. STATE-03 already works via the existing `engine/state.mjs analyze --json` — no engine change needed.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Run-state persistence (PROGRESS ledger) | Project workspace (`$WORKSPACE/<slug>/PROGRESS.md`) | — | The single run-state artifact; established Phase 1, read by gate-guard |
| Resume / position derivation | Engine (`engine/state.mjs analyze --json`) | Project workspace (input) | Derived from disk, never stored globally (STATE-03) |
| Gate enforcement | Hook (`gate-guard.mjs`) | Engine (`gate-check.mjs`) | Already location-agnostic post-Phase-1; reuse unchanged |
| Clean-test (externalization proof) | Engine verify (`engine/verify/clean-test.mjs`) | Skills/doctrine (scanned) | New deterministic check, STATE-02 |
| Write-instructions (where to record) | Skills (`webber`, `direction`, `retro`) + doctrine | — | Prose directives, the only residual `state/` refs |

## User Constraints (from CONTEXT.md)

### Locked Decisions
- **No global in-harness state file.** `state/STATE.md` and `state/roadmap.md` are gone for good — do NOT recreate them. A resuming session derives position via `engine/state.mjs analyze $WORKSPACE/<slug>` (already wired into `CLAUDE.md` in Phase 1). (STATE-03)
- **All per-project run state lives in `$WORKSPACE/<project>/`.** The single run-state artifact is `$WORKSPACE/<slug>/PROGRESS.md` (also carries `gate-pending:` directives, established Phase 1). Run logs / session notes also go under `$WORKSPACE/<slug>/`. (STATE-01)
- `$WORKSPACE` resolves from `webber.config.json` (`workspace` key), with the `WEBBER_WORKSPACE` env seam (consistent with the Phase 1 hook).

### Writers to repoint (STATE-01) — confirmed live line numbers below in "Standard Stack / Exact Remaining Writers"

### The clean test (STATE-02) — must be verifiable by a `.mjs` check (see "Validation Architecture")

### Guardrails (do NOT regress)
- `engine/verify/gate-check.mjs`, `engine/state.mjs` — reuse, do not rewrite.
- The Phase 1 hook fix (`gate-guard.mjs`) and entrypoint (`CLAUDE.md`) — do not undo; build on them.
- The phase→skill→artifact→gate-check spine and the capability→model table.
- Do not sweep ALL dead links (Phase 5) — only the ones the state move directly creates/resolves.

### Claude's Discretion
- Exact filename of the clean-test (`engine/verify/clean-test.mjs` suggested; planner may choose a sibling name in the idiom).
- Whether the `state/roadmap.md` re-audit concept is relocated into doctrine prose or removed outright (CONTEXT permits either: "relocate the concept to the project workspace or remove the dead reference").

### Deferred Ideas (OUT OF SCOPE)
- Retro content de-accumulation (no write-back into harness primitives/criterion/doctrine) → **Phase 3**. Phase 2 moves only WHERE retro writes its run log (location), not the de-accumulation of content.
- Full dead-link sweep + skill thinning → **Phase 5**.
- A dedicated `webber-tools query` JSON resolver → v2 (DIST-04); `engine/state.mjs analyze --json` suffices.
- Reshaping criterion / de-historicizing docs → **Phase 4**.

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| STATE-01 | All per-project run state written to `$WORKSPACE/<project>/`, never inside the harness | Exact 5 write-instructions enumerated below with verified line numbers + precise repoints; ledger shape confirmed against gate-guard reader |
| STATE-02 | Harness passes the "clean test" — verifiable by a check | Validation Architecture section designs `engine/verify/clean-test.mjs` with exact assertions in the existing plain-node idiom |
| STATE-03 | Resuming session loads project status from a compact co-located source, not in-harness files | `engine/state.mjs analyze --json` already exists (verified, state.mjs:60-68) and is wired into CLAUDE.md (Phase 1) — no engine change required |

## Standard Stack

### Reuse (do NOT rebuild — verified live)
| Component | Status | Why Standard |
|-----------|--------|--------------|
| `engine/state.mjs` | Reuse as-is. `analyze(projectDir)` + CLI `analyze <dir> [--json]` already present (lines 27-56, 60-76). `--json` exists. | The conductor's source of truth; STATE-03 satisfied by it |
| `engine/verify/gate-check.mjs` | Reuse as-is. Pure, project-relative artifact check. | The mechanical gate; the spine depends on it |
| `.claude/hooks/gate-guard.mjs` | Reuse as-is (Phase 1). Reads `$WORKSPACE/<slug>/PROGRESS.md`, ledger format `gate-pending: <phase> | <projectPath>`. | Location-agnostic enforcement already correct |
| `engine/verify/test.mjs` idiom | Copy the pattern for the new clean-test. | Plain-node, `mkdtempSync` fixtures, `check()` helper, `process.exit(pass?0:1)` |
| `.claude/hooks/entrypoint-links.test.mjs` idiom | Copy the grep-static-doc pattern for the residual-write-target assertion. | Section-bounded text scan + `existsSync`, already proven for `state/` detection |

### Exact Remaining Writers (STATE-01) — file:line VERIFIED live this session

| # | File:Line | Current text (in-harness state path) | Type | Precise repoint |
|---|-----------|--------------------------------------|------|-----------------|
| W1 | `.claude/skills/webber/SKILL.md:58` | `4. Update state/STATE.md and state/PROGRESS-<slug>.md to closed.` | Write instruction (Finish step) | `4. Mark $WORKSPACE/<slug>/PROGRESS.md closed (final gate-passed line / done marker).` **Drop the `state/STATE.md` write entirely** — no global state file. |
| W2 | `.claude/skills/direction/SKILL.md:47` | `...record the date in direction.md and the project's state/PROGRESS-<project>.md.` | Write instruction (approval record) | `...record the date in direction.md and $WORKSPACE/<slug>/PROGRESS.md.` |
| W3 | `.claude/skills/retro/SKILL.md:31` | `...if a meta-loop test run, record results against the success criteria in state/runs/.` | Write instruction (run-log LOCATION only) | `...record results against the success criteria in $WORKSPACE/<slug>/ (e.g. the project's RETRO.md / run log).` **Location only — do NOT touch the content/write-back severance (Phase 3).** |
| W4 | `doctrine/gates.md:47` (GATE 5) | `Each project keeps state/PROGRESS-<project>.md recording which gates passed...` | Doctrine reference (ledger convention) | `Each project keeps $WORKSPACE/<slug>/PROGRESS.md recording which gates passed...` Keep the rest of the sentence (re-baselining language) verbatim. |
| W5 | `doctrine/orchestration.md:54` | `Open re-audit items live in state/roadmap.md, never here.` | Dead doctrine reference (no file exists) | **Remove the dead `state/roadmap.md` pointer.** There is no global state file. Either delete the trailing clause or relocate the idea ("track open re-audit items in the active project's workspace, never in doctrine") — CONTEXT permits either. |

### Doctrine / README concept refs the state move touches (in scope for this phase)

| # | File:Line | Current text | Repoint |
|---|-----------|--------------|---------|
| C1 | `doctrine/principles.md:16` (#9) | `Stable doctrine ≠ live state. Different lifecycles, different folders (doctrine/ vs state/)...` | Update to the externalized model: live state lives in `$WORKSPACE/<project>/`, not an in-harness `state/` folder. The principle (stable doctrine vs volatile state) survives; only the location changes. |
| C2 | `README.md:18` | `| state/ | Live state (the only volatile docs): STATE.md · roadmap.md · runs/ (history) |` | **Remove this row** (the dir is gone) OR rewrite it to point at `$WORKSPACE/<project>/PROGRESS.md` as the live-state home. README:19 already correctly describes `$WORKSPACE/<project>/`. |

**Note on dead-link scope:** the diagnosis (H3:52) lists ~13 dead refs across the repo from the `state/`+`library/` teardowns. Phase 2 fixes ONLY the subset above (the state-write instructions + the principles/README/gates/orchestration concept lines the relocation directly resolves). The broader sweep (e.g. `library/` leftovers, hooks/README already-correct, other doctrine) is **Phase 5 (LEAN-02)**. `.claude/hooks/README.md` is already Phase-1-correct (verified lines 12, 18, 25) — do NOT touch it.

### Already-correct (verified — do NOT re-touch)
- `gate-guard.mjs` — externalized, scans `$WORKSPACE/<slug>/PROGRESS.md`.
- `CLAUDE.md` session-start — Phase 1, points at `engine/state.mjs analyze` (guarded by `entrypoint-links.test.mjs`).
- `.claude/hooks/README.md:12,18,25` — already describes `$WORKSPACE/<slug>/PROGRESS.md`.
- `webber/SKILL.md:22,26-30` — the loop + gate-close already use `$WORKSPACE/<slug>/PROGRESS.md` (Phase 1 repointed step 5). Only the **Finish step (line 58)** still references `state/`.

## Architecture Patterns

### The new state shape (locked, verified against the gate-guard reader)

The single run-state artifact is `$WORKSPACE/<slug>/PROGRESS.md`. Its load-bearing format is the directive line the Phase-1 hook scans (gate-guard.mjs:71, regex `/^gate-pending:\s*([a-z-]+)\s*\|\s*(.+)\s*$/gim`):

```
gate-pending: <phase> | $WORKSPACE/<slug>
```

On PASS the conductor replaces it with `gate-passed: <phase> | <date>` (webber/SKILL.md:29). The clean-test and all writers MUST keep this exact format so reader and writers stay in lockstep (CONTEXT specifics). There is **no schema beyond these directive lines + free-form per-phase records** — keep it that way; do not invent a heavier format.

### Resume path (STATE-03 — already satisfied)
```
node engine/state.mjs analyze $WORKSPACE/<slug> --json
→ { complete[], nextPhase, done, deliverable }
```
This is the *only* position source. No global file. Verified present at state.mjs:60-68 (the `--json` flag is parsed at line 61, 68). **No engine change is needed for STATE-03** — the plan must NOT add one (avoid DIST-04 scope-creep; CONTEXT defers a dedicated JSON resolver to v2).

### Anti-patterns to avoid
- **Recreating any `state/` file or dir.** The whole point is zero in-harness sediment. The clean-test exists to catch a regression here.
- **Adding `--json` or any flag to state.mjs.** It already exists; touching it risks the engine reuse guardrail.
- **Editing retro's CONTENT logic.** Phase 2 moves only the run-log *location* (W3). The auto-write-back severance (`retro/SKILL.md:11,12,22,25,28`) is Phase 3 — leave those lines alone.
- **Sweeping all dead links.** Stay in the state-relocation subset; Phase 5 owns the rest.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Proving "no in-harness state writes remain" | A bespoke parser of skills | grep-style `readFileSync` + regex over skill/doctrine/hook files, in the `entrypoint-links.test.mjs` idiom | Already a proven pattern in-repo; deterministic, CI-able |
| Proving gates still enforce on a clean harness | A new enforcement check | `spawnSync` the existing `gate-guard.mjs` against a tmp empty `$WORKSPACE` (mirror `gate-guard.test.mjs`) | Reuses the real hook; tests behavior not reimplementation |
| Resume / position | A status file | `engine/state.mjs analyze --json` | Already exists and is wired |

**Key insight:** Phase 2 adds **no new runtime logic** — only one test and text edits. Every mechanism it needs already exists from Phase 1 / the engine.

## Runtime State Inventory

This IS a refactor phase. Inventory of where the old string lives after the file deletion:

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | None — verified. The `state/` directory is already deleted from disk (`ls state/` → not found; `git status` shows `state/*` as `D` deletions in the working tree). No datastore keys involved. | None |
| Live service config | None — verified. No external service (n8n, scheduler, etc.) references `state/`. The only "config" is `webber.config.json` `workspace` key, which is already correct and unchanged. | None |
| OS-registered state | None — no OS-registered tasks reference `state/`. | None |
| Secrets/env vars | `WEBBER_WORKSPACE` / `WEBBER_CONFIG` env seams exist (gate-guard test affordances) — names unchanged, code-only, not affected. | None |
| Build artifacts | None — no compiled artifacts embed `state/`. `engine/state.mjs` is a naming collision only (it analyzes `$WORKSPACE`, unrelated to the deleted `state/` dir; diagnosis H4:77). | None |

**Residual references are all in source prose (the 5 writers + 3 concept refs above), not runtime state.** The grep in this session is the authoritative inventory: 5 in-scope `.md` hits (W1-W5 + C1/C2) outside `.planning/` and `docs/genesis/`. `docs/genesis/*` hits are dead build-plan history (Phase 6 archives them — out of scope here; the clean-test must scope its grep to LIVE files: skills, doctrine, README, hooks — NOT `docs/genesis/` or `.planning/`).

## Common Pitfalls

### Pitfall 1: Clean-test greps `docs/genesis/` and fails forever
**What goes wrong:** A naive repo-wide grep for `state/PROGRESS|state/STATE|state/runs|state/roadmap` hits ~12 lines in `docs/genesis/plan-phase-1.md` and `design-spec.md` (verified this session) that are historical build plans, not live instructions.
**Why it happens:** `docs/genesis/` is dead scaffolding (diagnosis H3:58) archived only in Phase 6.
**How to avoid:** Scope the clean-test's grep to LIVE instruction surfaces only: `.claude/skills/**`, `doctrine/**`, `README.md`, `.claude/hooks/**`, `CLAUDE.md`. Explicitly exclude `docs/genesis/`, `.planning/`, `node_modules`. Document the exclusion in the test header.

### Pitfall 2: Dropping the global write but leaving the conductor's Finish step incoherent
**What goes wrong:** Removing `state/STATE.md` from webber/SKILL.md:58 but leaving language implying a global close.
**How to avoid:** Rewrite line 58 to a single-target instruction (close `$WORKSPACE/<slug>/PROGRESS.md`). There is no global state to "also update."

### Pitfall 3: Bleeding into Phase 3 by editing retro's write-back
**What goes wrong:** While at `retro/SKILL.md:31` (W3), "tidying" the adjacent write-back lines (`:11,12,22,25,28`).
**How to avoid:** Touch ONLY line 31's `state/runs/` → `$WORKSPACE/<slug>/`. The de-accumulation of content is Phase 3 (RETRO-01/02). Verify the diff touches exactly one line in retro.

### Pitfall 4: Sweeping the owner's unrelated working-tree edits
**What goes wrong:** `git status` shows ~13 modified files (criterion, doctrine, primitives, research, skills SKILL.md descriptions) that are the OWNER's uncommitted changes, unrelated to Phase 2. A `git add -A` or `git commit -am` would sweep them.
**How to avoid:** Commit ONLY this phase's files with explicit pathspecs (the 5 writers + 2 concept files + the new test). Never `git add -A`. Mirror Phase 1's discipline (01-02-SUMMARY noted "only this plan's files; the owner's unrelated pending changes were left untouched").

## Code Examples

### The residual-write-target assertion (clean-test, part 2)
```js
// Source: idiom from .claude/hooks/entrypoint-links.test.mjs (verified in-repo)
import { readFileSync } from "node:fs";
import { join } from "node:path";
// LIVE instruction surfaces only — NOT docs/genesis/ (Phase 6) or .planning/
const LIVE = [
  ".claude/skills/webber/SKILL.md", ".claude/skills/direction/SKILL.md",
  ".claude/skills/retro/SKILL.md", "doctrine/gates.md", "doctrine/orchestration.md",
  "doctrine/principles.md", "README.md", ".claude/hooks/README.md", "CLAUDE.md",
];
const BANNED = /state\/(PROGRESS|STATE|runs|roadmap)/;
for (const f of LIVE) {
  const txt = readFileSync(join(ROOT, f), "utf8");
  check(`no in-harness state write target in ${f}`, !BANNED.test(txt));
}
```

### The gate-still-enforces-on-clean-harness assertion (clean-test, part 3)
```js
// Source: idiom from .claude/hooks/gate-guard.test.mjs (verified in-repo) — spawnSync exit-code
import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
const emptyWs = mkdtempSync(join(tmpdir(), "webber-clean-ws-"));
const r = spawnSync("node", [join(ROOT, ".claude/hooks/gate-guard.mjs")],
  { env: { ...process.env, WEBBER_WORKSPACE: emptyWs } });
check("gate-guard exits 0 on a clean idle harness (resolved workspace, no projects)", r.status === 0);
// (and: it does NOT silently pass on UNRESOLVABLE config — exit 2 — proving enforcement is live)
```

### The no-`state/`-dir assertion (clean-test, part 1)
```js
import { existsSync } from "node:fs";
check("no in-harness state/ directory exists", !existsSync(join(ROOT, "state")));
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| In-harness `state/STATE.md` + `state/roadmap.md` + `state/runs/` + `state/PROGRESS-*.md` | Per-project `$WORKSPACE/<slug>/PROGRESS.md`; position derived via `state.mjs analyze`; no global file | Phase 1 (hook+entrypoint) + Phase 2 (remaining writers) | Zero accumulating sediment; harness survives `rm -rf` of project state |

**Deprecated/outdated:**
- Global session-handoff file (`state/STATE.md`): gone for good. Resume = `state.mjs analyze --json`.
- `state/roadmap.md` re-audit ledger: gone. The concept (re-audit on model upgrade) stays in doctrine prose without a backing file.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `docs/genesis/*` state refs are dead history, safe to leave for Phase 6 (clean-test must exclude them) | Pitfall 1 / Runtime State Inventory | If genesis is somehow live, the clean-test would need to cover it — but diagnosis H3:58 + ROADMAP Phase 6 confirm it's archived later. LOW risk. |
| A2 | The owner's ~13 working-tree-modified files are unrelated to Phase 2 and must not be swept | Pitfall 4 | If any owner edit IS a state-write, it'd be missed — but grep of live files found only W1-W5/C1/C2; owner edits are to criterion/primitives/descriptions. LOW risk; mitigated by explicit-pathspec commits. |

**Both assumptions are LOW risk and consistent with the diagnosis + ROADMAP phase boundaries.**

## Open Questions

1. **README:18 — remove the row or rewrite it?**
   - What we know: the `state/` dir is gone; README:19 already documents `$WORKSPACE/<project>/`.
   - What's unclear: whether the owner wants a "live state" row at all (it's now fully described by the `$WORKSPACE` row).
   - Recommendation: **Remove the `state/` row** (it's redundant with :19). This is the cleaner externalized model. Planner can default to removal; trivially reversible.

2. **`state/roadmap.md` concept — relocate or delete?**
   - What we know: CONTEXT permits either.
   - Recommendation: **Delete the dead file pointer** in orchestration.md:54, keep the re-audit *principle* as prose ("re-audit on every model upgrade; remove dead-weight components") with no backing file. Simplest, no new accumulation.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node (ESM, `node:` builtins) | All `.mjs` tests + engine | ✓ (Phase 1 tests run) | — | — |
| `engine/state.mjs analyze --json` | STATE-03 resume | ✓ verified (state.mjs:60-68) | — | — |
| `$WORKSPACE` (`../webber-projects`) | gate-guard resolution | ✗ dir not yet created | — | gate-guard exits 0 when resolved-but-absent (gate-guard.mjs:56) — this is the clean idle state, no fallback needed |

**No blocking dependencies.** The absent `../webber-projects` dir is the *expected* clean-harness state and is itself part of what the clean-test exercises (resolved workspace, no projects → exit 0).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Plain Node, no runner (in-repo idiom: `engine/verify/test.mjs`, `engine/state.test.mjs`, `.claude/hooks/*.test.mjs`) |
| Config file | none — each test is a standalone `.mjs` with a `check()` helper and `process.exit(pass?0:1)` |
| Quick run command | `node engine/verify/clean-test.mjs` (the new test) |
| Full suite command | `node engine/verify/test.mjs && node engine/state.test.mjs && node .claude/hooks/gate-guard.test.mjs && node .claude/hooks/entrypoint-links.test.mjs && node engine/verify/clean-test.mjs` |

### The Clean Test (STATE-02) — `engine/verify/clean-test.mjs`

A single new deterministic test, in the `engine/verify/test.mjs` idiom, asserting three things. It is the literal proof of "delete all project state → harness intact + gates enforce + zero in-harness state writes remain."

**Assertion 1 — No in-harness state directory:**
`!existsSync(join(ROOT, "state"))` — the physical sediment dir does not exist.

**Assertion 2 — No skill/doctrine/hook instructs an in-harness state write:**
For each LIVE instruction file (skills, doctrine, README, hooks README, CLAUDE.md — explicitly EXCLUDING `docs/genesis/`, `.planning/`, `node_modules`), assert no match of `/state\/(PROGRESS|STATE|runs|roadmap)/`. This catches both the current W1-W5 residuals (it will be RED before the repoints, GREEN after) and any future regression.

**Assertion 3 — Gate enforcement still works on a clean harness:**
`spawnSync` the real `gate-guard.mjs` against a freshly-`mkdtemp`'d empty `$WORKSPACE` (via `WEBBER_WORKSPACE`): assert `status === 0` (resolved-but-empty = legitimately idle, NOT a disguised pass). Complement with one negative-control: gate-guard against an unresolvable config (`WEBBER_CONFIG` pointing at a non-existent file) → assert `status === 2` (fail-loud), proving enforcement is genuinely live, not a no-op. Both behaviors already exist in gate-guard.mjs (lines 47-52, 56) and in `gate-guard.test.mjs` — this re-asserts them under the "clean harness" framing.

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| STATE-01 | No live file names an in-harness state write target | static grep | `node engine/verify/clean-test.mjs` (assertion 2) | ❌ Wave 0 |
| STATE-02 | Clean harness intact + gates enforce | unit + subprocess | `node engine/verify/clean-test.mjs` (assertions 1+3) | ❌ Wave 0 |
| STATE-03 | Resume from co-located source, no in-harness file | already covered | `node engine/state.test.mjs` (existing) + entrypoint guard (existing) | ✅ |

### Sampling Rate
- **Per task commit:** `node engine/verify/clean-test.mjs`
- **Per wave merge:** full suite (all five `.mjs` tests above)
- **Phase gate:** full suite green; the clean-test green is the STATE-02 definition-of-done.

### Wave 0 Gaps
- [ ] `engine/verify/clean-test.mjs` — covers STATE-01 (assertion 2) + STATE-02 (assertions 1, 3). NEW file; write RED first (it fails on the current W1-W5 residuals), then GREEN after the repoints.
- [ ] No new fixtures/conftest needed — uses `mkdtempSync` inline (idiom from `test.mjs`/`gate-guard.test.mjs`).
- [ ] No framework install — Node already present.

*STATE-03 has no gap: `engine/state.test.mjs` + `entrypoint-links.test.mjs` already cover the resume path and entrypoint integrity.*

## Project Constraints (from CLAUDE.md)

`/Users/miguelforero/Documents/the-webber/CLAUDE.md` is the harness entrypoint and a SPEC FILE — edit deliberately, never regenerate (ROADMAP Phase 4 note). Phase 2 does NOT need to touch CLAUDE.md (Phase 1 already externalized its session-start). Other hard rules relevant here:
- "Single source of truth: never duplicate a fact — link to it." → the repoints must not introduce new duplication.
- "Outputs go OUTSIDE this organism, to `$WORKSPACE/<project>/`. Never write site code inside the-webber." → exactly the STATE-01 invariant.
- "Everything in this repo is written in English." → all edits in English.
- The global `~/CLAUDE.md` (image-routing) is unrelated to Phase 2 (it's a Phase 6 HYG-02 contradiction) — do not touch.

## Sources

### Primary (HIGH confidence — read live this session)
- `.claude/hooks/gate-guard.mjs` (lines 30-89) — ledger format + idle/fail-loud behavior
- `engine/state.mjs` (lines 27-76) — `analyze` + `--json` CLI (STATE-03)
- `engine/verify/gate-check.mjs`, `engine/verify/test.mjs` — gate-check + test idiom
- `.claude/hooks/entrypoint-links.test.mjs`, `gate-guard.test.mjs` — static-grep + subprocess test idioms
- `.claude/skills/{webber,direction,retro}/SKILL.md`, `doctrine/{gates,orchestration,principles}.md`, `README.md`, `.claude/hooks/README.md` — the residual write-instructions (grep-verified file:line)
- `webber.config.json` — `workspace` key
- `01-01-SUMMARY.md`, `01-02-SUMMARY.md` — what Phase 1 moved (and explicitly left for Phase 2: webber/SKILL.md:58)
- Live grep (this session) — authoritative residual-reference inventory; `ls state/` → absent

### Secondary
- `.planning/research/DIAGNOSIS.md` (H1, H3, H4) — sediment inventory, dead-link list, location-contradiction (now resolved by Phase 1)
- `.planning/ROADMAP.md`, `.planning/REQUIREMENTS.md`, `02-CONTEXT.md` — scope boundaries

## Metadata

**Confidence breakdown:**
- Exact remaining writers: HIGH — every line grep-verified live this session, post-Phase-1.
- New state shape / resume: HIGH — confirmed against the actual gate-guard regex + state.mjs CLI.
- Clean-test design: HIGH — composed from two proven in-repo test idioms.
- Scope boundaries (Phase 3/5/6 lines): HIGH — explicit in CONTEXT + ROADMAP + DIAGNOSIS.

**Research date:** 2026-06-15
**Valid until:** 2026-07-15 (stable; the only volatility is the owner's uncommitted working-tree edits, which the executor must not sweep)
