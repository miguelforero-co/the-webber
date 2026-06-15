# Phase 7: Invocable Distribution — Research

**Researched:** 2026-06-15
**Domain:** Cross-agent harness distribution (npm runtime-home installer, AGENTS.md/SKILL.md universal surfaces, gate portability without hooks)
**Confidence:** HIGH on the architecture (GSD code + Linux-Foundation standards verified); MEDIUM on per-agent edge behavior (Antigravity/Codex hook contracts move fast); LOW only on a few owner-policy choices flagged below.

## Summary

The Webber must become what GSD already is: a framework installed once to a per-agent **runtime home** (`~/.claude/`, `~/.codex/`, `~/.gemini/…`) and **invoked from any project directory**, writing all run state to `$WORKSPACE/<project>/` (Phase 2 already did this). GSD proves the entire pattern in shipping code: a single npm package (`@opengsd/gsd-core`) with a `bin` installer (`bin/install.js`) that takes `--<runtime>` flags, reads a **capability registry** (`capabilities/<id>/capability.json`) describing each runtime's config home, entrypoint, command/skill layout, converter, and hook surface, and lays down **thin per-agent adapters that `@`-include the heavy logic from the runtime home**. The neutral core is single-source; the adapters are generated. This is exactly DIST-01/02/03/05. [VERIFIED: gsd-core-next/bin/install.js, capabilities/*/capability.json]

The 2026 cross-agent standards have converged in The Webber's favor. **AGENTS.md** is the Linux-Foundation-stewarded universal instruction surface (60,000+ repos; read natively by Codex, Cursor, Copilot, Gemini CLI, Antigravity, Windsurf, Zed, and 20+ tools; Claude Code reads it as a CLAUDE.md fallback). **SKILL.md** is now an open cross-agent standard (Claude, Codex, Gemini, Cursor, Antigravity, 35+ tools read `.../skills/<name>/SKILL.md` unmodified). The Webber's skills are already SKILL.md and its doctrine is already markdown — so the *content* is already portable; only the *distribution mechanism and path-resolution* need building. [CITED: linuxfoundation/AAIF AGENTS.md; agensi.io / paperclipped.de SKILL.md standard]

The one load-bearing risk is **gate enforcement**, which today is a Claude Code `Stop` hook (`gate-guard.mjs`). Cross-agent, hook contracts differ (Codex `Stop`, Gemini `Stop`/lifecycle JSON-over-stdin, Cursor/Copilot partial, opencode none). The robust answer — which the Webber's conductor *already implements* — is to make the explicit conductor gate-step the **primary** enforcement (`node engine/verify/gate-check.mjs <phase> <projectDir>` run as step 5 of the loop) and treat the per-runtime hook as an **optional safety net** generated only where the runtime supports a Stop-equivalent. Gates survive everywhere because the deterministic engine is a CLI, not a hook.

**Primary recommendation:** Mirror GSD's npm-bin + runtime-home + capability-registry pattern. Ship a self-contained package; install the neutral core once to `<agentHome>/the-webber/`; generate thin per-agent entrypoints (`CLAUDE.md`/`AGENTS.md` + SKILL.md/command adapters that `@`-include from the runtime home); make gate enforcement a conductor step with hooks as optional per-runtime garnish. Split into 3 sub-phases; MVP = self-contained package + universal AGENTS.md + Claude install + Codex install (the two tier-1 agents the owner named that share SKILL.md).

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Package + version + `bin` entry | Distribution (npm) | — | `npx the-webber install` is the invocation surface; mirrors `@opengsd/gsd-core` `bin` map |
| Runtime detection / selection | Installer (Node CLI) | — | `--claude/--codex/--gemini/--all` flags + capability registry; no magic auto-detect needed for MVP |
| Neutral core (doctrine/criterion/primitives/engine) | Runtime home (`<agentHome>/the-webber/`) | — | Single-source, installed once, replaced wholesale on update — never copied into the project |
| Per-agent entrypoint (CLAUDE.md / AGENTS.md) | Agent config home root | — | Universal instruction surface; AGENTS.md is the lowest common denominator |
| Per-agent commands/skills (adapters) | Agent skills/commands dir | — | Thin `@`-include pointers to the runtime home; generated per converter |
| Pipeline orchestration (the loop) | Conductor skill (markdown, agent-run) | Engine CLI | The agent reads the skill and runs the loop; engine provides deterministic checks |
| Gate enforcement (authority) | Engine CLI (`gate-check.mjs`) | Per-runtime Stop hook (optional) | CLI is runtime-agnostic and always available; hook is a redundant net where supported |
| Run state / outputs | Project workspace (`$WORKSPACE/<project>/`) | — | Already externalized in Phase 2 — zero writes back into the distribution |

## Standard Stack

### Core
| Library / Mechanism | Version | Purpose | Why Standard |
|---------------------|---------|---------|--------------|
| Node.js (built-ins only) | ≥ 22 (Webber pins ≥ 23) | Installer + engine; `fs`/`path`/`os`/`url`, no runtime deps | GSD's installer + core use only built-ins so the framework runs under any agent's Node [VERIFIED: gsd package.json `engines.node>=22`, `.clinerules` "No external dependencies in core"] |
| npm package + `bin` | n/a | `bin: { "the-webber": "bin/install.js" }` → `npx the-webber install` | GSD ships 3 bins (`gsd-core`/`gsd-tools`/`gsd_run`) this way [VERIFIED: gsd package.json:5-9] |
| `files` allow-list | n/a | Ship only the framework dirs; exclude node_modules/tests | GSD `files: [bin, commands, gsd-core, agents, .claude-plugin, gemini-extension.json, GEMINI.md, hooks, scripts]` [VERIFIED: gsd package.json:10-21] |
| Capability registry (JSON descriptors) | n/a | One `capability.json` per runtime = single source for install surface, home, layout, converter, hook dialect | Replaces inline `if (runtime==='x')` branching; "single source of truth drives all surfaces" [VERIFIED: gsd capabilities/claude/capability.json; runtime-config-adapter-registry.cts:5-30] |

### Supporting
| Mechanism | Purpose | When to Use |
|-----------|---------|-------------|
| AGENTS.md (universal entrypoint) | Agent-agnostic instruction surface for Codex/Antigravity/Gemini/others | Always — it is the cross-tool default; DIST-05 |
| CLAUDE.md (Claude-specific entrypoint) | Claude Code's native instruction file; can be a symlink to AGENTS.md | Claude install; keep separate only if Claude needs Claude-only directives |
| SKILL.md adapters | Portable skill files in `<home>/skills/<name>/SKILL.md` | All SKILL-capable agents (Claude/Codex/Gemini/Antigravity/Cursor) — read unmodified |
| Slash-command adapters | `commands/<ns>/<cmd>.md` thin `@`-include files | Agents whose primary surface is commands (Gemini global commands, Claude local commands) |
| `.claude-plugin/plugin.json` + `gemini-extension.json` | Native plugin/extension manifests | Optional convenience channels; v2 polish, not MVP |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| npm-bin runtime-home installer (GSD model) | Claude Code plugin / marketplace only | Plugin is Claude-only — fails DIST-05's cross-agent requirement; good as a *secondary* channel, not the spine |
| npm-bin installer | MCP server | MCP exposes *tools*, not an installable instruction framework + skills + entrypoint; orthogonal (Webber may *use* MCP for image gen, but it is not the distribution mechanism) |
| Universal AGENTS.md | Per-agent hand-written entrypoints | Duplicates the same prose N times — violates SSOT and the zero-accumulation ethos; AGENTS.md is one file every agent reads |
| Single-source core + generated adapters | Copy full skill bodies into each agent dir | Duplication rots; GSD ships thin adapters that `@`-include the runtime home — one core, N pointers [VERIFIED: gsd commands/gsd/ship.md body = 2 include lines] |

**Installation (target UX, mirroring GSD):**
```bash
# from any project directory:
npx the-webber install --claude          # install to ~/.claude/the-webber + Claude adapters
npx the-webber install --codex           # install to ~/.codex + Codex SKILL adapters
npx the-webber install --all             # all supported runtimes
# then, in the project, invoke the pipeline (e.g. /webber or the brief→…→retro flow)
```

**Version verification (do at plan time):** `npm view @opengsd/gsd-core version` returned `1.5.0-rc.4` in the studied copy [VERIFIED: gsd package.json:3]. The Webber does not publish to npm (Out of Scope, REQUIREMENTS.md:68) — install is to a runtime home, not a public registry. So "version" here means the package's own semver for the installer, not a registry release.

## Architecture Patterns

### System Architecture Diagram

```
  Owner runs in ANY project dir:  npx the-webber install --<runtime>
            │
            ▼
   ┌─────────────────────────────────────────────────────────┐
   │  INSTALLER  (bin/install.js, Node built-ins only)        │
   │   1. parse --<runtime> flags  → selected runtimes        │
   │   2. for each runtime: read capabilities/<id>/           │
   │        capability.json  (configHome, layout, converter,  │
   │        entrypoint, hooksSurface)                          │
   │   3. resolve agent home (~/.claude, ~/.codex, ~/.gemini) │
   │   4. stage NEUTRAL CORE once → <home>/the-webber/        │
   │   5. GENERATE thin adapters via per-runtime converter    │
   │   6. write entrypoint (CLAUDE.md | AGENTS.md)            │
   │   7. (if hooksSurface≠none) wire optional gate hook      │
   └─────────────────────────────────────────────────────────┘
            │ writes (idempotent, marker-guarded)
            ▼
  ┌───────────────────────────┐      ┌──────────────────────────────┐
  │ AGENT CONFIG HOME          │      │ NEUTRAL CORE (single source) │
  │  CLAUDE.md / AGENTS.md  ───┼──@──▶│  <home>/the-webber/          │
  │  skills/<name>/SKILL.md ───┼──@──▶│   doctrine/  criterion/      │
  │  commands/<ns>/*.md     ───┼──@──▶│   primitives/  engine/*.mjs  │
  │  (optional) hook config ───┼─────▶│   (gate-check, state, slop)  │
  └───────────────────────────┘      └──────────────────────────────┘
            │ agent invokes /webber or brief→…→retro
            ▼
  ┌──────────────────────────────────────────────────────────────┐
  │ THE LOOP (conductor skill, agent-run; engine = authority)     │
  │   state.mjs analyze $WORKSPACE/<slug> → where am I?           │
  │   run next phase skill → produce artifact                     │
  │   gate-check.mjs <phase> $WORKSPACE/<slug>  ◀── PRIMARY GATE  │
  │     PASS→advance · FAIL→re-enter phase (never clear)          │
  │   (optional Stop hook re-runs gate-check as a net)            │
  └──────────────────────────────────────────────────────────────┘
            │ ALL writes
            ▼
   $WORKSPACE/<project>/   (brief, bench, direction, site, PROGRESS.md, RETRO.md)
   — never back into <home>/the-webber/  (zero-accumulation invariant)
```

### Recommended Project Structure (the distributable package)
```
the-webber/                      # the npm package / repo
├── bin/
│   └── install.js               # runtime-detecting installer (Node built-ins)
├── capabilities/                # ONE descriptor per runtime (single source)
│   ├── claude/capability.json
│   ├── codex/capability.json
│   ├── gemini/capability.json
│   └── antigravity/capability.json
├── core/                        # NEUTRAL CORE staged to <home>/the-webber/
│   ├── doctrine/  criterion/  primitives/  engine/   # moved as-is
│   └── skills/                  # SKILL.md sources (one set, converted per agent)
├── entrypoints/
│   ├── AGENTS.md                # universal surface (template)
│   └── CLAUDE.md                # Claude surface (template, may symlink AGENTS.md)
├── package.json                 # bin + files allow-list + engines.node
└── README.md
```
> Note: this is the *package* shape. The current repo already holds `doctrine/ criterion/ primitives/ engine/ .claude/skills/` — Phase 7 reorganizes them under a stage-able `core/` (or keeps them and points the installer at them) and adds `bin/` + `capabilities/`. [ASSUMED — the exact folder move is an owner/planner choice; see Owner Decisions]

### Pattern 1: Capability descriptor → install plan (single-source per-agent adapters)
**What:** Each runtime is described once in JSON; the installer dispatches off the descriptor instead of `if (runtime === 'x')`.
**When to use:** Every runtime The Webber supports.
**Example (GSD's claude descriptor, abbreviated):**
```jsonc
// Source: gsd-core-next/capabilities/claude/capability.json
{
  "id": "claude",
  "runtime": {
    "configHome": { "kind": "dot-home", "name": ".claude", "env": ["CLAUDE_CONFIG_DIR"] },
    "configFormat": "settings-json",
    "artifactLayout": {
      "global": [ { "kind": "skills", "destSubpath": "skills", "prefix": "gsd-",
                    "nesting": "flat", "converter": "convertClaudeCommandToClaudeSkill" } ],
      "local":  [ { "kind": "commands", "destSubpath": "commands/gsd", "prefix": "gsd-" },
                  { "kind": "agents",   "destSubpath": "agents",       "prefix": "gsd-" } ]
    },
    "commandStyle": "slash-hyphen",
    "hooksSurface": "settings-json",
    "hookEvents": "claude",
    "extendedHookEvents": ["SubagentStop", "Stop", "PreCompact", "FileChanged"]
  }
}
```

### Pattern 2: Thin adapter that `@`-includes the runtime home
**What:** The file in the agent's command/skill dir carries no logic — it points at the core.
**Example:**
```markdown
<!-- Source: gsd-core-next/commands/gsd/ship.md (body) -->
<execution_context>
@~/.claude/gsd-core/workflows/ship.md
</execution_context>
Execute the ship workflow from @~/.claude/gsd-core/workflows/ship.md end-to-end.
```
For The Webber: a Claude skill `the-webber/skills/webber/SKILL.md` body becomes `@~/.claude/the-webber/doctrine/pipeline.md` + a pointer to the conductor procedure. One core; the adapter is a 2-line include.

### Pattern 3: Path resolution — the central porting change
**What:** Today every skill/CLAUDE.md uses **cwd-relative** paths (`node engine/state.mjs`, `doctrine/pipeline.md`) that assume the cwd *is* the harness. Invoked from a project dir, these break.
**Fix:** Resolve the core from the runtime home, not the project. Two viable mechanisms (planner picks):
- (a) `@`-include rewrites to absolute runtime-home paths at generation time (`@~/.claude/the-webber/doctrine/pipeline.md`) — GSD's approach.
- (b) Engine invocations use an env/home anchor (`node ~/.claude/the-webber/engine/state.mjs analyze <projectDir>`), and the engine already takes `projectDir` as an arg (it does — `gate-check.mjs` and `state.mjs` both accept `<projectDir>` [VERIFIED: engine/verify/gate-check.mjs:74-77, engine/state.mjs:61]).

### Anti-Patterns to Avoid
- **Copying the organism into the project.** The whole point (REQUIREMENTS.md:47, ROADMAP.md:111) is invocation without copying — install to the home, run from anywhere.
- **Hand-writing N entrypoints.** Use one AGENTS.md template + Claude symlink/variant; never N hand-maintained copies.
- **Letting the GSD/any generic `generate-claude-md` step overwrite The Webber's entrypoint.** Explicit constraint (PROJECT.md:64). The installer owns a *marker-guarded* region, never a blind overwrite.
- **Making the hook the only gate.** It decapitates on any hookless runtime (and decapitated once already — DIAGNOSIS H4). The CLI is the authority.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Per-runtime install branching | A growing `if (runtime==='codex')…` tree in install.js | A capability-registry descriptor per runtime + a dispatch table | GSD retired exactly this hand-kept branching in favor of descriptors; "single source of truth drives all surfaces" [VERIFIED: runtime-config-adapter-registry.cts:5-30] |
| Cross-agent instruction format | A bespoke Webber instruction file | AGENTS.md (Linux Foundation standard, 60k+ repos, read by 20+ tools) | Reinventing it forfeits free cross-tool adoption [CITED: AAIF AGENTS.md] |
| Cross-agent skill format | A bespoke skill packaging | SKILL.md (open standard, 35+ tools read it unmodified) | The Webber's skills are *already* SKILL.md — keep them [CITED: agensi.io / paperclipped.de] |
| Runtime config-home resolution | Hardcoded `~/.claude` etc. | Descriptor-driven resolver with env overrides + probe | Homes differ (`.codex`/CODEX_HOME, `.gemini`, nested `.gemini/antigravity`) [VERIFIED: capabilities/{codex,gemini,antigravity}/capability.json] |
| Idempotent re-install / update | Ad-hoc file writes | Marker-guarded regions (GSD uses `# GSD … managed by installer` markers) | Lets update overwrite the core wholesale without clobbering user-owned files [VERIFIED: install.js:97,177; GEMINI/copilot markers] |

**Key insight:** The 2026 ecosystem standardized the two hardest parts (instruction surface = AGENTS.md, skill surface = SKILL.md). The Webber's *content* is already in both formats. The genuine engineering is the **installer + capability registry + path resolution**, not the agent-facing files.

## Runtime State Inventory

> This is a packaging/distribution phase, not a rename. No stored data or live-service migration. Inventory of what the installer touches on the target machine:

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | None — the framework is stateless; all run state already lives in `$WORKSPACE/<project>/` (Phase 2). | None — verified by Phase 2 clean-test (`engine/verify/clean-test.mjs`). |
| Live service config | Per-agent config homes the installer writes: `~/.claude/`, `~/.codex/` (or `$CODEX_HOME`), `~/.gemini/`, `~/.gemini/antigravity/` (probed). Settings/TOML may already contain user content. | Installer must write marker-guarded regions only; never blind-overwrite settings.json / config.toml / AGENTS.md. [VERIFIED: GSD marker pattern install.js:97,177] |
| OS-registered state | None — no Task Scheduler / launchd / systemd registration. Optional hooks register only inside the agent's own settings, not the OS. | None. |
| Secrets/env vars | Image-gen keys (`FAL_KEY`, `COMPOSIO_API_KEY`) read only by `scripts/genimg.ts` from env (per ~/CLAUDE.md). Installer must NOT touch these. | None — distribution does not manage secrets. |
| Build artifacts / installed packages | The Webber's `node_modules` (`dembrandt`, `designlang`, `playwright`) — these are engine deps, not framework deps. The *installer* itself uses Node built-ins only. | Decide whether engine runtime deps install into the runtime home or are assumed present. [ASSUMED — see Owner Decision D4: playwright/designlang availability in the runtime home] |

**Nothing found in Stored data / OS-registered / Secrets categories — verified against Phase 2 externalization and the current scripts.**

## Common Pitfalls

### Pitfall 1: cwd-relative paths break when invoked from a project
**What goes wrong:** Skills/CLAUDE.md say `node engine/state.mjs` and `doctrine/pipeline.md` — relative to cwd. Invoked from `~/projects/acme`, those resolve to `~/projects/acme/engine/...` (nonexistent), so the loop can't find its own core.
**Why it happens:** The harness was authored as a folder you `cd` into; Phase 7 changes the invocation contract.
**How to avoid:** Generate adapters whose includes/commands resolve to the runtime home (`@~/.claude/the-webber/...` or `node $WEBBER_HOME/engine/...`). The engine already accepts `<projectDir>` as an explicit arg, so only the *core* location needs anchoring, not the project. [VERIFIED: gate-check.mjs:74, state.mjs:61]
**Warning signs:** "file not found: doctrine/pipeline.md" or gate-check reading the wrong dir during a cold install test.

### Pitfall 2: the entrypoint still contradicts the de-accumulation invariant
**What goes wrong:** `CLAUDE.md:24` still says "retro is mandatory — it accumulates only neutral primitives." That contradicts Phase 3/4 (retro writes only to the project; no write-back). If the AGENTS.md/CLAUDE.md templates are generated *from* the current entrypoint, the contradiction propagates to every agent.
**Why it happens:** The entrypoint is hand-edited (correctly — PROJECT.md:64) but predates the de-accumulation phases at the time of this research.
**How to avoid:** When authoring the universal AGENTS.md, derive it from the *post-Phase-3/4* doctrine (`doctrine/spec-driven-design.md`), not the stale line. Flag for the planner. [VERIFIED: CLAUDE.md:24 vs RETRO-01/02 in REQUIREMENTS.md]

### Pitfall 3: assuming every agent has a Stop hook
**What goes wrong:** Wiring gate enforcement only through a Stop hook leaves hookless runtimes ungated (GSD marks `opencode` hooksSurface `none`; Copilot is `copilot-inline`; Cursor `cursor-hooks-json`). The Webber already suffered the decapitation failure mode once (DIAGNOSIS H4).
**How to avoid:** Make the conductor's explicit `gate-check.mjs` step the authority (it already is — conductor step 5). Generate the hook only where `hooksSurface` supports a Stop-equivalent, and translate the event name per dialect (Claude `Stop`, Codex `Stop`, Gemini lifecycle). [VERIFIED: capabilities hooksSurface values; CITED: Codex/Gemini hook docs]

### Pitfall 4: blind-overwriting a user's existing AGENTS.md / settings
**What goes wrong:** A user may already have an AGENTS.md or `~/.codex/config.toml`. A naive installer clobbers it.
**How to avoid:** Marker-guarded managed regions, idempotent re-runs. [VERIFIED: GSD `# … managed by gsd-core installer` markers, install.js:97,177]

## Code Examples

### Resolve a runtime config home (descriptor-driven, env-overridable)
```javascript
// Pattern distilled from gsd-core-next/src/runtime-homes.cts
// Source: gsd-core-next/src/runtime-homes.cts:285-309
function resolveConfigHome(descriptor, { env, home }) {
  // descriptor: { kind:'dot-home', name:'.codex', env:['CODEX_HOME'] }
  for (const k of descriptor.env || []) if (env[k]) return expandTilde(env[k], home);
  if (descriptor.kind === 'dot-home') return path.join(home, descriptor.name);
  if (descriptor.kind === 'dot-home-nested')           // antigravity → ~/.gemini/antigravity
    return path.join(home, descriptor.parent, descriptor.name);
  // 'xdg' (opencode): XDG_CONFIG_HOME → subdir
}
```

### Conductor gate step (the portable gate — already in the Webber)
```bash
# Source: the-webber/.claude/skills/webber/SKILL.md step 5 (the loop)
# Authority is the CLI, not the hook — runs under ANY agent:
node "$WEBBER_HOME/engine/verify/gate-check.mjs" <phase> "$WORKSPACE/<slug>"
#   exit 0 = PASS → advance ; exit 1 = FAIL → re-enter phase (never clear)
```

### Thin per-agent skill adapter (generated)
```markdown
<!-- generated into <home>/skills/webber/SKILL.md ; mirrors gsd commands/gsd/ship.md -->
---
name: webber
description: The conductor — drive an approved-brief project through the pipeline, gates enforced.
---
@~/.claude/the-webber/doctrine/pipeline.md
@~/.claude/the-webber/doctrine/gates.md
Run the conductor loop from @~/.claude/the-webber/.claude/skills/webber/SKILL.md end-to-end.
```

## State of the Art

| Old Approach | Current Approach (2026) | When Changed | Impact |
|--------------|-------------------------|--------------|--------|
| One instruction file per tool (`.cursorrules`, `CLAUDE.md`, …) | **AGENTS.md** universal surface, Linux-Foundation stewarded | OpenAI Aug 2025 → AAIF late 2025 | One file every agent reads; CLAUDE.md becomes a Claude-only superset or a symlink [CITED: AAIF] |
| Skills locked to Claude `.claude/skills/` | **SKILL.md** open standard across 35+ tools | late 2025 → 2026 | The Webber's SKILL.md files are portable as-is to Codex/Gemini/Antigravity/Cursor [CITED: agensi.io] |
| Hooks = Claude-only | Codex (Stop + 8 events), Gemini (12 lifecycle events, JSON-over-stdin like Claude, default-on since v0.26) | Codex Apr 2026, Gemini v0.26 | A Stop-equivalent net is possible on the major agents — but contracts differ, so the CLI remains the portable authority [CITED: Codex/Gemini hook docs] |
| Hand-branched per-runtime installers | Descriptor/capability-registry-driven install plan | GSD ADR-857 | Adding a runtime = adding one JSON descriptor, not editing the installer body [VERIFIED: runtime-config-adapter-registry.cts] |

**Deprecated/outdated:**
- Treating Claude Code plugin/marketplace as *the* distribution path — it is Claude-only; correct as a *secondary* channel, wrong as the spine for a cross-agent goal.
- Auto-detecting the runtime by sniffing — GSD uses explicit `--<runtime>` flags (deterministic, testable); prefer that for MVP.

## Recommended Architecture

**Distribution mechanism:** npm package with a `bin` installer, exactly like GSD (`npx the-webber install --<runtime>`). Justification vs alternatives:
- **vs Claude plugin/marketplace:** plugin is Claude-only → fails DIST-05 (cross-agent). Keep `.claude-plugin/plugin.json` as an *optional convenience channel* (v2), not the spine.
- **vs MCP server:** MCP exposes tools, not an installable instruction-framework + skills + entrypoint. Orthogonal; the Webber may consume MCP (image gen) but does not distribute via it.
- The npm-bin model is the only one that is simultaneously cross-agent, installs to a runtime home, and generates per-agent adapters from one core.

**Single-source core + generated adapters (DIST-03):** Neutral core (`doctrine/ criterion/ primitives/ engine/` + SKILL.md sources) staged once to `<agentHome>/the-webber/`. Per-agent adapters (SKILL.md / command / entrypoint) are **generated** from a `capabilities/<id>/capability.json` descriptor + a converter — no duplicated per-runtime copies. Adding a runtime = one descriptor.

**Universal entrypoint (DIST-05):** Author one `AGENTS.md` (derived from `doctrine/spec-driven-design.md` + the invariants block of the current CLAUDE.md, minus the stale retro line). For Claude, either symlink `CLAUDE.md → AGENTS.md` or ship a Claude variant that adds Claude-only directives. Marker-guarded so re-install/update is idempotent and never clobbers user content.

**State (DIST-02):** Already done — all writes go to `$WORKSPACE/<project>/`; the conductor re-derives position from `state.mjs analyze`. Phase 7 must only ensure the *core* is found in the home while the *project* stays the cwd argument.

**Engine + hooks mapping:** Engine is plain `.mjs` with both importable exports and a CLI taking `<projectDir>` — runtime-agnostic already. Hooks are the only Claude-specific surface; map per `hooksSurface` (below) and degrade to "no hook, CLI gate only" where unsupported.

## Per-Agent Support Matrix

| Agent | Config home | Entrypoint file | Skill/command location | Command style | Hook surface (gate net) | Tier / notes |
|-------|-------------|-----------------|------------------------|---------------|--------------------------|--------------|
| **Claude Code** | `~/.claude` (`CLAUDE_CONFIG_DIR`) | `CLAUDE.md` (reads AGENTS.md as fallback) | `skills/<name>/SKILL.md` (global); `commands/`, `agents/` (local) | slash-hyphen | `settings.json` → `Stop` ✅ (current Webber hook) | Tier 1; full support, matches today |
| **Codex CLI** | `~/.codex` (`CODEX_HOME`) | `AGENTS.md` (native primary) | `skills/<name>/SKILL.md` | shell-var | `codex-hooks.json` → `Stop` ✅ (8 events incl Stop) | Tier 1; SKILL.md + AGENTS.md both native → cheapest second agent for MVP [VERIFIED: capabilities/codex; CITED: Codex hooks Apr 2026] |
| **Antigravity** | `~/.gemini/antigravity` (probed: antigravity / -ide / -cli; `ANTIGRAVITY_CONFIG_DIR`) | `AGENTS.md` | `skills/<name>/SKILL.md` | slash-hyphen | `settings.json` (gemini dialect) ⚠️ partial | Tier 1 in GSD; nested under `.gemini`; skills are "ephemeral file-based" [VERIFIED: capabilities/antigravity; CITED: Antigravity skills docs] |
| **Gemini CLI** | `~/.gemini` (`GEMINI_CONFIG_DIR`) | `AGENTS.md` (+ optional `GEMINI.md` / `gemini-extension.json`) | `commands/<ns>/*.md` (command-first); SKILL.md supported | slash-hyphen | `settings.json` → 12 lifecycle events ✅ | Tier 2; commands are the primary surface; hooks JSON-over-stdin like Claude [VERIFIED: capabilities/gemini; CITED: Gemini hooks v0.26] |

**Graceful degradation (agents lacking a usable Stop hook):** gate enforcement falls back to the **conductor's explicit `gate-check.mjs` step** (always present, always authoritative). The hook is generated only where `hooksSurface` supports a Stop-equivalent. On `none`/partial surfaces the loop is identical — it just loses the redundant net, not the gate. The entrypoint instructs the agent: "before advancing a phase, run `gate-check.mjs`; never clear a failing gate." This is prose-reinforced *and* CLI-enforced, which is strictly more robust than the current hook-only assumption.

## Proposed Sub-Phase Split / MVP

GSD's installer is ~12k lines / 16 runtimes — far beyond this milestone's scope. Split Phase 7 into three sub-phases; ship an MVP that delivers real cross-agent invocability for the agents the owner named, then add breadth.

**Phase 7.1 — Self-contained package + universal AGENTS.md + Claude install (MVP spine).**
- Add `bin/install.js` (Node built-ins) + `package.json` `bin`/`files`/`engines`.
- Reorganize the neutral core into a stage-able location; installer copies it to `~/.claude/the-webber/`.
- Author the universal `AGENTS.md` (derived from `doctrine/spec-driven-design.md` + invariants, minus the stale retro line) + Claude `CLAUDE.md`.
- Fix path resolution: generate Claude SKILL/command adapters that `@`-include from the runtime home; engine invoked via the home anchor with `$WORKSPACE/<slug>` as the project arg.
- Port the gate as the conductor CLI step (already present) + keep the Claude `Stop` hook as the net.
- **Verifiable:** install into a fresh throwaway project under Claude, invoke cold, run the loop, confirm all writes land in `$WORKSPACE` and gates fire (DIST-01/02/03 for one agent).

**Phase 7.2 — Capability registry + Codex (second tier-1 agent) → proves cross-agent.**
- Introduce `capabilities/<id>/capability.json` + a small dispatch (no 12k-line monster — descriptor-driven, ~hundreds of lines).
- Add the Codex descriptor + SKILL.md converter + `AGENTS.md` reuse + Codex `Stop` hook.
- **Verifiable (DIST-03's literal test):** install into a fresh throwaway project under **≥2 agents (Claude + Codex)** and invoke cold. This is the cross-agent proof the requirement demands.

**Phase 7.3 — Breadth + hook-degradation hardening (Antigravity / Gemini) + the gate-portability guarantee.**
- Add Antigravity + Gemini descriptors + converters.
- Implement the hooksSurface degradation: generate hooks only where supported; CLI-gate-only elsewhere; per-dialect event translation.
- Optional: `.claude-plugin/plugin.json` + `gemini-extension.json` convenience channels.

**MVP = 7.1 + 7.2** (Claude + Codex, both SKILL.md + AGENTS.md native, both have Stop hooks). That satisfies DIST-01/02/03/05 with the literal "≥2 agents" test and the universal AGENTS.md surface. **Deferrable:** Antigravity/Gemini breadth, plugin/extension manifests, auto-detect, and DIST-04 (`webber-tools query` JSON resolver — already v2, REQUIREMENTS.md:58).

## Gate Portability (the hook problem)

**The risk, stated plainly:** Today the only runtime-wired enforcement is a Claude Code `Stop` hook (`gate-guard.mjs`, wired in `.claude/settings.json`). It already decapitated once when `state/` moved (DIAGNOSIS H4, fixed in Phase 1). Cross-agent, a Claude `Stop` hook simply does not exist on most runtimes, and where a Stop-equivalent exists the contract differs (Codex `Stop`, Gemini lifecycle events, Cursor/Copilot partial, opencode none).

**The answer (and it is already half-built):** Make the **deterministic engine CLI the authority**, not the hook.
1. **Primary enforcement = conductor step.** The conductor loop already runs `node engine/verify/gate-check.mjs <phase> $WORKSPACE/<slug>` as step 5, and refuses to clear a failing gate ([VERIFIED: webber/SKILL.md step 5]). This runs identically under *any* agent — it is a Node CLI taking `<projectDir>` as an argument ([VERIFIED: gate-check.mjs:74-77]). No hook required.
2. **Entrypoint reinforcement.** AGENTS.md/CLAUDE.md instruct: "absence of a phase artifact is a blocking finding; before advancing, run gate-check; never fake or clear a failing gate" (already the invariant, CLAUDE.md:12).
3. **Hook = optional per-runtime net.** Generate a Stop-equivalent hook only where `capability.json.hooksSurface` supports it, translating the event name per dialect (Claude `Stop` / Codex `Stop` / Gemini lifecycle). On `none`/partial runtimes, omit the hook — the CLI gate still enforces.
4. **Determinism guarantee preserved.** The hook's own anti-no-op design (fail-loud on unresolvable `$WORKSPACE`, GATE-01) carries over to every runtime that gets a hook. Runtimes without a hook are *more* exposed to a non-cooperative agent, so the entrypoint must make the gate step non-optional prose — but the worst case is "the agent must be told once," not "enforcement silently vanishes."

**Net:** gates survive cross-agent because enforcement was already refactored to a CLI step in the conductor; the hook degrades from "the gate" to "a redundant safety net where the runtime offers one." This inverts the current single-point-of-failure (hook-only) into a CLI-primary, hook-optional design — strictly more robust.

## Owner Decisions Needed

| # | Decision | Options | Recommendation |
|---|----------|---------|----------------|
| D1 | Which agents are MVP-mandatory? | Owner named Claude Code, Codex, Antigravity, Gemini. MVP could be Claude+Codex (cheapest, both tier-1 SKILL/AGENTS native) and defer Antigravity/Gemini to 7.3. | **Claude + Codex for MVP** (satisfies DIST-03's "≥2 agents"); Antigravity + Gemini in 7.3. |
| D2 | Core install location & name | `~/.claude/the-webber/` per agent home (GSD model), vs a single shared `~/.the-webber/` referenced by all agents. | **Per-agent home** (`<agentHome>/the-webber/`) — matches GSD, keeps each agent self-contained; revisit shared home only if duplication hurts. |
| D3 | CLAUDE.md ↔ AGENTS.md relationship | (a) symlink CLAUDE.md→AGENTS.md (one source); (b) AGENTS.md universal + a thin Claude-only CLAUDE.md superset. | **(a) symlink for MVP** unless a Claude-only directive is needed; honor the "do not overwrite CLAUDE.md" constraint via marker-guarded writes either way. |
| D4 | Engine runtime deps in the home | Engine imports `playwright`/`designlang`/`dembrandt` for capture/critique. Bundle into the runtime home? Assume globally present? Lazy-install? | Decide at plan time. **Likely:** declare them as install-time deps the installer ensures, OR document a prerequisite. Gate-check/state/slop-detector use built-ins only, so the *gate path* works regardless. [ASSUMED] |
| D5 | npm publish vs local install | REQUIREMENTS.md:68 keeps public `npm publish` Out of Scope; install-to-home is in scope. Confirm the installer ships via `npx <git-url>` / local tarball, not a public registry. | Honor Out of Scope: install from the repo/tarball, not a published registry, for this milestone. |
| D6 | Reconcile the stale retro line in the entrypoint | CLAUDE.md:24 ("retro is mandatory… accumulates neutral primitives") contradicts Phase 3/4. | Rewrite from `doctrine/spec-driven-design.md` when authoring AGENTS.md; flag if Phases 3-5 land before 7. |

## Open Questions (RESOLVED)

1. **Does Antigravity's "ephemeral, file-based" skill model persist a SKILL.md the same way Claude does, or release it after the task?**
   - What we know: Antigravity skills are "lightweight, ephemeral task definitions… context released when done" [CITED: medium/google-cloud Antigravity skills]; GSD nonetheless installs SKILL.md to its probed home with a converter.
   - What's unclear: whether a long-running conductor loop survives Antigravity's context-release model.
   - **RESOLVED (disposition: DEFERRED to Phase 7.3).** Antigravity is out of the locked MVP (D1 = Claude + Codex). Loop-survival under Antigravity's context-release model will be validated empirically in 7.3 when its descriptor/converter are added. Codex (stable SKILL.md) is the MVP's second agent, so this question does not block Phase 7's MVP.

2. **Exact Codex AGENTS.md search order from an arbitrary project dir.**
   - What we know: Codex reads AGENTS.md natively, closest-file-wins hierarchy [CITED: codex.danielvaughan.com].
   - What was unclear: whether a *global* (`~/.codex`) AGENTS.md is read, or only project-tree ones — which affects whether the installer writes a home-level or project-level entrypoint.
   - **RESOLVED (verified 2026-06-15 via web).** Codex builds its instruction chain once per session from a **global `~/.codex/AGENTS.md`** (or `$CODEX_HOME/AGENTS.md`) — read as the ROOT of the chain — concatenated with every project-tree `AGENTS.md` from the git root down to cwd (closer-to-cwd = higher precedence, root-first/leaf-last, capped ~32 KiB). An `AGENTS.override.md` at a level supersedes that level's `AGENTS.md`. **Implication for Plan 02:** writing the home-level `<codexHome>/AGENTS.md` is correct and sufficient for MVP invocability — Codex reads it in EVERY project dir without copying the organism. No project-level pointer is required for the MVP; project-tree files (if a user adds them) layer on top with higher precedence, which is the desired behavior, not a conflict. [VERIFIED: codegateway.dev/agents-md-playbook-2026; codex.danielvaughan.com/2026/03/26/agents-md-advanced-patterns; thepromptshelf.dev/blog/agents-md-codex-setup-guide-2026]

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | installer + engine | ✓ (assumed; pin) | Webber pins ≥23; GSD ≥22 | none — hard requirement; installer is Node |
| npm / npx | `npx the-webber install` UX | ✓ | — | direct `node bin/install.js` |
| GSD benchmark source | research only (this phase) | ✓ | gsd-core 1.5.0-rc.4 | — |
| Target agent CLIs (claude/codex/gemini/agy) | end-user invocation | n/a (user machine) | — | installer should not require the agent be installed to lay down files; it writes to the home dir |

**Missing dependencies with no fallback:** none for the research/build phase. End-user must have the chosen agent installed to *invoke*, but the *installer* only needs Node.

## Validation Architecture

> nyquist_validation is enabled (config.json `workflow.nyquist_validation: true`).

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Node built-in `node:test` + `node:assert` (matches existing `engine/**/*.test.mjs`, `.claude/hooks/*.test.mjs`) |
| Config file | none — tests are run directly (`node <file>.test.mjs`); see existing `engine/verify/test.mjs`, `gate-guard.test.mjs` |
| Quick run command | `node engine/verify/clean-test.mjs` (the existing invariant guard) |
| Full suite command | run each `*.test.mjs` (e.g. `node --test` over `engine/` + `.claude/hooks/`) |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DIST-01 | Installer detects runtime, writes correct home + entrypoint | integration | `node tests/install-claude.test.mjs` (cold install into a temp dir, assert files) | ❌ Wave 0 |
| DIST-02 | Invocation writes ALL state to `$WORKSPACE`, none into the distribution | integration | extend `engine/verify/clean-test.mjs` to assert the installed home stays unmutated after a simulated run | ⚠️ extend existing |
| DIST-03 | Single-source core; adapters generated; cold-invoke under ≥2 agents | integration | `node tests/install-multi-agent.test.mjs` (Claude + Codex homes, assert adapter `@`-includes resolve) | ❌ Wave 0 |
| DIST-05 | Universal AGENTS.md present + valid for hookless agents | unit | `node tests/agents-md.test.mjs` (assert AGENTS.md exists, links resolve, no stale retro line) | ❌ Wave 0 |
| (gate portability) | gate-check runs as CLI under any agent, from any cwd | unit | `node tests/gate-cli-portable.test.mjs` (invoke gate-check from a temp cwd with `$WORKSPACE` arg) | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `node engine/verify/clean-test.mjs` + the touched install test.
- **Per wave merge:** full `*.test.mjs` suite.
- **Phase gate:** cold-install-into-throwaway-project test green under ≥2 agents before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] `tests/install-claude.test.mjs` — DIST-01 cold install + file-layout assertions
- [ ] `tests/install-multi-agent.test.mjs` — DIST-03 ≥2-agent cold invoke
- [ ] `tests/agents-md.test.mjs` — DIST-05 universal surface + link/staleness check
- [ ] `tests/gate-cli-portable.test.mjs` — gate-check runs from arbitrary cwd
- [ ] Extend `engine/verify/clean-test.mjs` — DIST-02 "no write-back into the installed home"
- *(reuse: existing `gate-guard.test.mjs`, `entrypoint-links.test.mjs`, `clean-test.mjs`, `links-test.mjs`)*

## Sources

### Primary (HIGH confidence) — GSD benchmark code (file:line)
- `gsd-core-next/bin/install.js` — runtime selection (`selectRuntimesFromArgs` :397-414, 17 runtimes), descriptor-driven install (`resolveInstallPlan` :40), marker-guarded config (:97, :177), core lib dir (`gsd-core/bin/lib` :264)
- `gsd-core-next/capabilities/{claude,codex,gemini,antigravity,cursor,copilot,opencode}/capability.json` — per-runtime configHome, artifactLayout, converter, commandStyle, hooksSurface, hookEvents
- `gsd-core-next/src/runtime-config-adapter-registry.cts:5-30` — descriptors-as-single-source rationale; installSurface / hooksSurface enums
- `gsd-core-next/src/runtime-homes.cts:285-309` — config-home resolution (env override → dot-home → nested → xdg)
- `gsd-core-next/package.json:5-21,47-50` — `bin` map, `files` allow-list, `engines.node>=22`
- `gsd-core-next/commands/gsd/ship.md` — thin adapter `@`-includes runtime home (`@~/.claude/gsd-core/workflows/ship.md`)
- `gsd-core-next/.claude-plugin/plugin.json`, `gemini-extension.json`, `.clinerules` — secondary distribution channels + "no external deps in core"
- `gsd-core-next/gsd-core/bin/lib/loop-host-contract.cjs` — the loop-as-contract (host-agnostic step/gate definition)
- The Webber: `engine/verify/gate-check.mjs:57-89` (CLI + export, takes `<projectDir>`), `engine/state.mjs:60-67` (CLI), `.claude/hooks/gate-guard.mjs` (Stop hook), `.claude/skills/webber/SKILL.md` (conductor loop, step 5 gate), `CLAUDE.md` (entrypoint), `webber.config.json`

### Secondary (MEDIUM confidence) — verified 2026 standards
- AGENTS.md standard / Linux Foundation AAIF stewardship, 60k+ repos, read by Codex/Cursor/Copilot/Gemini/Antigravity/Windsurf/Zed: https://codersera.com/blog/agents-md-complete-guide-2026/ · https://www.morphllm.com/agents-md-guide
- AGENTS.md ↔ CLAUDE.md precedence, Codex native read, symlink tactic: https://codex.danielvaughan.com/2026/05/27/agent-instruction-files-agents-md-claude-md-cross-tool-portability-codex-cli/
- SKILL.md open standard (Claude/Codex/Gemini/Cursor/Antigravity, 35+ tools, files portable unmodified): https://www.agensi.io/learn/agent-skills-open-standard · https://www.paperclipped.de/en/blog/agent-skills-open-standard-interoperability/
- Codex CLI hooks (Stop + 8 events, JSON-over-stdin): https://codex.danielvaughan.com/2026/04/15/codex-cli-hooks-complete-guide-events-policy-patterns/ · https://developers.openai.com/codex/hooks
- Gemini CLI hooks (12 lifecycle events, Claude-compatible contract, default-on v0.26): https://developers.googleblog.com/tailor-gemini-cli-to-your-workflow-with-hooks/ · https://geminicli.com/docs/hooks/reference/
- Antigravity skills (ephemeral, file-based) + CLI (`agy`, successor to Gemini CLI) + slash commands: https://medium.com/google-cloud/tutorial-getting-started-with-antigravity-skills-864041811e0d · https://developers.googleblog.com/build-with-google-antigravity-our-new-agentic-development-platform/

### Tertiary (LOW confidence) — flagged for plan-time verification
- Exact Codex global-vs-project AGENTS.md read scope (Open Question 2)
- Antigravity skill context-release vs long-running conductor loop (Open Question 1)

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Neutral core can be reorganized under a stage-able `core/` (or installer points at current dirs) without breaking the spine | Project Structure | Low — internal refactor; spine is path-references only |
| A2 | Engine runtime deps (playwright/designlang/dembrandt) availability in the runtime home is a solvable install-time concern; the gate path (built-ins only) is unaffected | Runtime State Inventory / D4 | Medium — capture/critique phases could fail in a fresh home if deps absent; gate enforcement itself is safe |
| A3 | Claude+Codex is a sufficient MVP for DIST-03's "≥2 agents" test | Sub-Phase Split | Low — both are tier-1, SKILL.md+AGENTS.md native; owner may insist on Antigravity in MVP (D1) |
| A4 | Symlinking CLAUDE.md→AGENTS.md satisfies both surfaces without losing Claude-only behavior | Recommended Architecture / D3 | Low-Medium — if a Claude-only directive is needed, use the superset variant instead |

## Metadata

**Confidence breakdown:**
- Distribution mechanism / single-source-core + generated adapters: **HIGH** — verified in shipping GSD code (install.js + capability registry + thin adapters).
- AGENTS.md / SKILL.md as the universal surfaces: **HIGH** — Linux-Foundation standard, multi-source verified, and the Webber's content is already in both formats.
- Per-agent matrix specifics (homes, hook surfaces): **HIGH for Claude/Codex/Gemini**, **MEDIUM for Antigravity** (probed home, ephemeral skills — verify in 7.3).
- Gate portability answer: **HIGH** — the conductor already runs gate-check as a CLI step; the design only formalizes hook-as-optional-net.
- Engine-dep handling in the home (D4): **MEDIUM** — needs an owner/plan decision.

**Research date:** 2026-06-15
**Valid until:** ~2026-07-15 for the GSD-pattern/architecture (stable); ~2026-06-29 for per-agent specifics (Codex/Gemini/Antigravity hook + skill contracts are fast-moving — re-verify before 7.2/7.3).
