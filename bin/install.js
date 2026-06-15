#!/usr/bin/env node
// The Webber — invocable-distribution installer (DIST-01/02).
//
// Stages the neutral core to a per-agent runtime home, generates a THIN Claude SKILL
// adapter that `@`-includes that staged home (the cwd-relative-path defect fix, RESEARCH
// Pitfall 1), and writes a marker-guarded entrypoint. The install surface is driven ENTIRELY
// by a JSON capability descriptor (capabilities/<id>/capability.json) — there is NO per-runtime
// branching; adding a runtime = adding one JSON file (RESEARCH § Don't Hand-Roll). The Codex
// descriptor + the optional Stop-hook arrive in Plan 02 alongside the cross-agent proof.
//
// Built-ins ONLY (node:fs / node:path / node:os / node:url) — the installer and the gate path
// must run under any agent's Node WITHOUT `npm install` (RESEARCH § Standard Stack). Mirrors
// engine/state.mjs's CLI shape: exported pure functions + an `import.meta.url === argv[1]` guard,
// explicit `usage:` on bad args, exit 2 on bad invocation.
//
// D4 (engine runtime deps): the gate path (gate-check / state / clean-test) imports ONLY
// node: built-ins, so gate enforcement works in ANY staged home regardless of the home's
// node_modules. `playwright` / `designlang` / `dembrandt` (capture/critique only) are a
// PREREQUISITE assumed present in the home's Node environment — this installer does NOT install
// them, and the gate path does not need them.
//
// Usage:  node bin/install.js install --claude   (or: npx the-webber install --claude)
// Exit:   0 = installed, 2 = bad invocation.

import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync, readdirSync } from "node:fs";
import { join, resolve, dirname, isAbsolute } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

// Package root = one level up from bin/.
const PKG_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// The neutral core dirs staged into <configHome>/the-webber/ (confirmed present on disk).
// `.claude/hooks` ships the gate-guard.mjs net: staged under <home>/the-webber/.claude/hooks/,
// the hook's own `ROOT = …/.. /..` resolves to <home>/the-webber/ (the staged core), so the
// body is portable as-is and the optional Stop-hook can be wired home-anchored (Plan 02 step 4).
const CORE_DIRS = ["doctrine", "criterion", "primitives", "engine", ".claude/skills", ".claude/hooks"];
// webber.config.json is the conductor's config (workspace/activeProfile/modelTable) — stage it too.
const CORE_FILES = ["webber.config.json"];

const MARKER_START = "<!-- the-webber:start (managed by installer) -->";
const MARKER_END = "<!-- the-webber:end -->";

// --- flag parse: read `install --<runtime>` from argv. `--all` expands to EVERY descriptor in
//     capabilities/ (registry-driven — adding a runtime is adding a JSON dir, not a flag branch);
//     `--<id>` selects that one runtime iff capabilities/<id>/capability.json exists. NO auto-detect
//     — explicit flags only (RESEARCH § State of the Art). ---
export function selectRuntimesFromArgs(argv) {
  const flags = argv.filter((a) => a.startsWith("--")).map((a) => a.slice(2));
  const available = listCapabilities();
  const selected = new Set();
  if (flags.includes("all")) for (const id of available) selected.add(id);
  for (const id of available) if (flags.includes(id)) selected.add(id);
  // Preserve descriptor (alphabetical) order so --all is deterministic across runs.
  return available.filter((id) => selected.has(id));
}

// --- enumerate the runtime registry: every capabilities/<id>/ holding a capability.json. The
//     install surface for a runtime IS its descriptor file; --all reads this list (no hardcoded
//     runtime set in install.js — DIST-03 single-source). ---
export function listCapabilities() {
  const dir = join(PKG_ROOT, "capabilities");
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(dir, e.name, "capability.json")))
    .map((e) => e.name)
    .sort();
}

// --- load a runtime's capability descriptor — the single source for its install surface.
//     Dispatch off the descriptor, NEVER a per-runtime conditional branch. ---
export function loadCapability(id) {
  const p = join(PKG_ROOT, "capabilities", id, "capability.json");
  return JSON.parse(readFileSync(p, "utf8"));
}

// --- resolve the agent config home from the descriptor (RESEARCH § Code Examples). Env override
//     wins (CLAUDE_CONFIG_DIR); else dot-home → <home>/<name>. T-7-02: path.resolve the result and
//     reject a non-absolute or `..`-escaping home before any write. ---
export function resolveConfigHome(configHome, { env = process.env, home = homedir() } = {}) {
  let candidate = null;
  for (const k of configHome.env || []) {
    if (env[k]) { candidate = expandTilde(env[k], home); break; }
  }
  if (!candidate) {
    if (configHome.kind === "dot-home") candidate = join(home, configHome.name);
    else if (configHome.kind === "dot-home-nested") candidate = join(home, configHome.parent, configHome.name);
    else throw new Error(`unsupported configHome.kind: ${configHome.kind}`);
  }
  const resolved = resolve(candidate);
  // T-7-02: refuse anything that isn't a concrete absolute path (a malicious env/descriptor
  // that produced a `..` escape collapses under resolve(); a non-absolute remainder is rejected).
  if (!isAbsolute(resolved) || resolved.split(/[\\/]/).includes("..")) {
    throw new Error(`refusing unsafe config home: ${candidate}`);
  }
  return resolved;
}

function expandTilde(p, home) {
  return p === "~" || p.startsWith("~/") ? join(home, p.slice(1)) : p;
}

// --- stage the neutral core into <configHome>/the-webber/. Wholesale replace on re-run
//     (idempotent — T-7-03). cpSync with dereference:false so a symlink inside the package
//     cannot redirect a write out of the package (T-7-04); validate every dest stays under
//     the staged core root. ---
export function stageCore(configHome) {
  const stagedRoot = join(configHome, "the-webber");
  mkdirSync(stagedRoot, { recursive: true });
  for (const rel of CORE_DIRS) {
    const src = join(PKG_ROOT, rel);
    if (!existsSync(src)) continue;
    const dest = join(stagedRoot, rel);
    // T-7-04: dest must stay under stagedRoot.
    if (!resolve(dest).startsWith(resolve(stagedRoot))) throw new Error(`refusing out-of-home dest: ${dest}`);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(src, dest, { recursive: true, dereference: false });
  }
  for (const rel of CORE_FILES) {
    const src = join(PKG_ROOT, rel);
    if (!existsSync(src)) continue;
    const dest = join(stagedRoot, rel);
    if (!resolve(dest).startsWith(resolve(stagedRoot))) throw new Error(`refusing out-of-home dest: ${dest}`);
    cpSync(src, dest, { dereference: false });
  }
  return stagedRoot;
}

// --- generate the thin Claude SKILL adapter at <configHome>/skills/webber/SKILL.md.
//     A 2-3 line `@`-include REWRITTEN to the resolved staged core (Pitfall 1 fix) — NOT the
//     conductor body duplicated. The body lives in the staged core's .claude/skills/webber/SKILL.md. ---
export function generateClaudeAdapter(configHome) {
  const stagedRoot = join(configHome, "the-webber");
  const skillDir = join(configHome, "skills", "webber");
  mkdirSync(skillDir, { recursive: true });
  const adapter = [
    "---",
    "name: webber",
    "description: The conductor — drive an approved-brief project through the pipeline, gates enforced.",
    "---",
    "",
    `@${join(stagedRoot, "doctrine", "pipeline.md")}`,
    `@${join(stagedRoot, "doctrine", "gates.md")}`,
    "",
    `Run the conductor loop from @${join(stagedRoot, ".claude", "skills", "webber", "SKILL.md")} end-to-end.`,
    "",
  ].join("\n");
  const dest = join(skillDir, "SKILL.md");
  writeFileSync(dest, adapter);
  return dest;
}

// --- write the entrypoint (<configHome>/CLAUDE.md) MARKER-GUARDED (T-7-01): replace ONLY the
//     managed region; if the file already holds a user's content outside the markers, that content
//     is preserved (idempotent, never blind-overwrite — RESEARCH Pitfall 4, PROJECT.md:64). The
//     managed body is built from entrypoints/CLAUDE.md with $WEBBER_HOME resolved to the staged core.
//     NEVER touches FAL_KEY / COMPOSIO_API_KEY or any secret (T-7-05). ---
export function writeEntrypoint(configHome, descriptor) {
  const entrypointName = descriptor.runtime.entrypoint || "CLAUDE.md";
  const templatePath = join(PKG_ROOT, "entrypoints", entrypointName);
  const stagedRoot = join(configHome, "the-webber");
  // Resolve $WEBBER_HOME placeholders in the template to the concrete staged core.
  let body = existsSync(templatePath) ? readFileSync(templatePath, "utf8") : "";
  body = body.replace(/\$WEBBER_HOME/g, stagedRoot);
  const managed = `${MARKER_START}\n${body.trimEnd()}\n${MARKER_END}\n`;

  const dest = join(configHome, entrypointName);
  let next;
  if (existsSync(dest)) {
    const existing = readFileSync(dest, "utf8");
    const startIdx = existing.indexOf(MARKER_START);
    const endIdx = existing.indexOf(MARKER_END);
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      // Replace ONLY between markers — preserve everything the user wrote around them.
      next = existing.slice(0, startIdx) + managed.trimEnd() + existing.slice(endIdx + MARKER_END.length);
    } else {
      // No managed region yet — append ours, keeping the user's existing content intact.
      next = existing.trimEnd() + "\n\n" + managed;
    }
  } else {
    next = managed;
  }
  writeFileSync(dest, next);
  return dest;
}

// --- OPTIONAL Stop-hook net (descriptor-driven). Wired ONLY where the descriptor declares a
//     hooksSurface that supports a Stop-equivalent (claude `settings-json`, codex `codex-hooks.json`);
//     `none` → no hook (the conductor CLI gate-check stays the primary authority regardless — T-7-08,
//     RESEARCH § Gate Portability point 3). The hook BODY is identical across runtimes (the staged
//     gate-guard.mjs); only the REGISTRATION surface differs (07-PATTERNS.md:164-184). The command is
//     home-anchored to the validated absolute <configHome> (T-7-07: no user string interpolated). The
//     config is MERGED marker-guarded — never blind-overwrite a user's settings.json/codex-hooks.json
//     (T-7-01). Returns the wired config path, or null when the surface is `none`/unsupported. ---
export function wireGateHook(configHome, descriptor) {
  const surface = descriptor.runtime.hooksSurface;
  // Descriptor-driven gate: wire the optional hook ONLY where the surface supports a Stop-equivalent.
  // A future `hooksSurface: "none"` runtime gets NO hook here automatically (CLI gate still enforces).
  if (!(surface && descriptor.runtime.hooksSurface !== "none")) return null;
  const stagedRoot = join(configHome, "the-webber");
  // The hook ships inside the staged core under .claude/hooks/; home-anchored, NOT repo-relative.
  const hookCmd = `node "${join(stagedRoot, ".claude", "hooks", "gate-guard.mjs")}"`;
  // Both supported surfaces hold the same JSON Stop shape; the filename is the only per-dialect
  // difference (settings.json vs codex-hooks.json). Keep the wiring data-driven off the surface.
  const fileBySurface = { "settings-json": "settings.json", "codex-hooks.json": "codex-hooks.json" };
  const fileName = fileBySurface[surface];
  if (!fileName) return null; // unknown surface → omit the hook, CLI gate still enforces.
  const dest = join(configHome, fileName);

  // The marker-tagged managed Stop entry. Tagging it lets a re-run replace ONLY our entry while
  // leaving the user's other hooks intact.
  const MANAGED_TAG = "the-webber:gate-guard";
  const managedEntry = { matcher: "*", "the-webber-managed": MANAGED_TAG, hooks: [ { type: "command", command: hookCmd } ] };

  let cfg = {};
  if (existsSync(dest)) {
    try { cfg = JSON.parse(readFileSync(dest, "utf8")); } catch { cfg = {}; }
  }
  if (!cfg.hooks || typeof cfg.hooks !== "object") cfg.hooks = {};
  const stop = Array.isArray(cfg.hooks.Stop) ? cfg.hooks.Stop : [];
  // Replace any prior the-webber-managed entry; preserve every user-authored Stop entry.
  const kept = stop.filter((e) => !(e && e["the-webber-managed"] === MANAGED_TAG));
  kept.push(managedEntry);
  cfg.hooks.Stop = kept;
  writeFileSync(dest, JSON.stringify(cfg, null, 2) + "\n");
  return dest;
}

// --- top-level install: descriptor-driven, one path per runtime selected. No per-runtime branch:
//     entrypoint, adapter, and the optional hook are all read off the loaded descriptor. ---
export function install(runtimes, opts = {}) {
  const results = [];
  for (const id of runtimes) {
    const descriptor = loadCapability(id);
    const configHome = resolveConfigHome(descriptor.runtime.configHome, opts);
    const stagedRoot = stageCore(configHome);
    // The thin SKILL adapter is cross-agent (the SKILL.md @-include format is runtime-neutral —
    // RESEARCH § Standard Stack), so the one generator, keyed off the resolved home, serves every
    // descriptor's converter contract. We do NOT fork the generator per runtime.
    const adapter = generateClaudeAdapter(configHome);
    const entrypoint = writeEntrypoint(configHome, descriptor);
    const gateHook = wireGateHook(configHome, descriptor);
    results.push({ id, configHome, stagedRoot, adapter, entrypoint, gateHook });
  }
  return results;
}

// CLI guard — mirrors engine/state.mjs.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const runtimes = selectRuntimesFromArgs(args);
  if (cmd !== "install" || runtimes.length === 0) {
    console.error("usage: node bin/install.js install --claude | --codex | --all");
    process.exit(2);
  }
  const results = install(runtimes);
  for (const r of results) {
    console.log(`installed ${r.id} → ${r.configHome}`);
    console.log(`  staged core:  ${r.stagedRoot}`);
    console.log(`  adapter:      ${r.adapter}`);
    console.log(`  entrypoint:   ${r.entrypoint}`);
    if (r.gateHook) console.log(`  gate hook:    ${r.gateHook}`);
  }
  process.exit(0);
}
