# Phase 1: Gate Repair - Context

**Gathered:** 2026-06-15
**Status:** Ready for planning
**Source:** Authored from the four-investigation diagnosis (`.planning/research/DIAGNOSIS.md`) — captures the locked decisions a discuss-phase would.

<domain>
## Phase Boundary

**In scope:** Restore the deterministic safety net that is broken on disk right now.
1. The Stop hook (`.claude/hooks/gate-guard.mjs`) must enforce gates correctly — it must NOT silently `process.exit(0)` into a no-op just because its expected state location is absent.
2. The session entrypoint (`CLAUDE.md`) must point only at files that exist — no reference to the deleted `state/` tree.

**Explicitly NOT in scope (deferred to later phases):**
- The full relocation of run state to `$WORKSPACE/<project>/` — that is **Phase 2 (State Externalization)**. Phase 1 restores *correctness of enforcement* and *entrypoint integrity* only.
- Severing the retro write-back — **Phase 3**.
- Reshaping criterion / de-historicizing — **Phase 4**.
- Any skill thinning / dedup — **Phase 5**.

The point of Phase 1 is narrow and urgent: make gates verifiably enforce again, and make a fresh session load without dead references — with the smallest, safest change.
</domain>

<decisions>
## Implementation Decisions

### Enforcement correctness (GATE-01)
- The hook must never interpret "my state location is missing" as "no gates pending → allow stop." That silent `exit(0)` is the exact regression (`gate-guard.mjs:21`). It degraded "hard, hook-enforced gates" into "prose gates" — the precise predecessor failure mode `doctrine/gates.md` exists to prevent.
- Desired behavior: enforcement runs deterministically whether or not run-state exists. A genuinely idle session (no active project / no pending gate) may stop; an active project with an unmet gate must be blocked (exit 2 + actionable stderr).
- **Do NOT re-introduce an in-harness accumulating state directory** to satisfy this. Prefer making enforcement robust to a missing/relocated state location (location-agnostic, or fail-loud rather than fail-silent). The proper `$WORKSPACE`-based ledger home is Phase 2's job; Phase 1 must simply stop the silent no-op without recreating sediment inside the harness.

### Entrypoint integrity (GATE-02)
- `CLAUDE.md` session-start currently tells every session to read `state/STATE.md` (deleted) and resume from `state/PROGRESS-<project>.md` (deleted). Fix so every path it references exists.
- Keep this minimal and coherent with the direction of travel (state will live per-project in `$WORKSPACE`). Acceptable Phase-1 fixes: repoint to the live source of truth (`engine/state.mjs` analysis of `$WORKSPACE/<slug>/`, which the conductor already uses), or remove/replace the dead step. Do not invent the full Phase-2 mechanism here — just eliminate dead references while leaving the entrypoint truthful.

### Guardrails (do NOT regress)
- `engine/verify/gate-check.mjs` — the REQUIRED-artifact map and gate logic. The diagnosis confirmed it is clean and consistent with the pipeline spine. Reuse it; do not rewrite it.
- `engine/state.mjs` — already analyzes `$WORKSPACE/<slug>/`; it is NOT dead (naming collision with the deleted `state/` dir). Reuse, don't rebuild.
- The phase→skill→artifact→gate-check spine and the single-sourced capability→model table must not change.

### Verifiability (the phase's own gate)
The fix is done only when all of these are demonstrably true:
- Simulate an active project with a pending gate whose artifact is missing/empty → hook blocks stop (exit 2, actionable message).
- Simulate the same gate satisfied → hook allows stop.
- Simulate the state location absent → hook does NOT silently allow stop (no `exit(0)` no-op); it behaves deterministically (enforces or fails loud, per the chosen design).
- Open a fresh/resuming session via `CLAUDE.md` → every referenced path exists; zero references to the deleted `state/` tree.
</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### The broken enforcement layer
- `.claude/hooks/gate-guard.mjs` — the Stop hook; `:16-22` is the silent-no-op bug (`exit(0)` when `state/` absent)
- `.claude/hooks/README.md` — documents the hook + the PROGRESS-ledger scan
- `.claude/settings.json` — wires the `Stop` hook (`:4-15`)

### The gate logic (reuse, do not regress)
- `engine/verify/gate-check.mjs` — REQUIRED-artifact map (`:18-31`), gate verdict logic
- `engine/state.mjs` — project state analysis over `$WORKSPACE/<slug>/` (live source of truth used by the conductor)

### The entrypoint + gate doctrine
- `CLAUDE.md` — session-start (`:6,8` dead references to `state/`)
- `doctrine/gates.md` — gate definitions; GATE 5 / ledger convention (`:46-47`) references the deleted `state/`
- `.claude/skills/webber/SKILL.md` — the conductor writes the `gate-pending` ledger (`:26,58`); shows how enforcement is meant to be triggered

### Full evidence
- `.planning/research/DIAGNOSIS.md` — the four-investigation diagnosis (H4 = wiring/coherence trace has the exact breakage)
</canonical_refs>

<specifics>
## Specific Ideas

- The diagnosis (H4) is explicit: `gate-guard.mjs:21` does `if (!existsSync(STATE)) process.exit(0);`. That single line is the decapitation. The minimal correct fix targets exactly this fail-silent behavior.
- The location contradiction to keep in mind (resolved properly in Phase 2, only neutralized here): the hook reads ledgers from the in-harness `state/` while `gate-check.mjs` operates on `$WORKSPACE/<slug>/` — the two were glued by a `| <projectPath>` field in the directive.
</specifics>

<deferred>
## Deferred Ideas
- Full `$WORKSPACE/<project>/` relocation of all run state → Phase 2.
- Deriving pending gates from project state instead of trusting an agent-written `gate-pending:` directive → consider in Phase 2 when the ledger home is finalized.
</deferred>

---

*Phase: 01-gate-repair*
*Context gathered: 2026-06-15 (authored from diagnosis)*
