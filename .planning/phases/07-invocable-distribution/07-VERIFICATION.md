---
phase: 07-invocable-distribution
verified: 2026-06-15T23:31:56Z
status: human_needed
score: 3/3
overrides_applied: 0
human_verification:
  - test: "Live cold-invoke under a real Codex CLI binary"
    expected: "Install via `node bin/install.js install --codex` into a throwaway project, invoke the conductor cold, confirm all writes land in $WORKSPACE and a failing gate blocks advance"
    why_human: "Requires the Codex CLI binary installed on the developer machine; the installer itself only needs Node, but verifying the conductor loop fires correctly under a real Codex agent runtime cannot be done programmatically without the Codex binary present"
---

# Phase 7: Invocable Distribution — Verification Report

**Phase Goal:** The Webber works like GSD — not a folder you open, but a system you invoke in any project and it runs the full design pipeline (consistent questions, loops, knowing when/where/how to save and advance), with all state in that project's workspace.
**Verified:** 2026-06-15T23:31:56Z
**Status:** human_needed
**Re-verification:** No — initial verification

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | The harness installs to a runtime home (e.g. `~/.claude/`) and its skills/commands + conductor are invocable from an arbitrary project directory — without copying the organism into that project | VERIFIED | `tests/install-claude.test.mjs` GREEN: `install --claude` stages `<home>/the-webber/doctrine/pipeline.md`, generates `<home>/skills/webber/SKILL.md` (@-include home-anchored to staged core), writes `<home>/CLAUDE.md`. Gate-cli-portable test GREEN: `gate-check.mjs` runs from arbitrary cwd with `<projectDir>` arg |
| 2 | Invoking the harness in any project starts the pipeline loop and writes ALL run state/outputs to that project's workspace, never back into the harness distribution | VERIFIED | `engine/verify/clean-test.mjs` Assertion 10 GREEN: cold install into tmp home + simulated run into separate `$WORKSPACE/<slug>/` — snapshot of staged `<home>/the-webber/` is byte-for-byte unmutated; zero write-back proven |
| 3 | The loop is deterministic and self-describing: the same gate questions/checkpoints fire every run, it knows where it is via externalized state, and it advances/saves the same way — verifiable by invoking it cold in a fresh throwaway project | VERIFIED (automated portion) / HUMAN NEEDED (live Codex runtime) | `tests/install-multi-agent.test.mjs` GREEN: Claude + Codex homes both installed from the same single-source core (byte-identical `doctrine/spec-driven-design.md` across both staged homes); Codex home has `AGENTS.md` + home-anchored adapter; gate portability proven as CLI. Live cold-invoke under a real Codex binary requires manual testing (07-VALIDATION.md Manual-Only) |

**Score:** 3/3 truths verified (automated). 1 human verification item outstanding.

### Deferred Items

None. All DIST-01/02/03/05 items are verifiable within this phase.

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `bin/install.js` | Built-ins-only installer CLI: `resolveConfigHome`, `cpSync`, marker-guarded writes | VERIFIED | 267 lines; shebang `#!/usr/bin/env node`; exports `selectRuntimesFromArgs`, `loadCapability`, `resolveConfigHome`, `stageCore`, `generateClaudeAdapter`, `writeEntrypoint`, `wireGateHook`, `install`; all imports `node:*` only |
| `capabilities/claude/capability.json` | Claude runtime descriptor (`id: claude`, `prefix: the-webber-`, `hooksSurface: settings-json`) | VERIFIED | Parses as JSON; contains `"id": "claude"`, `"prefix": "the-webber-"`, `"hooksSurface": "settings-json"`, `"env": ["CLAUDE_CONFIG_DIR"]` |
| `capabilities/codex/capability.json` | Codex runtime descriptor (`id: codex`, `CODEX_HOME`, `entrypoint: AGENTS.md`, `hooksSurface: codex-hooks.json`) | VERIFIED | Parses as JSON; contains `"id": "codex"`, `"name": ".codex"`, `"CODEX_HOME"`, `"entrypoint": "AGENTS.md"`, `"hooksSurface": "codex-hooks.json"` |
| `entrypoints/AGENTS.md` | Universal home-anchored agent surface, `$WEBBER_HOME`, `gate-check.mjs`, `doctrine/spec-driven-design.md`, `$WORKSPACE/<slug>`, no stale retro directive, ≥25 lines | VERIFIED | 45 lines; all paths `$WEBBER_HOME`-anchored; explicit CLI-gate authority prose on line 36; no `accumulates neutral primitives`; all referenced core paths resolve under repo root (agents-md test GREEN, 20/20 checks) |
| `entrypoints/CLAUDE.md` | Thin marker-guarded pointer to AGENTS.md; contains marker string `the-webber:start (managed by installer)` | VERIFIED | 15 lines; contains `"the-webber:start (managed by installer)"` in the comment block describing the installer's behavior; `$WEBBER_HOME` placeholder resolves at install time |
| `package.json` | `bin.the-webber: bin/install.js`, `files` allow-list including `capabilities` and `entrypoints`, `engines.node >=23`, 3 original deps | VERIFIED | Contains `"the-webber": "bin/install.js"`, `"files"` array with `"capabilities"` and `"entrypoints"`, `"node": ">=23"` |
| `tests/install-claude.test.mjs` | DIST-01 cold-install test with `spawnSync`, `CLAUDE_CONFIG_DIR`, asserts staged core + entrypoint + adapter @-include | VERIFIED | EXISTS; GREEN (5/5 checks pass) |
| `tests/agents-md.test.mjs` | DIST-05 static-grep test: AGENTS.md present, links resolve, no stale retro line, names `gate-check.mjs` | VERIFIED | EXISTS; GREEN (20/20 checks pass) |
| `tests/gate-cli-portable.test.mjs` | Gate portability test: `gate-check.mjs` from foreign cwd; positive (exit 0) + negative (exit 1) | VERIFIED | EXISTS; GREEN (2/2 checks pass) |
| `tests/install-multi-agent.test.mjs` | DIST-03 ≥2-agent test: Claude + Codex homes, both adapter @-includes resolve, `AGENTS.md` for Codex, single-source byte-equality | VERIFIED | EXISTS; GREEN (14/14 checks pass) |
| `engine/verify/clean-test.mjs` (Assertion 10) | DIST-02 zero write-back: cold install + simulated run → staged home unmutated | VERIFIED | Assertion 10 GREEN within the full 76-assertion suite; CLEAN TEST: PASS |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| `bin/install.js` | `capabilities/<id>/capability.json` | `loadCapability(id)` → `JSON.parse(readFileSync(join(PKG_ROOT, "capabilities", id, "capability.json")))` | WIRED | Confirmed at line 73-74; dispatch is entirely off the descriptor — `grep -qE 'if \(runtime ?==='` finds zero matches |
| Generated `<home>/skills/webber/SKILL.md` | `<home>/the-webber/doctrine/pipeline.md` | `@`-include rewritten to resolved staged home at generation time | WIRED | Cold install test confirms adapter contains `@<home>/the-webber/doctrine/pipeline.md` (absolute, home-anchored); `install-claude` and `install-multi-agent` tests both assert @-include resolves on disk under the home |
| `entrypoints/AGENTS.md` | `engine/verify/gate-check.mjs` | Home-anchored CLI invocation string `node "$WEBBER_HOME/engine/verify/gate-check.mjs"` | WIRED | Line 36 of `entrypoints/AGENTS.md`; `agents-md.test.mjs` asserts "names gate-check.mjs" |
| `bin/install.js` → `wireGateHook` | `.claude/hooks/gate-guard.mjs` (staged, home-anchored) | `hooksSurface !== "none"` guard + marker-guarded merge into `settings.json` / `codex-hooks.json` | WIRED | Lines 195-227 of `bin/install.js`; `descriptor.runtime.hooksSurface !== "none"` guard present; `{settings-json: settings.json, codex-hooks.json: codex-hooks.json}` map drives write; `.claude/hooks` included in `CORE_DIRS` |

### Data-Flow Trace (Level 4)

Not applicable to this phase. Phase 7 delivers infrastructure artifacts (installer, descriptors, entrypoints, tests) — not components or pages that render dynamic data. No data-flow from a database or state store to a render layer.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| `bin/install.js` exports expected functions | `node -e "import(...).then(m => { console.log(typeof m.resolveConfigHome); ... })"` | All 5 key functions: `function` | PASS |
| `bin/install.js` exits 2 on bad invocation (no args) | `node bin/install.js` | `exit: 2` (usage error printed) | PASS |
| `install --claude` into tmp home passes all 5 DIST-01 checks | `node tests/install-claude.test.mjs` | INSTALL-CLAUDE TESTS: PASS | PASS |
| `gate-check.mjs` runs from foreign cwd (DIST-01/02) | `node tests/gate-cli-portable.test.mjs` | GATE-CLI-PORTABLE TESTS: PASS | PASS |
| Full `clean-test.mjs` suite (76 assertions including DIST-02 Assertion 10) | `node engine/verify/clean-test.mjs` | CLEAN TEST: PASS | PASS |
| ≥2-agent cold-invoke with byte-identical single-source core (DIST-03) | `node tests/install-multi-agent.test.mjs` | INSTALL-MULTI-AGENT TESTS: PASS (14/14) | PASS |
| Live conductor loop under real Codex binary | Manual (Codex binary required) | N/A | SKIP — human_needed |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|------------|-------------|--------|----------|
| DIST-01 | 07-01-PLAN | Distributable package; installer detects agent/runtime; installs to correct home; invocable from arbitrary project dir | SATISFIED | `bin/install.js` + `capabilities/claude/capability.json` implement descriptor-driven install; `tests/install-claude.test.mjs` GREEN; cold install produces `<home>/the-webber/`, `<home>/skills/webber/SKILL.md`, `<home>/CLAUDE.md` |
| DIST-02 | 07-01-PLAN | Invoking in any project writes ALL run state to workspace, never back into distribution | SATISFIED | `clean-test.mjs` Assertion 10 GREEN; DIST-02 zero-write-back invariant proven by snapshot before/after a simulated project run |
| DIST-03 | 07-02-PLAN | Single-source core; adapters GENERATED (no per-runtime copies); ≥2-agent cold-invoke verifiable | SATISFIED (automated) / HUMAN NEEDED (live Codex runtime) | `capabilities/codex/capability.json` added; `listCapabilities()` registry enumerates off disk; `--all` is descriptor-driven; `install-multi-agent.test.mjs` GREEN: Claude + Codex staged from same core, byte-identical `spec-driven-design.md`; no `if (runtime===…)` branch in `bin/install.js`; live Codex binary test is Manual-Only per 07-VALIDATION.md |
| DIST-05 | 07-01-PLAN | Universal agent-agnostic instruction surface (`AGENTS.md` standard) | SATISFIED | `entrypoints/AGENTS.md`: 45 lines, home-anchored, CLI-gate authority prose, no stale retro directive; all 20 `agents-md.test.mjs` checks GREEN |

### Anti-Patterns Found

| File | Pattern | Severity | Impact |
|------|---------|----------|--------|
| None found | — | — | — |

Anti-pattern scan over all phase 7 key files (`bin/install.js`, `capabilities/*/capability.json`, `entrypoints/AGENTS.md`, `entrypoints/CLAUDE.md`, `tests/*.test.mjs`): no TODO/FIXME/HACK/PLACEHOLDER, no `return null`/`return {}` stubs, no hardcoded empty state, no cwd-relative core paths in generated adapters or entrypoints.

### Human Verification Required

#### 1. Live Cold-Invoke Under a Real Codex CLI

**Test:** Install via `node bin/install.js install --codex` (with `CODEX_HOME=/tmp/codex-test-home`) into a fresh throwaway project directory. Then open the project in Codex (the CLI binary), invoke the conductor via the `AGENTS.md` entrypoint, and attempt to brief a project.

**Expected:**
- The conductor loop starts (the pipeline flow from brief through retro is described in the session-start)
- A failing gate (e.g. attempt to advance past brief without a `brief.md`) blocks advance — `gate-check.mjs` exits non-zero
- All writes (PROGRESS.md, run logs, outputs) land in `$WORKSPACE/<slug>/`, never in `$CODEX_HOME/the-webber/`

**Why human:** Requires the Codex CLI binary installed on the developer machine. The installer itself only needs Node, but invoking the conductor under a live Codex agent runtime cannot be verified programmatically without the Codex binary. This is the "Manual-Only" verification explicitly flagged in 07-VALIDATION.md.

### Gaps Summary

No automated gaps found. All 3 roadmap success criteria have been verified programmatically. The single outstanding item (live Codex cold-invoke) is a planned Manual-Only verification — not a gap in the implementation.

The automated test coverage (9 test files, GREEN):
- `tests/install-claude.test.mjs` — DIST-01 (5/5)
- `tests/agents-md.test.mjs` — DIST-05 (20/20)
- `tests/gate-cli-portable.test.mjs` — gate portability (2/2)
- `tests/install-multi-agent.test.mjs` — DIST-03 (14/14)
- `engine/verify/clean-test.mjs` — DIST-02 + 75 earlier assertions (76/76)
- `.claude/hooks/gate-guard.test.mjs` — gate enforcement (9/9)
- `.claude/hooks/entrypoint-links.test.mjs` — entrypoint links (7/7)
- `engine/verify/test.mjs` — gate-check correctness (10/10)
- `engine/verify/links-test.mjs` — reference links (144+/144+)

---

_Verified: 2026-06-15T23:31:56Z_
_Verifier: Claude (gsd-verifier)_
