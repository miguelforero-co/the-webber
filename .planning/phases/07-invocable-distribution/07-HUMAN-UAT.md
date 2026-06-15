---
status: partial
phase: 07-invocable-distribution
source: [07-VERIFICATION.md, 07-VALIDATION.md]
started: 2026-06-15T23:33:51Z
updated: 2026-06-15T23:33:51Z
---

## Current Test

[awaiting human testing]

## Tests

### 1. Live cold-invoke under a real Codex CLI binary
expected: Installing via `node bin/install.js install --codex` (with `CODEX_HOME` pointing at a throwaway dir), opening that dir in Codex, and invoking the conductor via the installed `AGENTS.md` starts the pipeline loop; attempting to advance without `brief.md` blocks at the gate with a non-zero exit. All run state/outputs land in the project workspace, never written back into the staged `<home>/the-webber/` core.
result: [pending]

## Summary

total: 1
passed: 0
issues: 0
pending: 1
skipped: 0
blocked: 0

## Gaps
