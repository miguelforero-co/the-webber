# Hooks — the deterministic enforcement layer

The Webber's gates are not advisory prose (that was the predecessor's single point of failure — `doctrine/gates.md`). They are enforced by code the agent cannot rationalize past. Enforcement has three layers; the hook is only the automation on top:

1. **The authority — deterministic scripts (exit codes are law):**
   - `engine/verify/gate-check.mjs <phase> <projectDir>` — exits non-zero if a phase's required artifacts are missing/empty (the mechanical half of the verifier).
   - `engine/slop-detector/detect.mjs <path>` — exits non-zero if a built site contains a mechanically-detectable ratified tell (banned fonts/colors/copy/emoji). A backstop to the critic agent + evaluator, never a replacement (structural tells stay with them).
2. **The judgment — the `verifier` and `critic` agents** run these scripts and add the semantic read (e.g. "are these THIS project's bench winners?", "is this tell really present in context?").
3. **The automation — this hook.** A `Stop` hook (`.claude/settings.json`) runs `gate-guard.mjs`, which blocks the agent from stopping while a declared gate is failing.

## How the gate guard works
Before the orchestrator advances past a phase, it writes a directive into that project's ledger `$WORKSPACE/<slug>/PROGRESS.md`:

```
gate-pending: <phase> | <projectPath>
```

On every Stop, `gate-guard.mjs` resolves `$WORKSPACE` (from `webber.config.json`, or `WEBBER_WORKSPACE`), scans each `$WORKSPACE/<slug>/PROGRESS.md` for `gate-pending:` lines, runs `gate-check` for each, and:
- **all pass** → silent exit 0 (the orchestrator then clears the directive and records the gate as passed);
- **any fails** → exit 2 with the missing artifacts on stderr, which Claude Code feeds back — the phase cannot be quietly skipped.

No pending directive → the hook is a no-op (it never blocks normal conversation or non-project work).

## Why a Stop hook (honest note)
Claude Code hooks fire on tool/lifecycle events, not on a native "phase transition" signal. The `gate-pending` directive in PROGRESS is how the orchestrator declares intent to advance; the Stop hook is the chokepoint that verifies it. This is deliberately simple and robust over clever-but-fragile phase detection. The scripts remain the real authority — runnable and CI-able independent of any hook.
