---
phase: 7
slug: invocable-distribution
status: approved
nyquist_compliant: true
wave_0_complete: false
created: 2026-06-15
---

# Phase 7 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.
> Derived from `07-RESEARCH.md` § Validation Architecture.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node built-in `node:test` + `node:assert` (matches existing `engine/**/*.test.mjs`, `.claude/hooks/*.test.mjs`) |
| **Config file** | none — tests run directly (`node <file>.test.mjs`) |
| **Quick run command** | `node engine/verify/clean-test.mjs` |
| **Full suite command** | `node --test` over `engine/` + `.claude/hooks/` + new `tests/` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `node engine/verify/clean-test.mjs` + the touched install test
- **After every plan wave:** Run the full `*.test.mjs` suite
- **Before `/gsd-verify-work`:** cold-install-into-throwaway-project test green under ≥2 agents (Claude + Codex)
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 7-01-01 | 01 | 1 | DIST-01 | T-7-01 | installer writes only marker-guarded regions; never blind-overwrites existing settings/AGENTS.md | integration | `node tests/install-claude.test.mjs` | ❌ W0 | ⬜ pending |
| 7-01-02 | 01 | 1 | DIST-02 | — | invocation writes ALL state to `$WORKSPACE`; installed home stays unmutated | integration | extend `node engine/verify/clean-test.mjs` | ⚠️ extend | ⬜ pending |
| 7-01-03 | 01 | 1 | DIST-05 | — | universal AGENTS.md present, links resolve, no stale retro line | unit | `node tests/agents-md.test.mjs` | ❌ W0 | ⬜ pending |
| 7-01-04 | 01 | 1 | DIST-01/02 | — | gate-check runs as a CLI from any cwd with `$WORKSPACE` arg | unit | `node tests/gate-cli-portable.test.mjs` | ❌ W0 | ⬜ pending |
| 7-02-01 | 02 | 2 | DIST-03 | T-7-01 | single-source core; adapters generated; cold-invoke under ≥2 agents (Claude + Codex) resolves `@`-includes | integration | `node tests/install-multi-agent.test.mjs` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `tests/install-claude.test.mjs` — DIST-01 cold install + file-layout assertions
- [ ] `tests/install-multi-agent.test.mjs` — DIST-03 ≥2-agent (Claude + Codex) cold invoke; adapter `@`-includes resolve
- [ ] `tests/agents-md.test.mjs` — DIST-05 universal surface present + links resolve + no stale retro line
- [ ] `tests/gate-cli-portable.test.mjs` — gate-check runs from arbitrary cwd with `$WORKSPACE` arg
- [ ] Extend `engine/verify/clean-test.mjs` — DIST-02 "no write-back into the installed home"

*Reuse: existing `gate-guard.test.mjs`, `entrypoint-links.test.mjs`, `clean-test.mjs`, `links-test.mjs`.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Live cold-invoke under a real Codex CLI (loop survives, gates fire) | DIST-03 | Requires the Codex agent binary installed on the machine; the installer itself only needs Node | Install via `npx the-webber install --codex` into a throwaway project, invoke the conductor cold, confirm all writes land in `$WORKSPACE` and a failing gate blocks advance |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 30s
- [x] `nyquist_compliant: true` set in frontmatter

> `wave_0_complete` stays `false` until execution writes the five Wave 0 test files; the *strategy* is approved at plan time because the plans realize every Wave 0 requirement it lists.

**Approval:** approved 2026-06-15
