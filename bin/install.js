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

import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync } from "node:fs";
import { join, resolve, dirname, isAbsolute } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

// Package root = one level up from bin/.
const PKG_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// The neutral core dirs staged into <configHome>/the-webber/ (confirmed present on disk).
const CORE_DIRS = ["doctrine", "criterion", "primitives", "engine", ".claude/skills"];
// webber.config.json is the conductor's config (workspace/activeProfile/modelTable) — stage it too.
const CORE_FILES = ["webber.config.json"];

const MARKER_START = "<!-- the-webber:start (managed by installer) -->";
const MARKER_END = "<!-- the-webber:end -->";

// --- flag parse: read `install --<runtime>` from argv. Only --claude for MVP; --codex/--all
//     arrive in Plan 02. NO auto-detect — explicit flags only (RESEARCH § State of the Art). ---
export function selectRuntimesFromArgs(argv) {
  const flags = argv.filter((a) => a.startsWith("--")).map((a) => a.slice(2));
  const runtimes = [];
  if (flags.includes("claude")) runtimes.push("claude");
  // (Plan 02: --codex pushes "codex"; --all expands to every capabilities/* descriptor.)
  return runtimes;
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

// --- top-level install: descriptor-driven, one path per runtime selected. ---
export function install(runtimes, opts = {}) {
  const results = [];
  for (const id of runtimes) {
    const descriptor = loadCapability(id);
    const configHome = resolveConfigHome(descriptor.runtime.configHome, opts);
    const stagedRoot = stageCore(configHome);
    // Adapter generation is the descriptor's converter contract; for MVP the one converter is
    // the Claude SKILL adapter. (Plan 02 adds the Codex AGENTS-adapter under the same dispatch.)
    const adapter = generateClaudeAdapter(configHome);
    const entrypoint = writeEntrypoint(configHome, descriptor);
    results.push({ id, configHome, stagedRoot, adapter, entrypoint });
  }
  return results;
}

// CLI guard — mirrors engine/state.mjs.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const runtimes = selectRuntimesFromArgs(args);
  if (cmd !== "install" || runtimes.length === 0) {
    console.error("usage: node bin/install.js install --claude");
    process.exit(2);
  }
  const results = install(runtimes);
  for (const r of results) {
    console.log(`installed ${r.id} → ${r.configHome}`);
    console.log(`  staged core:  ${r.stagedRoot}`);
    console.log(`  adapter:      ${r.adapter}`);
    console.log(`  entrypoint:   ${r.entrypoint}`);
  }
  process.exit(0);
}
