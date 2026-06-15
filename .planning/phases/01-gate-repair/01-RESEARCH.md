# Phase 1: Gate Repair - Research

**Researched:** 2026-06-15
**Domain:** Claude Code Stop-hook enforcement (Node ESM) + entrypoint integrity
**Confidence:** HIGH (all findings grounded in live code read this session; no external dependencies)

## Summary

The break is exactly as the diagnosis states and I confirmed it against live disk: `state/` does not exist (`ls: state: No such file or directory`), so `gate-guard.mjs:21` — `if (!existsSync(STATE)) process.exit(0);` — fires on **every** Stop and turns the only runtime-wired enforcement hook into a permanent no-op. The deterministic gate-check (`engine/verify/gate-check.mjs`) and the state analyzer (`engine/state.mjs`) are both clean and operate on `$WORKSPACE/<slug>/`; the hook is the lone broken link. Separately, `CLAUDE.md:6,8` send every session to deleted `state/STATE.md` and `state/PROGRESS-<project>.md`.

The fix splits cleanly into two independent edits. GATE-01 is a hook-logic fix: replace the fail-silent `exit(0)`-on-missing-`state/` with deterministic behavior that does not depend on an in-harness `state/` dir and does not recreate one. GATE-02 is a documentation fix: rewrite the `CLAUDE.md` session-start steps to point only at paths that exist (the live source of truth is `node engine/state.mjs analyze $WORKSPACE/<slug>`).

**Primary recommendation:** For GATE-01, make the hook **location-agnostic with a fail-loud fallback**: discover pending-gate directives from a non-accumulating location, and if no directive source is resolvable, the hook must NOT silently pass — it either runs cleanly to "no pending gate" (legitimately idle) or exits 2 with an actionable message. The one real planner decision is *where the hook reads the `gate-pending:` directive from now that `state/` is gone* — see "The GATE-01 Decision" below. The cleanest Phase-1-scoped answer that avoids both pitfalls is to have the conductor write the directive to `$WORKSPACE/<slug>/PROGRESS.md` (where state is headed in Phase 2 anyway) and have the hook scan `$WORKSPACE/*/PROGRESS.md`. This neutralizes the location contradiction the diagnosis flagged without doing Phase 2's full relocation.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Gate enforcement on Stop | Hook runtime (`gate-guard.mjs`) | Deterministic script (`gate-check.mjs`) | Hook automates honoring the script's verdict; script is the authority |
| "Do required artifacts exist?" | `engine/verify/gate-check.mjs` | — | Pure file-existence/size logic over a project dir; REUSE unchanged |
| "Where does the project stand?" | `engine/state.mjs` | `gate-check.mjs` | Derives next phase from disk over `$WORKSPACE/<slug>/`; REUSE |
| Pending-gate declaration | Conductor (`webber/SKILL.md`) | Hook reads it | Agent writes intent-to-advance; hook verifies before allowing Stop |
| Session bootstrap / resume | `CLAUDE.md` (entrypoint) | `engine/state.mjs` | Tells a fresh session where to look; must reference only existing paths |

<user_constraints>
## User Constraints (from 01-CONTEXT.md)

### Locked Decisions
**Enforcement correctness (GATE-01):**
- The hook must never interpret "my state location is missing" as "no gates pending → allow stop." That silent `exit(0)` is the exact regression (`gate-guard.mjs:21`).
- Desired behavior: enforcement runs deterministically whether or not run-state exists. A genuinely idle session (no active project / no pending gate) may stop; an active project with an unmet gate must be blocked (exit 2 + actionable stderr).
- **Do NOT re-introduce an in-harness accumulating state directory** to satisfy this. Prefer making enforcement robust to a missing/relocated state location (location-agnostic, or fail-loud rather than fail-silent). The proper `$WORKSPACE`-based ledger home is Phase 2's job; Phase 1 must simply stop the silent no-op without recreating sediment inside the harness.

**Entrypoint integrity (GATE-02):**
- `CLAUDE.md` session-start currently tells every session to read `state/STATE.md` (deleted) and resume from `state/PROGRESS-<project>.md` (deleted). Fix so every path it references exists.
- Keep this minimal and coherent with the direction of travel (state will live per-project in `$WORKSPACE`). Acceptable Phase-1 fixes: repoint to the live source of truth (`engine/state.mjs` analysis of `$WORKSPACE/<slug>/`, which the conductor already uses), or remove/replace the dead step. Do not invent the full Phase-2 mechanism here — just eliminate dead references while leaving the entrypoint truthful.

**Guardrails (do NOT regress):**
- `engine/verify/gate-check.mjs` — the REQUIRED-artifact map and gate logic. Reuse it; do not rewrite it.
- `engine/state.mjs` — already analyzes `$WORKSPACE/<slug>/`; it is NOT dead. Reuse, don't rebuild.
- The phase→skill→artifact→gate-check spine and the single-sourced capability→model table must not change.

**Verifiability (the phase's own gate):**
- Pending gate + missing/empty artifact → hook blocks stop (exit 2, actionable message).
- Same gate satisfied → hook allows stop.
- State location absent → hook does NOT silently allow stop; behaves deterministically.
- Fresh/resuming session via `CLAUDE.md` → every referenced path exists; zero references to deleted `state/`.

### Claude's Discretion
- The exact GATE-01 design among the realistic options (fail-loud vs location-agnostic discovery vs reading the directive from a non-accumulating location), provided it satisfies all four verifiability criteria and the no-in-harness-state-dir constraint. See "The GATE-01 Decision."
- The exact replacement wording of the `CLAUDE.md` session-start steps, provided every path exists and it stays coherent with Phase 2's per-project-`$WORKSPACE` direction.

### Deferred Ideas (OUT OF SCOPE)
- Full `$WORKSPACE/<project>/` relocation of all run state → **Phase 2**.
- Deriving pending gates from project state instead of trusting an agent-written `gate-pending:` directive → consider in **Phase 2** when the ledger home is finalized.
- Severing the retro write-back → Phase 3. Reshaping criterion → Phase 4. Skill thinning / dead-link sweep → Phase 5. Hygiene/orphans → Phase 6.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| GATE-01 | Gate enforcement runs deterministically whether or not run-state exists — the Stop hook never silently `exit(0)`s into a no-op when its state location is absent | "Exact Current Hook Behavior" traces the bug to `gate-guard.mjs:17,21`. "The GATE-01 Decision" lays out three options with a recommendation. "Validation Architecture" gives the deterministic test that proves all three behaviors. `gate-check.mjs` (reused) provides the verdict; `engine/*.test.mjs` provides the test idiom. |
| GATE-02 | The session entrypoint (`CLAUDE.md`) points only at files that exist; a fresh or resuming session loads correctly with zero dead references | "The GATE-02 Fix" identifies the exact dead lines (`CLAUDE.md:6,8`) and gives a minimal truthful replacement using `engine/state.mjs analyze` (the live source of truth the conductor already uses, `webber/SKILL.md:22`). |
</phase_requirements>

## Exact Current Hook Behavior (GATE-01, traced end to end)

Source: `.claude/hooks/gate-guard.mjs` (read live, 2026-06-15).

1. `ROOT` = organism root (two levels up from the hook file). `STATE = join(ROOT, "state")` — **the in-harness `state/` dir, which no longer exists.** `[VERIFIED: ls state → "No such file or directory"]`
2. `main()` runs immediately. The header comment claims it "Read (and ignore) any stdin" but **the code does not actually read stdin** — there is no `process.stdin` consumption. This matters for testability (see below): the hook needs no stdin to run.
3. **`gate-guard.mjs:21` — `if (!existsSync(STATE)) process.exit(0);`** — THE BUG. Because `state/` is gone, this fires on every Stop and the hook exits 0 (allow stop) before ever consulting any project. Enforcement is decapitated. `[VERIFIED: code read + state/ absent]`
4. *(Unreached today)* It would `readdirSync(STATE)` for `PROGRESS-*.md`, scan each for `^gate-pending:\s*([a-z-]+)\s*\|\s*(.+)$` (phase | projectPath), expand a leading `~/`, dynamically `import` `gate-check.mjs`, and call `gateCheck(phase, projectPath)`.
5. Any failing gate → push an actionable message; if `failures.length` → `console.error(...) ; process.exit(2)`. Else `process.exit(0)`.

**Fail-silent paths inventory (all must be eliminated or made deterministic):**
- **`:21`** — missing `state/` → silent `exit(0)`. This is the regression. `[VERIFIED]`
- **Implicit:** `readdirSync` with no `PROGRESS-*.md` matches → empty `ledgers` → `failures` empty → `exit(0)`. This is *legitimately* idle (no active project declared), so exit 0 here is correct — **but only if the directory it scanned was the real, current directive location.** Scanning a dead location and finding nothing is a disguised silent pass. `[VERIFIED: code read]`
- **`gateCheck` on a nonexistent `projectDir`** returns `pass:false` (all artifacts FAIL) → exit 2. So a stale/wrong path fails *loud*, which is acceptable. `[VERIFIED: gate-check.mjs:63-69 + state.test.mjs "nonexistent → FAIL"]`

**Wiring:** `.claude/settings.json:4-14` registers `Stop` → `command: node .claude/hooks/gate-guard.mjs`, matcher `*` — **fires on every Stop in any session in this repo, Webber project or not.** `[VERIFIED: settings.json]` This is a real regression trap (see Common Pitfalls): the hook must stay a true no-op for non-Webber / idle sessions.

## The GATE-01 Decision (the one real choice for the planner)

The hook's correctness hinges on *how it discovers "is there an active project with a pending gate?"* Today it scans `state/PROGRESS-*.md` for `gate-pending:` directives written by the conductor (`webber/SKILL.md:26`). With `state/` gone there is no directive source. Three realistic options:

### Option A — Repoint directive discovery to `$WORKSPACE`, scan there (RECOMMENDED)
**Design:** The conductor writes `gate-pending: <phase> | <projectPath>` to `$WORKSPACE/<slug>/PROGRESS.md` instead of `state/PROGRESS-<slug>.md`. The hook resolves `$WORKSPACE` from `webber.config.json` (`workspace: "../webber-projects"`, relative to organism root), scans `$WORKSPACE/*/PROGRESS.md` for `gate-pending:` lines, runs `gateCheck` per line.
- **Pro:** No in-harness state dir, ever — directives live with the project, where Phase 2 puts everything anyway. Neutralizes the "hook reads in-harness while gate-check reads `$WORKSPACE`" contradiction the diagnosis flagged (H4). Forward-compatible: Phase 2 finalizes the same home rather than moving it again.
- **Pro:** "No `$WORKSPACE` dir / no PROGRESS files" is legitimately idle → clean exit 0 is correct (no project has declared a pending gate). Not a disguised silent pass, because this IS the live directive location.
- **Con:** Touches one conductor line (`webber/SKILL.md:26`, and `:58` for the closed ledger). That is a small coherent edit, not Phase 2's full relocation — but the planner must scope it carefully so it does not balloon into STATE-01.
- **Fail-loud guarantee:** if `webber.config.json` is unreadable or `workspace` is unset, the hook exits 2 with an actionable message rather than 0 — a misconfigured harness must not silently disable gates.

### Option B — Fail-loud-only, keep directive in-harness ledger but never silent-pass on missing dir
**Design:** Keep scanning an in-harness path, but replace `:21` so a missing dir is a loud error, not a pass.
- **Con:** Re-affirms the in-harness `state/` directory the locked decisions explicitly forbid recreating, OR fails loud on every idle non-Webber Stop (intolerable — see matcher `*`). **Rejected** — violates "do NOT re-introduce an in-harness accumulating state directory" and breaks non-Webber sessions.

### Option C — Derive pending gates from project state instead of a written directive
**Design:** Hook runs `engine/state.mjs analyze` over each `$WORKSPACE/<slug>` and blocks if `nextPhase`'s prior gate is open.
- **Con:** Explicitly **deferred to Phase 2** by the locked decisions ("Deriving pending gates from project state … consider in Phase 2"). Also more behavior change than Phase 1 wants. **Rejected for Phase 1.**

**Recommendation: Option A.** It is the smallest change that (1) kills the silent `exit(0)`, (2) keeps zero accumulating state inside the harness, (3) does not do Phase 2's full relocation, and (4) resolves the location contradiction as a free side effect. The directive-writer edit is one line in the conductor; everything else is hook logic the existing tests can cover.

**Honest caveat / open question for the planner:** Option A writes one project file (`$WORKSPACE/<slug>/PROGRESS.md`) — which is *toward* Phase 2, not *into* it (it's the directive only, not the full ledger/run-log relocation STATE-01 covers). If the planner judges this crosses into Phase 2, the fallback is a hybrid: keep the directive mechanism but have the hook treat "directive source location unresolvable" as exit 2 (fail-loud) while a present-but-empty `$WORKSPACE` is a clean no-op. Either way the silent-pass is gone. Confirm scope with the owner before locking. `[ASSUMED: that one directive-write line is acceptable Phase-1 surface — needs confirmation]`

## The GATE-02 Fix (entrypoint, exact lines)

Source: `CLAUDE.md` (read live). The dead references:
- **`CLAUDE.md:6`** — `1. Read `state/STATE.md` — where things stand right now.` → `state/STATE.md` deleted. `[VERIFIED: state/ absent]`
- **`CLAUDE.md:8`** — `3. Resuming a project → read its `state/PROGRESS-<project>.md`.` → deleted. `[VERIFIED]`

Lines 7, 9 and the whole invariants/hard-rules block reference only existing paths (`doctrine/pipeline.md`, `.claude/skills/webber/SKILL.md`, etc.) — **leave them untouched.** `[VERIFIED: those files exist]`

**Minimal truthful replacement** (coherent with Phase 2's per-project-`$WORKSPACE` direction; uses the live source of truth the conductor already uses at `webber/SKILL.md:22`):
- Step 1 (was "Read `state/STATE.md`"): replace with a step that derives current standing from disk, e.g. *"Where things stand: there is no global state file — run `node engine/state.mjs analyze $WORKSPACE/<slug>` for any active project to see completed phases and the next phase. A fresh session with no active project starts at brief."*
- Step 3 (was "read its `state/PROGRESS-<project>.md`"): replace with *"Resuming a project → `node engine/state.mjs analyze $WORKSPACE/<slug> --json` re-derives position from disk (the conductor's source of truth); no in-harness ledger to read."*

This eliminates both dead references, references only existing files (`engine/state.mjs` verified present; `$WORKSPACE` per `webber.config.json`), and stays minimal — it does not invent Phase 2's mechanism, it just points at the analyzer that already exists.

**Scope note for the planner:** `CLAUDE.md` is a spec file to edit *deliberately* (ROADMAP Phase 4 note). Do NOT regenerate it via any generic claude-md tool — hand-edit only lines 6 and 8.

**Out-of-scope dead refs (do NOT fix here — Phase 5's LEAN-02 link sweep):** the diagnosis lists ~13 dangling `state/`/`library/` refs across `README.md:18`, `doctrine/gates.md:46-47` (GATE 5 names `state/PROGRESS`), `doctrine/orchestration.md:54`, `doctrine/principles.md:9,16`, `.claude/hooks/README.md:12,18`, `.claude/skills/{direction:47,retro:31}/SKILL.md`. Phase 1 touches ONLY `CLAUDE.md` (GATE-02) and the hook/conductor-directive (GATE-01). If Option A is chosen, `.claude/hooks/README.md:12,18` (which document the `state/PROGRESS` scan) should be updated to match the new scan location so the hook's own doc isn't immediately dead — flag as a coherence touch, not a full sweep.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| "Do a phase's required artifacts exist & have substance?" | A new existence checker | `gateCheck(phase, projectDir)` from `engine/verify/gate-check.mjs` | Already correct, tested, single-sourced REQUIRED map; locked do-not-regress |
| "Where does the project stand / next phase?" | New state derivation | `analyze(projectDir)` from `engine/state.mjs` | Already analyzes `$WORKSPACE/<slug>/`; reuse |
| Test harness / runner | Add Jest/Vitest | Plain `node *.test.mjs` with synthetic tmp fixtures | Existing idiom (`engine/verify/test.mjs`, `engine/state.test.mjs`); zero deps, node ≥23 |
| Config parsing | Hard-code workspace path | Read `webber.config.json` `workspace` (relative to root) | The one canonical config; avoids drift |

**Key insight:** Phase 1 is a *surgical* fix. The mechanical authority (`gate-check.mjs`) and the analyzer (`state.mjs`) are clean. The only code that should change is `gate-guard.mjs` (hook logic), one directive-writer line in `webber/SKILL.md`, the two `CLAUDE.md` lines, and a new `gate-guard.test.mjs`.

## Common Pitfalls

### Pitfall 1: Re-introducing in-harness accumulating state
**What goes wrong:** "Fixing" `:21` by `mkdirSync(STATE)` or by keeping the in-harness `state/PROGRESS-*.md` scan.
**Why it happens:** It's the path of least resistance to make the existing scan work.
**How to avoid:** Locked decision forbids it. Read directives from `$WORKSPACE/<slug>/` (Option A) or fail loud — never recreate `state/`.
**Warning signs:** Any `mkdir`/`writeFile` targeting `join(ROOT, "state")`.

### Pitfall 2: Breaking non-Webber / idle sessions
**What goes wrong:** Matcher is `*` — the hook fires on every Stop in this repo. A naive fail-loud-always design would exit 2 on ordinary conversation, jamming every session.
**Why it happens:** Conflating "no directive found" (legitimately idle → allow stop) with "directive source unresolvable / misconfigured" (fail loud).
**How to avoid:** "No active project declared a pending gate" must remain a clean exit 0. Only a *failing declared gate* or an *unresolvable config* blocks. `[VERIFIED: settings.json matcher *]`

### Pitfall 3: Disguised silent pass (scanning a dead location)
**What goes wrong:** Pointing the scan at a path that happens to be empty/absent, so it "finds nothing" and passes — functionally identical to the original bug.
**How to avoid:** The scanned location must be the *live* directive location (where the conductor actually writes). If that location's parent (`$WORKSPACE`) can't be resolved from config, fail loud (exit 2), don't pass.

### Pitfall 4: Regressing the spine
**What goes wrong:** Editing `gate-check.mjs`'s REQUIRED map or the pipeline order.
**How to avoid:** Locked do-not-regress. `gate-check.mjs` and the phase→skill→artifact spine are out of bounds. Touch only the hook, the directive-writer, `CLAUDE.md`, and a new test. `[VERIFIED: CONTEXT.md guardrails]`

### Pitfall 5: Assuming the hook reads stdin
**What goes wrong:** Writing a test that pipes JSON to stdin, or a fix that awaits stdin — the current hook ignores stdin entirely and would hang if it blocked on it.
**How to avoid:** The hook is invoked as `node gate-guard.mjs` and reads NO stdin today; it discovers everything from disk + config. Keep it that way; tests invoke it as a subprocess and assert exit code (no stdin needed). `[VERIFIED: code read — no process.stdin]`

## Code Examples

### Reuse the verdict (already imported dynamically by the hook)
```js
// Source: engine/verify/gate-check.mjs (live)
import { gateCheck } from "./engine/verify/gate-check.mjs";
const r = gateCheck("bench", "/abs/path/to/$WORKSPACE/slug");
// r = { phase, projectDir, pass:boolean, requirements:[{artifact,status,note}] }
// r.pass === false when any required artifact is missing/empty (or projectDir absent)
```

### Resolving `$WORKSPACE` from config (for Option A)
```js
// Source: webber.config.json (live) — workspace is RELATIVE to organism root
import { readFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const cfg = JSON.parse(readFileSync(join(ROOT, "webber.config.json"), "utf8"));
const WORKSPACE = resolve(ROOT, cfg.workspace); // "../webber-projects" → absolute
// if cfg.workspace is missing → throw / exit 2 (fail loud, never silent exit 0)
```

### Existing test idiom to mirror (synthetic tmp fixtures, plain node)
```js
// Source: engine/verify/test.mjs + engine/state.test.mjs (live)
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path"; import { tmpdir } from "node:os";
const root = mkdtempSync(join(tmpdir(), "webber-gateguard-"));
let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };
// ... build fixtures, invoke hook as subprocess, assert exit code ...
rmSync(root, { recursive: true, force: true });
process.exit(pass ? 0 : 1);
```

## Validation Architecture

> nyquist_validation: no `.planning/config.json` present this session; treat as enabled per default.

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Native node test scripts (no runner) — `node <file>.test.mjs`, exit 0/1 |
| Config file | none — convention only (`engine/verify/test.mjs`, `engine/state.test.mjs`) |
| Quick run command | `node engine/verify/test.mjs && node engine/state.test.mjs` |
| Full suite command | `node engine/verify/test.mjs && node engine/state.test.mjs && node .claude/hooks/gate-guard.test.mjs` (new) |

There is no `test` script in `package.json` and no test runner dependency. `[VERIFIED: package.json]` Node is v25.9.0 (engines require ≥23). `[VERIFIED: node --version]` New tests MUST follow the synthetic-tmp-fixture, plain-`node`, `process.exit(pass?0:1)` idiom.

### How to test the hook in isolation
The hook reads **no stdin**; it discovers state from disk + `webber.config.json`. So a test can:
1. Build a synthetic `$WORKSPACE` tree in a tmp dir with a `<slug>/PROGRESS.md` containing a `gate-pending:` line and (optionally) the required artifacts.
2. Invoke the hook as a subprocess so the real `process.exit` code is observable:
   `import { spawnSync } from "node:child_process"; const r = spawnSync("node", [hookPath], { encoding: "utf8" });`
   Assert on `r.status` (exit code) and `r.stderr` (actionable message). Point the hook at the tmp workspace via the config-resolution path the chosen design uses (e.g. a test-only `WEBBER_WORKSPACE` env override, or a temp `webber.config.json`). **The planner should add a config/env override seam** so the hook can be aimed at a fixture workspace without mutating the repo's real config — this is the one piece of test-affordance the current hook lacks.

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| GATE-01 | pending gate + missing artifact → exit 2 + stderr | subprocess | `node .claude/hooks/gate-guard.test.mjs` | ❌ Wave 0 |
| GATE-01 | pending gate satisfied → exit 0 | subprocess | same | ❌ Wave 0 |
| GATE-01 | state location absent / no project → deterministic, NOT a silent pass (clean exit 0 only when legitimately idle; exit 2 when config unresolvable) | subprocess | same | ❌ Wave 0 |
| GATE-01 | non-Webber idle Stop (no directive) → exit 0 (no false block) | subprocess | same | ❌ Wave 0 |
| GATE-01 | `gate-check.mjs` map unchanged | regression | `node engine/verify/test.mjs` | ✅ exists |
| GATE-02 | every path in `CLAUDE.md` exists; zero `state/` refs | static check | grep assertion (see Wave 0) | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `node engine/verify/test.mjs && node engine/state.test.mjs` (prove no spine regression)
- **Per wave merge:** full suite incl. new `gate-guard.test.mjs`
- **Phase gate:** full suite green + the four CONTEXT verifiability simulations demonstrated + `grep -n "state/" CLAUDE.md` returns nothing.

### Wave 0 Gaps
- [ ] `.claude/hooks/gate-guard.test.mjs` — covers GATE-01 (all four behaviors via subprocess + exit-code assertions)
- [ ] Config/env override seam in `gate-guard.mjs` (e.g. honor `WEBBER_WORKSPACE`) so the test can aim the hook at a fixture workspace without touching real config
- [ ] A GATE-02 link-existence assertion (a tiny script or a line in the hook test) that fails if `CLAUDE.md` contains `state/` or references a non-existent path
- [ ] Optional: add a `"test"` script to `package.json` chaining the three test files (improves repeatability; not strictly required)

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | hook + tests (ESM) | ✓ | v25.9.0 (≥23 ok) | — |
| `webber.config.json` `workspace` | Option A workspace resolution | ✓ | `../webber-projects` | env override `WEBBER_WORKSPACE` |
| `$WORKSPACE/<slug>/` dirs | live directive/gate targets | n/a at rest (created per project) | — | tests use synthetic tmp trees |
| Test runner (Jest/Vitest) | — | ✗ (intentionally none) | — | native `node *.test.mjs` (existing idiom) |

No external services, no network. Phase is code + one doc edit only.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| In-harness `state/PROGRESS-*.md` ledgers + hook scans `state/` | `$WORKSPACE/<slug>/` is the live project home; `engine/state.mjs`/`gate-check.mjs` already operate there | `state/` deleted (this restructure) | The hook never caught up → the regression. Option A finishes aligning the hook with the already-migrated authority. |

**Deprecated/outdated:** the `state/` directory and every reference to it (`gate-guard.mjs:17,21`; `CLAUDE.md:6,8`; doctrine GATE 5 ledger convention) — Phase 1 fixes the hook + entrypoint; the rest is Phase 5's link sweep.

## Claude Code Stop-hook mechanics (confirmed against live wiring)

`[CITED: Claude Code hooks behavior, cross-checked with this repo's own .claude/hooks/README.md]`
- A `Stop` hook entry in `.claude/settings.json` runs a command on session Stop. Exit code is the control signal: **exit 0 = allow stop (silent); non-zero (the repo uses 2) → stderr is fed back to the agent and the stop is blocked.** This repo's README:9,18-20 documents exactly this contract and the existing code relies on it. `[VERIFIED: settings.json + gate-guard.mjs:38-42 + hooks/README.md]`
- Matcher `*` means it fires on all Stops — the no-false-block requirement (Pitfall 2) is load-bearing.
- The hook receives hook context on stdin as JSON in general, but **this hook ignores stdin and works purely from disk/config** — so isolation tests need only assert subprocess exit codes. `[VERIFIED: no stdin read in code]`

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Writing the `gate-pending:` directive to `$WORKSPACE/<slug>/PROGRESS.md` (one conductor line) is acceptable Phase-1 surface and does not cross into Phase 2's STATE-01 relocation | The GATE-01 Decision (Option A) | If the owner deems it Phase 2 scope, fall back to the fail-loud hybrid; the silent-pass is still removed either way |
| A2 | The hook may add a `WEBBER_WORKSPACE` (or similar) env override purely as a test seam without violating "no config that configures nothing" | Validation Architecture | Low — it's a test affordance; if rejected, tests use a temp `webber.config.json` copy instead |

## Open Questions

1. **Where does the conductor write the directive in Phase 1?**
   - What we know: today `webber/SKILL.md:26,58` write to `state/PROGRESS-<slug>.md` (gone). Option A repoints to `$WORKSPACE/<slug>/PROGRESS.md`.
   - What's unclear: whether that single repoint belongs in Phase 1 or is deferred to Phase 2.
   - Recommendation: do it in Phase 1 (Option A) — it's the minimal change that gives the hook a *real* live location to scan, avoiding a disguised silent pass; confirm with owner (A1).

2. **Should `.claude/hooks/README.md` be updated this phase?**
   - It documents the now-changed scan location (`:12,18`). Leaving it makes the hook's own doc dead immediately.
   - Recommendation: update those two lines as a coherence touch with the GATE-01 change (not the full Phase-5 sweep).

## Sources

### Primary (HIGH confidence) — all read live this session
- `.claude/hooks/gate-guard.mjs` — the bug at `:17,21`; fail-silent paths; no stdin read
- `.claude/settings.json` — Stop hook wiring, matcher `*`
- `engine/verify/gate-check.mjs` — `gateCheck()` contract, REQUIRED map (reuse, do-not-regress)
- `engine/state.mjs` — `analyze()` over `$WORKSPACE/<slug>/` (reuse)
- `engine/verify/test.mjs`, `engine/state.test.mjs` — test idiom to mirror
- `CLAUDE.md` — dead refs at `:6,8`
- `doctrine/gates.md` — gate definitions; GATE 5 ledger convention at `:46-47`
- `.claude/skills/webber/SKILL.md` — directive writer at `:26,58`; `state.mjs analyze` as source of truth at `:22`
- `.claude/hooks/README.md` — hook contract + scan doc
- `package.json` — node ≥23, no test runner; `webber.config.json` — `workspace: ../webber-projects`
- Live shell: `ls state` → absent; `node --version` → v25.9.0; remaining `state/` refs grep

### Secondary (MEDIUM)
- `.planning/research/DIAGNOSIS.md` (H3, H4) — corroborated by direct code read

## Metadata

**Confidence breakdown:**
- Hook behavior / bug location: HIGH — read live, `state/` absence confirmed by shell
- GATE-01 fix options: HIGH on the bug & constraints; the chosen option is a scoping decision (A1) the owner should confirm
- GATE-02 fix: HIGH — exact lines verified, replacement targets verified-existing files
- Testability: HIGH — idiom is in-repo; the only new affordance is a config/env seam

**Research date:** 2026-06-15
**Valid until:** stable (internal code; ~30 days) — re-verify if `state/` is recreated or `webber.config.json` workspace changes
