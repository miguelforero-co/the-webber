# Phase 7: Invocable Distribution - Pattern Map

**Mapped:** 2026-06-15
**Files analyzed:** 11 new + 2 modified
**Analogs found:** 13 / 13 (8 strong in-repo analogs; 3 files are EXTERNAL-analog-only — mirror GSD per RESEARCH.md)
**Scope:** MVP = Claude Code + Codex (Phases 7.1 + 7.2). Antigravity/Gemini descriptors deferred to 7.3.

> **Read first:** This phase's primary analogs split in two. The **engine/test/hook** files (installer's CLI idiom, the gate-as-CLI authority, the test idiom) have strong in-repo analogs cited below with `file:line`. The **packaging** files (`bin/install.js`, `capabilities/*/capability.json`, thin adapters) have **NO in-repo analog** — their pattern lives in GSD's shipping code, which cannot be read from this repo. For those, the planner follows the RESEARCH.md citations (marked `[GSD: …]`), not an existing file. Do not invent a Webber-specific shape where GSD already proved one.

---

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `bin/install.js` | installer (Node CLI) | file-I/O (stage + generate) | `engine/state.mjs` (CLI shape) + **GSD `bin/install.js`** (install logic) | role-match in-repo; **external** for logic |
| `capabilities/claude/capability.json` | config (descriptor) | transform (descriptor→plan) | **GSD `capabilities/claude/capability.json`** | **external only** |
| `capabilities/codex/capability.json` | config (descriptor) | transform | **GSD `capabilities/codex/capability.json`** | **external only** |
| `entrypoints/AGENTS.md` | entrypoint (template) | request-response (instruction surface) | `CLAUDE.md` (current entrypoint) | role-match in-repo |
| `entrypoints/CLAUDE.md` | entrypoint (template) | request-response | `CLAUDE.md` (current entrypoint) | exact (it IS the source) |
| generated `skills/webber/SKILL.md` adapter | adapter (thin include) | request-response | `.claude/skills/webber/SKILL.md` (the body it points at) + **GSD `commands/gsd/ship.md`** (the 2-line include shape) | role-match in-repo; **external** for adapter shape |
| optional generated Stop-hook (Claude/Codex) | hook (gate net) | event-driven | `.claude/hooks/gate-guard.mjs` | exact in-repo |
| `tests/install-claude.test.mjs` | test (integration) | file-I/O assert | `.claude/hooks/gate-guard.test.mjs` (spawnSync + tmp fixtures) | exact in-repo |
| `tests/install-multi-agent.test.mjs` | test (integration) | file-I/O assert | `.claude/hooks/gate-guard.test.mjs` | exact in-repo |
| `tests/agents-md.test.mjs` | test (unit) | transform/static-grep | `.claude/hooks/entrypoint-links.test.mjs` | exact in-repo |
| `tests/gate-cli-portable.test.mjs` | test (unit) | file-I/O assert | `engine/verify/test.mjs` + `gate-guard.test.mjs` | exact in-repo |
| **MOD** `package.json` | config | n/a | **GSD `package.json:5-21`** (`bin`/`files`) over current `package.json` | role-match in-repo; **external** for `bin`/`files` keys |
| **MOD** `engine/verify/clean-test.mjs` | test (extend) | static-grep + spawnSync | itself (extend Assertions for DIST-02) | self |

> Path-resolution (Pitfall 1 / Pattern 3) is NOT a separate file — it is a cross-cutting change realized in the **generated adapters** and **engine invocation strings**. See Shared Patterns.

---

## Pattern Assignments

### `bin/install.js` (installer Node CLI, file-I/O)

**In-repo analog (CLI shape only):** `engine/state.mjs` — the "Node built-ins only, takes a dir arg, `import.meta.url === process.argv[1]` CLI guard, explicit usage + exit codes" idiom the installer must mirror.

**Built-ins-only + CLI-guard pattern** (`engine/state.mjs:10-12, 59-66`):
```javascript
import { existsSync } from "node:fs";
import { join } from "node:path";
// ... pure exported fn above ...
import { fileURLToPath } from "node:url";
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [cmd, projectDir] = process.argv.slice(2).filter((a) => a !== "--json");
  if (cmd !== "analyze" || !projectDir) {
    console.error("usage: node engine/state.mjs analyze <projectDir> [--json]");
    process.exit(2);
  }
  // ...
}
```
The installer copies: **only `node:fs`/`node:path`/`node:os`/`node:url`** (RESEARCH § Standard Stack — "GSD's installer + core use only built-ins"), an exported pure function + a CLI guard, explicit `usage:` on bad args, `process.exit(2)` for bad invocation.

**Runtime-home resolution pattern** (root-anchoring idiom from `.claude/hooks/gate-guard.mjs:26, 30-39`):
```javascript
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".."); // organism root
function resolveWorkspace() {
  if (process.env.WEBBER_WORKSPACE) return process.env.WEBBER_WORKSPACE;
  try {
    const cfgPath = process.env.WEBBER_CONFIG || join(ROOT, "webber.config.json");
    const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
    return cfg.workspace ? resolve(ROOT, cfg.workspace) : null;
  } catch { return null; }
}
```
The installer resolves the *agent config home* the same way: env override (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`) wins, else `path.join(os.homedir(), descriptor.name)`. The RESEARCH § Code Examples gives the exact descriptor-driven resolver to mirror:
```javascript
// [GSD: runtime-homes.cts:285-309 — NO in-repo analog; follow this]
function resolveConfigHome(descriptor, { env, home }) {
  for (const k of descriptor.env || []) if (env[k]) return expandTilde(env[k], home);
  if (descriptor.kind === 'dot-home') return path.join(home, descriptor.name);
  if (descriptor.kind === 'dot-home-nested')
    return path.join(home, descriptor.parent, descriptor.name);
}
```

**Install-logic pattern — EXTERNAL, no in-repo analog.** The flag-parse → per-runtime `capability.json` read → stage core → generate adapters → write entrypoint → optional hook flow is GSD's `bin/install.js`. Mirror per RESEARCH § Architecture Patterns + § Pattern 1:
- `selectRuntimesFromArgs` [GSD: bin/install.js:397-414] — `--claude/--codex/--all` flags, no auto-detect for MVP.
- `resolveInstallPlan` [GSD: bin/install.js:40] — dispatch off the descriptor, never `if (runtime==='x')`.
- **Marker-guarded writes** [GSD: bin/install.js:97, 177] — `# … managed by installer` regions; idempotent re-run; NEVER blind-overwrite a user's existing `AGENTS.md` / `settings.json` / `config.toml` (RESEARCH Pitfall 4, and the explicit "do not overwrite CLAUDE.md" constraint, Anti-Patterns).

---

### `capabilities/claude/capability.json` and `capabilities/codex/capability.json` (descriptors)

**Match: EXTERNAL only — no in-repo analog.** There is no existing JSON descriptor in this repo. Mirror GSD's shape verbatim (RESEARCH § Pattern 1):
```jsonc
// [GSD: capabilities/claude/capability.json — abbreviated; the shape to copy]
{
  "id": "claude",
  "runtime": {
    "configHome": { "kind": "dot-home", "name": ".claude", "env": ["CLAUDE_CONFIG_DIR"] },
    "configFormat": "settings-json",
    "artifactLayout": {
      "global": [ { "kind": "skills", "destSubpath": "skills", "prefix": "the-webber-",
                    "nesting": "flat", "converter": "convertToClaudeSkill" } ],
      "local":  [ { "kind": "commands", "destSubpath": "commands/webber" } ]
    },
    "commandStyle": "slash-hyphen",
    "hooksSurface": "settings-json",
    "hookEvents": "claude"
  }
}
```
Per the § Per-Agent Support Matrix, the two MVP descriptors differ only by these fields:

| Field | claude | codex |
|-------|--------|-------|
| `configHome.name` / `.env` | `.claude` / `CLAUDE_CONFIG_DIR` | `.codex` / `CODEX_HOME` |
| entrypoint file | `CLAUDE.md` (AGENTS.md fallback) | `AGENTS.md` (native primary) |
| `commandStyle` | `slash-hyphen` | `shell-var` |
| `hooksSurface` / event | `settings-json` → `Stop` | `codex-hooks.json` → `Stop` |

**Rationale for the registry over branching** [GSD: runtime-config-adapter-registry.cts:5-30, RESEARCH § Don't Hand-Roll]: "single source of truth drives all surfaces" — adding a runtime is adding one JSON file, not editing `install.js`. This is exactly DIST-03's "adapters generated" requirement; the planner must NOT let the installer grow an `if (runtime===…)` tree.

---

### `entrypoints/AGENTS.md` and `entrypoints/CLAUDE.md` (universal + Claude entrypoint templates)

**Analog:** the current `CLAUDE.md` (repo root) — it IS the source prose, structured as `## Session start` / `## The invariants` / `## Hard rules`.

**Invariants-block pattern to carry forward** (`CLAUDE.md:11-25`): the "everything lives one link away — do not duplicate it here" + the SSOT + zero-accumulation invariant. AGENTS.md derives from this block + `doctrine/spec-driven-design.md`.

**CRITICAL — two derivations the planner must apply (both flagged in RESEARCH):**
1. **Drop the stale retro line.** Current `CLAUDE.md:24` already reads the *corrected* zero-accumulation form ("Retro … *proposes* spec changes … never auto-writes back"). RESEARCH Pitfall 2 / D6 warned the OLD line ("retro is mandatory — it accumulates only neutral primitives") would propagate to every agent if templated blindly. **Verify the source line is the corrected one before generating** (it now is, per `CLAUDE.md:24`); derive AGENTS.md from `doctrine/spec-driven-design.md`, not from memory of the old line. `engine/verify/clean-test.mjs` Assertions 4-6 already ban the old directive — the AGENTS.md test must extend that scope to the new template.
2. **Path-resolution rewrite (Pitfall 1).** The current `CLAUDE.md:6` says `node engine/state.mjs analyze $WORKSPACE/<slug>` — **cwd-relative**, breaks when invoked from a project. The generated entrypoints must anchor the core to the runtime home: `node $WEBBER_HOME/engine/state.mjs analyze "$WORKSPACE/<slug>"` (engine already takes `<projectDir>` as an arg — `state.mjs:61`, `gate-check.mjs:74-77` — so only the *core* location needs anchoring). See Shared Patterns § Path Resolution.

**Gate-reinforcement prose to preserve** (`CLAUDE.md:12`): "gates are hard … absence of a phase artifact is a blocking finding." RESEARCH § Gate Portability requires AGENTS.md to add the explicit, non-optional CLI-gate instruction for hookless agents: "before advancing a phase, run gate-check; never clear a failing gate."

**D3 (CLAUDE↔AGENTS):** MVP = symlink `CLAUDE.md → AGENTS.md` OR a thin Claude superset; either way **marker-guarded** so the installer never clobbers a user's hand-edited entrypoint (honors the PROJECT.md:64 constraint).

---

### generated `skills/webber/SKILL.md` adapter (thin include)

**In-repo analog (the body it points at):** `.claude/skills/webber/SKILL.md` — the conductor loop, especially **step 5, the gate authority** (`.claude/skills/webber/SKILL.md:26-30`):
```
5. **Close the gate, honestly.** Before advancing, append to `$WORKSPACE/<slug>/PROGRESS.md`:
   `gate-pending: <phase> | $WORKSPACE/<slug>`
   then run `node engine/verify/gate-check.mjs <phase> $WORKSPACE/<slug>`.
   - PASS → record gate-passed, loop.
   - FAIL → re-enter the phase, re-run. NEVER clear a failing gate.
```
This step is the **portable gate** (RESEARCH § Gate Portability point 1) — it runs identically under any agent because it is a CLI taking `<projectDir>`. The adapter must preserve it, only rewriting `node engine/verify/gate-check.mjs` → the home-anchored form.

**Adapter shape — EXTERNAL analog (GSD), no in-repo equivalent.** The current SKILL.md carries the full conductor body; the *generated* adapter is a 2-line `@`-include pointing at the staged core (RESEARCH § Pattern 2, § Code Examples):
```markdown
<!-- [GSD: commands/gsd/ship.md body = 2 include lines — mirror this] -->
---
name: webber
description: The conductor — drive an approved-brief project through the pipeline, gates enforced.
---
@~/.claude/the-webber/doctrine/pipeline.md
@~/.claude/the-webber/doctrine/gates.md
Run the conductor loop from @~/.claude/the-webber/.claude/skills/webber/SKILL.md end-to-end.
```
The conductor body lives in `.claude/skills/webber/SKILL.md` (verified on disk — there is NO `conductor.md`). The installer stages the real `.claude/skills/` tree into the home, so the body lands at `<home>/the-webber/.claude/skills/webber/SKILL.md`; the agent-dir SKILL.md is the thin pointer that `@`-includes it. One core, N pointers — never duplicate the body per runtime (RESEARCH § Alternatives Considered).

---

### optional generated Stop-hook (Claude/Codex gate net)

**Analog:** `.claude/hooks/gate-guard.mjs` — copy WHOLESALE as the per-runtime net where `hooksSurface` supports a Stop-equivalent (both Claude and Codex do, per § Per-Agent Support Matrix).

**The fail-loud, no-silent-no-op contract to preserve** (`gate-guard.mjs:9-13, 47-56`):
```javascript
// $WORKSPACE unresolvable → exit 2 (fail loud). resolves-but-absent → exit 0 (idle).
if (!WORKSPACE) {
  console.error('⛔ … cannot resolve $WORKSPACE … Refusing to silently skip gate enforcement.');
  process.exit(2);
}
if (!existsSync(WORKSPACE)) process.exit(0);
```
RESEARCH § Gate Portability point 4: this anti-decapitation design (GATE-01, DIAGNOSIS H4) carries to every runtime that gets a hook. **Per-dialect translation:** the wiring differs — Claude `.claude/settings.json` Stop (see `.claude/settings.json:4-15`), Codex `codex-hooks.json` Stop. The hook *body* (resolve `$WORKSPACE` → scan PROGRESS.md → run `gate-check`) is identical; only the registration surface changes, driven by `capability.json.hooksSurface`. On any runtime where `hooksSurface: none`, generate NO hook — the conductor CLI step still enforces (RESEARCH § Graceful degradation; Pitfall 3 — "making the hook the only gate decapitates").

**Settings-wiring pattern** (`.claude/settings.json:3-15`):
```json
{ "hooks": { "Stop": [ { "matcher": "*",
  "hooks": [ { "type": "command", "command": "node .claude/hooks/gate-guard.mjs" } ] } ] } }
```
Installer writes this marker-guarded into the runtime's settings, with `node $WEBBER_HOME/…/gate-guard.mjs` (home-anchored, not repo-relative).

---

### `tests/install-claude.test.mjs` and `tests/install-multi-agent.test.mjs` (integration)

**Analog:** `.claude/hooks/gate-guard.test.mjs` — the spawnSync + `mkdtempSync` throwaway-fixture + exit-code/file-assert idiom, exactly what a cold-install test needs.

**Subprocess + tmp-fixture pattern** (`gate-guard.test.mjs:10-26, 35-40`):
```javascript
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

const ws = mkdtempSync(join(tmpdir(), "webber-install-claude-"));
// run installer pointed at the tmp home via env seam (CLAUDE_CONFIG_DIR / WEBBER_HOME):
const r = spawnSync("node", [binPath, "install", "--claude"],
  { encoding: "utf8", env: { ...process.env, CLAUDE_CONFIG_DIR: ws } });
check("install --claude exits 0", r.status === 0);
check("staged core present", existsSync(join(ws, "the-webber", "doctrine", "pipeline.md")));
check("entrypoint written", existsSync(join(ws, "CLAUDE.md")));
check("adapter @-include resolves to the home", /@.*the-webber\/doctrine/.test(readFileSync(join(ws, "skills/webber/SKILL.md"), "utf8")));
rmSync(ws, { recursive: true, force: true });
// ... finally: console.log(pass ? "PASS" : "FAIL"); process.exit(pass ? 0 : 1);
```
**`install-multi-agent` (DIST-03's literal test):** same idiom, two tmp homes (`CLAUDE_CONFIG_DIR` + `CODEX_HOME`), assert both adapters' `@`-includes resolve to their respective staged cores. This is the "≥2 agents cold-invoke" proof the requirement demands.

> **Note on env seams:** mirror `gate-guard.mjs`'s `WEBBER_WORKSPACE`/`WEBBER_CONFIG` seam idiom (`gate-guard.mjs:15-18`) — the installer must accept an env override for the config home so tests aim it at a tmp dir without touching the real `~/.claude`.

---

### `tests/agents-md.test.mjs` (unit, static-grep)

**Analog:** `.claude/hooks/entrypoint-links.test.mjs` — the "read a markdown surface, assert zero stale refs + every backtick path resolves" static-grep idiom, exactly what DIST-05 needs.

**Static-grep pattern** (`entrypoint-links.test.mjs:12-21, 39, 51-61`):
```javascript
import { readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const agentsMd = readFileSync(join(ROOT, "entrypoints/AGENTS.md"), "utf8");
let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// DIST-05: no stale retro line (RESEARCH Pitfall 2)
check("no stale 'accumulates neutral primitives' directive", !/accumulates? .*primitives/i.test(agentsMd));
// every backtick path / @-include resolves (adapt the looksLikePath filter for @-home paths)
const tokens = [...agentsMd.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
// ... assert existsSync for repo-relative paths; for @~/.claude/the-webber/… strip the home prefix and check the staged core ...
```
Reuse `entrypoint-links.test.mjs`'s exact `isSlashCommand` / `looksLikePath` / `$WORKSPACE`-skip helpers (lines 49-60); add an `@~/…`-prefix handler that resolves against the staged-core path instead of the repo.

---

### `tests/gate-cli-portable.test.mjs` (unit)

**Analog:** `engine/verify/test.mjs` (gateCheck against synthetic fixtures) + `gate-guard.test.mjs` (spawnSync from a foreign cwd).

**Fixture + assert pattern** (`engine/verify/test.mjs:5-18, 36-39`):
```javascript
import { gateCheck } from "./gate-check.mjs";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
const root = mkdtempSync(join(tmpdir(), "webber-gateportable-"));
const body = "x".repeat(80); // > MIN_BYTES
file("proj/brief.md");
// THE PORTABILITY CLAIM: invoke gate-check as a CLI from a DIFFERENT cwd, passing projectDir as arg
const r = spawnSync("node", [gateCheckPath, "brief", join(root, "proj")],
  { cwd: tmpdir(), encoding: "utf8" }); // cwd ≠ harness
check("gate-check runs from arbitrary cwd, exits 0 on a satisfied gate", r.status === 0);
```
This proves RESEARCH § Gate Portability point 1: the engine is a CLI taking `<projectDir>`, so the gate survives invocation from any project dir under any agent. The `<projectDir>`-as-arg contract is already in `gate-check.mjs:74-77` — the test just exercises it from a foreign cwd.

---

### **MOD** `package.json` (add `bin` / `files` / keep `engines`)

**In-repo state** (`package.json` root): currently `private: true`, `type: module`, `engines.node >=23`, deps `dembrandt/designlang/playwright`. Keep all of these.

**EXTERNAL analog for the new keys (GSD), no in-repo equivalent** (RESEARCH § Standard Stack):
```jsonc
// [GSD: package.json:5-21 — mirror the bin + files shape]
{
  "bin": { "the-webber": "bin/install.js" },          // → npx the-webber install
  "files": ["bin", "capabilities", "doctrine", "criterion", "primitives",
            "engine", ".claude/skills", "entrypoints"] // ship framework dirs; exclude node_modules/tests/.planning
}
```
**D4 / D5 caveats from RESEARCH:** engine deps (`playwright/designlang/dembrandt`) availability in the runtime home is an open plan-time decision — the gate path uses built-ins only, so gate enforcement is unaffected regardless (`gate-check.mjs:10-11`, `state.mjs:10-12` import only `node:fs`/`node:path`). Install is from repo/tarball, NOT a public `npm publish` (Out of Scope, REQUIREMENTS.md:68).

---

### **MOD** `engine/verify/clean-test.mjs` (extend for DIST-02)

**Analog:** itself — the existing STATE-02 + RETRO clean-contract assertions already prove "a project run never mutates the harness." DIST-02 extends the same allowlist/assert structure.

**Extension point** (`clean-test.mjs:42-68`): add an assertion that, after a simulated install + run, the staged home (`<home>/the-webber/`) stays unmutated — mirroring the existing `LIVE` allowlist + `BANNED` regex idiom. The `ROOT`-anchoring and `spawnSync` imports are already present (lines 42-49). No new file; extend in place, RED-first per the file's own convention (header lines 7-12, 36-40).

---

## Shared Patterns

### Path Resolution (the central porting change — Pattern 3 / Pitfall 1)
**Source of the problem:** `CLAUDE.md:6`, `.claude/skills/webber/SKILL.md:22,28` — every `node engine/…` and bare `doctrine/…` path is **cwd-relative**, assuming cwd IS the harness.
**Apply to:** ALL generated adapters, both entrypoints, the generated hook wiring, and the AGENTS.md gate instructions.
**The fix (two mechanisms, planner picks per RESEARCH § Pattern 3):**
- (a) `@`-include rewritten to absolute home path at generation time: `@~/.claude/the-webber/doctrine/pipeline.md` [GSD approach].
- (b) Engine invoked via a home anchor: `node $WEBBER_HOME/engine/verify/gate-check.mjs <phase> "$WORKSPACE/<slug>"`.
**Why this is safe:** the engine ALREADY takes `<projectDir>` as an explicit arg — `gate-check.mjs:57` (`gateCheck(phase, projectDir)`), `gate-check.mjs:74-77` (CLI), `state.mjs:27,61` — so ONLY the core location needs anchoring, never the project. Verified portable by `tests/gate-cli-portable.test.mjs`.

### Gate Enforcement = CLI authority, hook = optional net
**Source:** `.claude/skills/webber/SKILL.md:26-30` (conductor step 5) is the PRIMARY gate; `.claude/hooks/gate-guard.mjs` is the redundant net.
**Apply to:** every runtime. The conductor CLI step runs under all agents (it is `node … gate-check.mjs <phase> <projectDir>`); the hook is generated ONLY where `capability.json.hooksSurface` supports a Stop-equivalent (Claude `Stop`, Codex `Stop`). On `none` surfaces: CLI-gate-only, no hook (RESEARCH § Graceful degradation; Pitfall 3).

### Built-ins-only discipline
**Source:** `engine/state.mjs:10-12`, `engine/verify/gate-check.mjs:10-11`, `.claude/hooks/gate-guard.mjs:22-24` — all import only `node:fs`/`node:path`/`node:os`/`node:url`/`node:child_process`.
**Apply to:** `bin/install.js` and every Wave-0 test. The installer + gate path must run under any agent's Node without `npm install` (RESEARCH § Standard Stack: "no external deps in core").

### Marker-guarded idempotent writes
**Source:** in-repo idiom is the `$comment` marker in `.claude/settings.json:2`; the full pattern is EXTERNAL [GSD: install.js:97,177 `# … managed by installer` regions].
**Apply to:** every file the installer writes into a user's config home (entrypoints, settings, hook wiring). Never blind-overwrite (RESEARCH Pitfall 4; the explicit "do not overwrite CLAUDE.md" constraint).

### Test idiom (Wave 0)
**Source:** `engine/verify/test.mjs`, `.claude/hooks/gate-guard.test.mjs`, `.claude/hooks/entrypoint-links.test.mjs`.
**Apply to:** all four new `tests/*.test.mjs`. The house idiom is: plain `node` (no runner, NOT `node:test`/`describe` despite the RESEARCH § Test Framework note — the actual existing files use a hand-rolled `check()` helper), `let pass = true; const check = (name, cond) => …`, `mkdtempSync` fixtures, `spawnSync` for subprocess assertions, `rmSync` cleanup, `process.exit(pass ? 0 : 1)`. Run each file directly (`node tests/<file>.test.mjs`).

> **Discrepancy flagged for planner:** RESEARCH § Test Framework says "`node:test` + `node:assert`," but EVERY existing test file (`engine/verify/test.mjs:36-37`, `gate-guard.test.mjs:20-21`, `entrypoint-links.test.mjs:20-21`) uses the hand-rolled `check()`/`process.exit` idiom, NOT `node:test`. Follow the in-repo idiom (hand-rolled `check()`), not the research's framework name — the research's own "matches existing `engine/**/*.test.mjs`" intent points at these files.

---

## No Analog Found (in-repo) — mirror GSD per RESEARCH

These three have NO existing file in this repo to copy from. The planner follows the GSD-citations in RESEARCH.md, not an in-repo analog:

| File | Role | Data Flow | GSD reference (RESEARCH citation) |
|------|------|-----------|-----------------------------------|
| `capabilities/{claude,codex}/capability.json` | config descriptor | transform | `[GSD: capabilities/claude/capability.json]`; RESEARCH § Pattern 1 + Per-Agent Support Matrix |
| `bin/install.js` install LOGIC (flag-parse→stage→generate→wire) | installer | file-I/O | `[GSD: bin/install.js:40,97,177,397-414]` + `runtime-homes.cts:285-309`; RESEARCH § Code Examples. (CLI *shape* has an in-repo analog: `engine/state.mjs`.) |
| generated thin-adapter `@`-include shape | adapter | request-response | `[GSD: commands/gsd/ship.md body]`; RESEARCH § Pattern 2. (The *body it points at* has an in-repo analog: `.claude/skills/webber/SKILL.md`.) |

---

## Metadata

**Analog search scope:** `engine/`, `engine/verify/`, `.claude/hooks/`, `.claude/skills/`, `doctrine/`, repo root (`package.json`, `webber.config.json`, `CLAUDE.md`, `.claude/settings.json`).
**Files scanned:** 12 in-repo (3 engine, 4 hooks, 1 skill, 4 config/doctrine/entrypoint) + RESEARCH.md GSD citations for the 3 external-only patterns.
**Distribution dirs confirmed NONEXISTENT today:** `bin/`, `capabilities/`, `entrypoints/`, `core/`, `tests/` — all Phase 7 files are NEW (only `package.json` + `clean-test.mjs` are modifications).
**Pattern extraction date:** 2026-06-15
