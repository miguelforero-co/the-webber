# Phase 2: State Externalization - Context

**Gathered:** 2026-06-15
**Status:** Ready for planning
**Source:** Authored from the diagnosis (`.planning/research/DIAGNOSIS.md`) + Phase 1 outcome.

<domain>
## Phase Boundary

**In scope:** Move ALL per-project / per-run state OUT of the harness into `$WORKSPACE/<project>/`, so the harness holds zero project sediment and passes the "clean test."

This completes what Phase 1 began. Phase 1 already repointed the gate-pending directive to `$WORKSPACE/<slug>/PROGRESS.md` and pointed the entrypoint at `engine/state.mjs analyze $WORKSPACE/<slug>`. Phase 2 finishes the relocation across every remaining writer and reader, and adds a verifiable clean-test.

**Explicitly NOT in scope (later phases):**
- Changing WHAT retro does with learnings (no spec write-back) — that is **Phase 3**. Phase 2 only moves WHERE retro writes its run log/output (location), not the de-accumulation of content.
- Reshaping criterion / de-historicizing docs — **Phase 4**.
- Skill thinning / dedup / the broader dead-link sweep — **Phase 5** (only fix dead links this phase that are a direct consequence of the state move).
- Packaging/invocability — **Phase 7**.
</domain>

<decisions>
## Implementation Decisions

### The new state model (locked)
- **There is no global in-harness state file.** The old `state/STATE.md` (global session handoff) and `state/roadmap.md` are gone for good — do NOT recreate them. A resuming session derives position from disk via `engine/state.mjs analyze $WORKSPACE/<slug>` (already wired into `CLAUDE.md` in Phase 1). (STATE-03)
- **All per-project run state lives in `$WORKSPACE/<project>/`.** The single run-state artifact is `$WORKSPACE/<slug>/PROGRESS.md` (the ledger that also carries `gate-pending:` directives, established in Phase 1). Run logs / session notes, if any, also go under `$WORKSPACE/<slug>/`. (STATE-01)
- `$WORKSPACE` resolves from `webber.config.json` (`workspace` key), with the `WEBBER_WORKSPACE` env seam (consistent with the Phase 1 hook).

### Writers to repoint (STATE-01) — every remaining in-harness state write
- `.claude/skills/webber/SKILL.md` **Finish step** (~line 58): currently writes/closes `state/STATE.md` + `state/PROGRESS-<slug>.md`. Repoint to close the project's `$WORKSPACE/<slug>/PROGRESS.md`; drop the global `state/STATE.md` write entirely (no global state).
- `.claude/skills/direction/SKILL.md` (~line 47): records approval in `state/PROGRESS-<project>.md` → `$WORKSPACE/<slug>/PROGRESS.md`.
- `.claude/skills/retro/SKILL.md` (~line 31): records run results in `state/runs/` → `$WORKSPACE/<slug>/` (location only; content-severance is Phase 3).
- `doctrine/gates.md` GATE 5 (~lines 46-47): the ledger convention references `state/PROGRESS-<project>.md` → `$WORKSPACE/<slug>/PROGRESS.md`.
- `doctrine/orchestration.md` (~line 54): "re-audit items live in `state/roadmap.md`" → there is no `state/roadmap.md`; relocate the concept to the project workspace or remove the dead reference.
- `doctrine/principles.md` (~lines 9,16) and `README.md` (~line 18): update the `state/` folder concept to the externalized model.

### The clean test (STATE-02) — must be verifiable by a check
- Add a deterministic check (a `.mjs` test in the existing idiom, e.g. `engine/verify/clean-test.mjs` or similar) that asserts:
  1. No `state/` directory exists in the harness, and nothing in the harness tree is a per-project ledger.
  2. No skill/doctrine/hook instructs a write to an in-harness state path (grep: no `state/PROGRESS`, `state/STATE`, `state/runs`, `state/roadmap` write targets remain).
  3. Gate enforcement still works after all project state is removed (reuse Phase 1's gate-guard behavior — a harness with zero project state is a clean idle harness, exit 0; not a broken one).
- The check should be runnable and green at phase end, and is the literal proof of "delete all project state → harness intact."

### Guardrails (do NOT regress)
- `engine/verify/gate-check.mjs`, `engine/state.mjs` — reuse, do not rewrite (state.mjs already analyzes `$WORKSPACE/<slug>/`).
- The Phase 1 hook fix (`gate-guard.mjs`) and entrypoint (`CLAUDE.md`) — do not undo; build on them.
- The phase→skill→artifact→gate-check spine and the capability→model table.
- Do not sweep ALL dead links (Phase 5) — only the ones the state move directly creates/resolves.
</decisions>

<canonical_refs>
## Canonical References

### Writers / readers of state
- `.claude/skills/webber/SKILL.md` (conductor — Finish step, ledger writes)
- `.claude/skills/direction/SKILL.md`, `.claude/skills/retro/SKILL.md`
- `.claude/hooks/gate-guard.mjs` (Phase 1 — reads `$WORKSPACE/<slug>/PROGRESS.md`; the read target Phase 2 must stay consistent with)
- `engine/state.mjs` (the analyzer / source of truth — reuse), `engine/state.test.mjs`
- `engine/verify/gate-check.mjs`, `engine/verify/test.mjs`

### Doctrine referencing state
- `doctrine/gates.md` (GATE 5 / ledger), `doctrine/orchestration.md` (line ~54), `doctrine/principles.md` (lines ~9,16)
- `CLAUDE.md` (Phase 1 already repointed session-start — keep consistent), `README.md` (state row)
- `webber.config.json` (the `workspace` key)

### Evidence
- `.planning/research/DIAGNOSIS.md` (H1 outputs-leak; H4 state-substrate breakage + location contradiction)
- `.planning/phases/01-gate-repair/01-01-SUMMARY.md` (what Phase 1 already moved)
</canonical_refs>

<specifics>
## Specific Ideas
- The diagnosis "clean test" framing IS the definition of done for STATE: `rm -rf` all project/run state → harness intact, runnable, gates enforce, zero dead references.
- Keep the ledger format identical to what the Phase 1 hook scans (`gate-pending: <phase> | $WORKSPACE/<slug>`), so reader and writers stay in lockstep.
</specifics>

<deferred>
## Deferred Ideas
- Retro content de-accumulation (no write-back into harness primitives/criterion/doctrine) → Phase 3.
- Full dead-link sweep + skill thinning → Phase 5.
- A dedicated `webber-tools query` JSON resolver → v2 (DIST-04); `engine/state.mjs analyze --json` suffices for now.
</deferred>

---

*Phase: 02-state-externalization*
*Context gathered: 2026-06-15 (authored from diagnosis + Phase 1 outcome)*
