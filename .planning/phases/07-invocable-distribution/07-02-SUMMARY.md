---
phase: 07-invocable-distribution
plan: 02
subsystem: infra
tags: [installer, capability-registry, codex, multi-agent, marker-guarded, stop-hook, gate-portability, distribution]

# Dependency graph
requires:
  - phase: 07-invocable-distribution
    plan: 01
    provides: descriptor-driven bin/install.js (selectRuntimesFromArgs/loadCapability/resolveConfigHome/stageCore/generateClaudeAdapter/writeEntrypoint) + capabilities/claude/capability.json + entrypoints/AGENTS.md
provides:
  - capabilities/codex/capability.json — second runtime descriptor (registry proof: adding a runtime = one JSON file)
  - bin/install.js — listCapabilities() registry enum + --codex/--all + wireGateHook (descriptor-driven optional Stop-hook, no per-runtime branch)
  - tests/install-multi-agent.test.mjs — DIST-03 ≥2-agent cold-invoke proof (both adapters resolve + single-source core)
  - staged .claude/hooks/ in the core so gate-guard.mjs lands home-anchored under <home>/the-webber/
affects: [phase 07.3/v2 — Antigravity+Gemini descriptors reuse the same registry + wireGateHook dispatch; full per-dialect hook translation matrix]

# Tech tracking
tech-stack:
  added: []  # built-ins only (node:fs/path/os/url) — no new deps (D4 gate path stays npm-free)
  patterns:
    - "Registry enumeration: --all reads capabilities/* off disk via listCapabilities(); no hardcoded runtime set in install.js"
    - "Descriptor-driven optional hook: hooksSurface !== 'none' → marker-tagged JSON Stop entry MERGED (never blind-overwrite) into the per-dialect config file (settings.json | codex-hooks.json), command home-anchored to the validated absolute configHome"
    - "Home-anchored portable hook: .claude/hooks/ ships inside the staged core so gate-guard.mjs's ROOT=../.. resolves to <home>/the-webber/ with zero edits to the hook body"

key-files:
  created:
    - capabilities/codex/capability.json
    - tests/install-multi-agent.test.mjs
  modified:
    - bin/install.js

key-decisions:
  - "--all enumerates capabilities/* from disk (listCapabilities) rather than a hardcoded ['claude','codex'] — adding a runtime stays a one-file change (DIST-03 registry-over-branching)"
  - "wireGateHook is fully descriptor-driven (hooksSurface !== 'none' guard + a {surface->filename} map); Claude and Codex share the identical JSON Stop shape, only the config filename differs — no if(runtime===) branch"
  - "The managed Stop entry is tagged the-webber:gate-guard and MERGED: a user's pre-existing Stop hooks are preserved and a re-run replaces only the managed entry (idempotent — exactly 1 managed entry after N installs, T-7-01)"
  - "gate-guard.mjs left byte-unchanged: staged at <home>/the-webber/.claude/hooks/, its existing ROOT=resolve(dir,'..','..') already resolves to the staged core — the body is portable as-is, no WEBBER_HOME fallback needed for MVP"
  - "Codex entrypoint is the verbatim entrypoints/AGENTS.md (Codex reads it natively); no Codex-specific entrypoint authored — entrypoint selection reads descriptor.runtime.entrypoint"

patterns-established:
  - "One generator, N pointers: the thin SKILL @-include is cross-agent, so generateClaudeAdapter serves every descriptor keyed off the resolved home — the conductor body is never duplicated per runtime"
  - "Single-source proof in test: a sentinel core file (doctrine/spec-driven-design.md) asserted byte-identical across two staged homes"

requirements-completed: [DIST-03]

# Metrics
duration: 4min
completed: 2026-06-15
---

# Phase 07 Plan 02: Cross-Agent Invocable Distribution (Codex) Summary

**Generalized the installer from one descriptor to a registry: adding Codex was adding `capabilities/codex/capability.json` (not editing `install.js`'s body). `--codex`/`--all` enumerate the registry off disk, the entrypoint (CLAUDE.md vs AGENTS.md) and the optional Stop-hook are read straight off each descriptor, and the same neutral core is staged byte-identically into a Claude home and a Codex home — DIST-03's literal ≥2-agent cold-invoke proven, with the conductor CLI gate-check staying the primary authority on every runtime.**

## Performance

- **Duration:** ~4 min
- **Started:** 2026-06-15T23:18:10Z
- **Completed:** 2026-06-15T23:21:45Z
- **Tasks:** 2
- **Files modified:** 3 (2 created, 1 modified)

## Accomplishments

- **DIST-03** — `node bin/install.js install --all` installs Claude + Codex from their descriptors with no `if (runtime===…)` tree. `tests/install-multi-agent.test.mjs` stages the core into two fresh tmp homes (`CLAUDE_CONFIG_DIR` + `CODEX_HOME`), asserts each runtime's generated SKILL adapter `@`-include resolves on disk under its OWN home, asserts Codex writes `AGENTS.md` (its native entrypoint, NOT `CLAUDE.md`), and proves single-source by asserting `doctrine/spec-driven-design.md` is byte-identical across both staged cores.
- **Registry over branching** — `listCapabilities()` enumerates `capabilities/*/capability.json` off disk; `--all` expands to that set; `--<id>` selects one iff its descriptor exists. The runtime set is never hardcoded in `install.js`.
- **Descriptor-driven optional Stop-hook** — `wireGateHook` fires only where `hooksSurface !== "none"` (Claude `settings-json`, Codex `codex-hooks.json`), MERGING a marker-tagged (`the-webber:gate-guard`) Stop entry whose command is `node "<configHome>/the-webber/.claude/hooks/gate-guard.mjs"` (home-anchored, built from the validated absolute home — T-7-07). A pre-existing user Stop hook is preserved; re-runs keep exactly one managed entry (idempotent — T-7-01).
- **Portable hook, zero edits** — staging `.claude/hooks/` into the core lands `gate-guard.mjs` at `<home>/the-webber/.claude/hooks/`, where its existing `ROOT = resolve(dir, "..", "..")` already resolves to the staged core. Verified live: the staged hook fails loud (exit 2) on an unresolvable workspace, exactly as in-repo.
- **CLI gate stays primary (T-7-08)** — the conductor CLI gate-check (Plan 01 AGENTS.md) is the authority on every runtime; the Stop-hook is a redundant net, and the `!== "none"` guard omits it safely for any future hookless runtime without losing enforcement.

## Task Commits

1. **Task 1: DIST-03 multi-agent cold-invoke test (RED)** — `afbf215` (test)
2. **Task 2: codex descriptor + --codex/--all + optional Stop-hook (GREEN)** — `5c2817f` (feat)

_TDD note: Task 1 authored the RED multi-agent test (claude path GREEN, codex path RED); Task 2 is the GREEN implementation._

## Files Created/Modified

- `capabilities/codex/capability.json` — Codex runtime descriptor; differs from claude only in `configHome` (`.codex`/`CODEX_HOME`), `configFormat` (`toml`), `entrypoint` (`AGENTS.md`), `commandStyle` (`shell-var`), `hooksSurface` (`codex-hooks.json`), `converter` (`convertToCodexSkill`).
- `bin/install.js` — added `readdirSync` import; `listCapabilities()` (registry enum); `selectRuntimesFromArgs` now handles `--all` + any `--<id>` present in the registry; added `.claude/hooks` to `CORE_DIRS`; added `wireGateHook` (descriptor-driven, marker-guarded merge); `install()` now calls `wireGateHook` and returns its path; CLI usage string + output extended.
- `tests/install-multi-agent.test.mjs` — DIST-03 ≥2-agent test in the house `check()` idiom (`node:*` only, `spawnSync` + two `mkdtempSync` homes aimed via the env seams), with on-disk `@`-include resolution and a byte-equality single-source assertion.

## Decisions Made

- **Registry enumerated off disk** — `--all` is data, not a constant. This is the literal DIST-03 "adapters generated from a single source" at the flag layer too.
- **Hook wiring is JSON-shape-shared, filename-keyed** — both supported surfaces hold the same `hooks.Stop[]` JSON; only the destination filename differs (`settings.json` vs `codex-hooks.json`), so a `{surface->filename}` map drives the write with no runtime conditional.
- **gate-guard.mjs untouched** — its `ROOT` already resolves correctly when staged; editing it risked regressing `gate-guard.test.mjs`. The `WEBBER_HOME` env-seam fallback the plan offered "if needed" was not needed.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing critical functionality] Claude now also gets the home-anchored Stop-hook**
- **Found during:** Task 2 (wiring `wireGateHook` descriptor-driven)
- **Issue:** Plan 01's installer wrote no Stop-hook into the Claude home — the gate-net existed only in-repo. Because `wireGateHook` is descriptor-driven off `hooksSurface` (which Claude's descriptor already declares as `settings-json`), the optional net now wires uniformly for BOTH runtimes, closing a gap where a freshly-installed Claude home had no redundant gate net (the CLI gate still enforced, but the net is the plan's stated intent: "where hooksSurface supports a Stop-equivalent (Claude + Codex both do), the installer wires an optional gate-net hook").
- **Files modified:** `bin/install.js` (`wireGateHook` + `install()`)
- **Verification:** Live install of `--claude` writes a marker-tagged `settings.json` Stop entry with a home-anchored command; `tests/install-claude.test.mjs` still GREEN (it does not assert against the hook).
- **Committed in:** `5c2817f`

---

**Total deviations:** 1 auto-fixed (1 missing-functionality, Rule 2). No scope creep — it is the descriptor-driven generalization the plan intended, now covering Claude as a side-effect of removing per-runtime special-casing.

## Issues Encountered

- The acceptance grep required the literal `hooksSurface !== "none"` form; the first draft used a local `surface === "none"` short-circuit (semantically identical) which the grep didn't match. Reworded the guard to the exact `descriptor.runtime.hooksSurface !== "none"` form — resolved within Task 2.

## User Setup Required

- **Codex CLI (manual live verification only):** The installer itself needs only Node. The MANUAL 07-VALIDATION.md live cold-invoke (install via `--codex` into a throwaway project, invoke the conductor cold under a real Codex agent, confirm a failing gate blocks advance) requires the Codex binary on the developer machine. Out of automated scope; the ≥2-agent staging + adapter-resolution + single-source proof is fully covered by `tests/install-multi-agent.test.mjs`.

## Out of Scope (deferred to 07.3 / v2, per plan)

- Antigravity + Gemini descriptors/converters; `.claude-plugin/plugin.json` + `gemini-extension.json` manifests.
- Full `hooksSurface: none`/partial-runtime degradation hardening (the `!== "none"` guard already omits the hook safely; the per-dialect translation matrix is 07.3).
- Runtime auto-detection; DIST-04.

## Next Phase Readiness

- The registry + `wireGateHook` dispatch generalize to any further runtime by adding one `capabilities/<id>/capability.json` — no `install.js` body change required (proven by Codex being exactly that).
- No blockers.

---
*Phase: 07-invocable-distribution*
*Completed: 2026-06-15*

## Self-Check: PASSED

- All 2 created files (`capabilities/codex/capability.json`, `tests/install-multi-agent.test.mjs`) + the modified `bin/install.js` + this SUMMARY exist on disk.
- Both task commits (`afbf215`, `5c2817f`) present in git history.
- Full suite GREEN (9/9): install-multi-agent, install-claude, clean-test, gate-guard, entrypoint-links, verify/test, links-test, agents-md, gate-cli-portable.
