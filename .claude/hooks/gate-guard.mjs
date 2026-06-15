#!/usr/bin/env node
// The Webber — Stop-hook gate guard.
// Makes the deterministic gates hard to skip: before the orchestrator advances past a phase,
// it writes a `gate-pending:` directive into the live project ledger `$WORKSPACE/<slug>/PROGRESS.md`.
// This hook fires on Stop, resolves $WORKSPACE, scans each `$WORKSPACE/<slug>/PROGRESS.md` for any
// pending gate, runs the deterministic gate-check, and BLOCKS (exit 2 + stderr, which Claude Code
// feeds back to the agent) if the gate fails.
//
// Determinism (no silent no-op — that was the regression this fixes):
//   - $WORKSPACE unresolvable (config unreadable / `workspace` unset, no WEBBER_WORKSPACE) → exit 2 (fail loud).
//   - $WORKSPACE resolves but does not exist yet, or exists with no `gate-pending:` directive → exit 0 (legitimately idle).
//   - a declared gate fails → exit 2 with the missing artifacts.
// This hook never reads or writes an in-harness `state/` directory and never creates state.
//
// Test seams (override resolution at fixtures without mutating the real config):
//   WEBBER_WORKSPACE — absolute $WORKSPACE root override.
//   WEBBER_CONFIG    — config file path override (default: <ROOT>/webber.config.json).
//
// Wiring: .claude/settings.json → hooks.Stop (matcher `*`, fires on every Stop). The scripts
// (gate-check) are the authority; this hook only automates honoring their exit codes.

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".."); // organism root

// Resolve the live $WORKSPACE: env seam wins; otherwise read the canonical config and resolve
// its (root-relative) `workspace` key. Any failure to resolve yields null → fail loud below.
function resolveWorkspace() {
  if (process.env.WEBBER_WORKSPACE) return process.env.WEBBER_WORKSPACE;
  try {
    const cfgPath = process.env.WEBBER_CONFIG || join(ROOT, "webber.config.json");
    const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
    return cfg.workspace ? resolve(ROOT, cfg.workspace) : null;
  } catch {
    return null;
  }
}

async function main() {
  // The hook reads NO stdin; everything is discovered from disk + config.
  const WORKSPACE = resolveWorkspace();

  // Fail loud: an unresolvable workspace is a misconfigured harness, NOT an idle session.
  // Never silently skip enforcement.
  if (!WORKSPACE) {
    console.error(
      '⛔ The Webber gate guard: cannot resolve $WORKSPACE (set WEBBER_WORKSPACE or webber.config.json "workspace"). Refusing to silently skip gate enforcement.'
    );
    process.exit(2);
  }

  // Legitimately idle: the workspace home resolves but no project has been created there yet.
  // This is the real idle state (the live directive home is empty), not a disguised pass.
  if (!existsSync(WORKSPACE)) process.exit(0);

  const failures = [];
  let entries;
  try {
    entries = readdirSync(WORKSPACE, { withFileTypes: true });
  } catch {
    entries = [];
  }
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const ledger = join(WORKSPACE, e.name, "PROGRESS.md");
    if (!existsSync(ledger)) continue;
    const text = readFileSync(ledger, "utf8");
    // Directive format (one per line): `gate-pending: <phase> | <projectPath>`
    for (const m of text.matchAll(/^gate-pending:\s*([a-z-]+)\s*\|\s*(.+)\s*$/gim)) {
      const phase = m[1].trim();
      const projectPath = m[2].trim().replace(/^~\//, process.env.HOME + "/");
      const { gateCheck } = await import(join(ROOT, "engine", "verify", "gate-check.mjs"));
      const r = gateCheck(phase, projectPath);
      if (!r.pass) {
        const missing = r.requirements.filter((x) => x.status === "FAIL").map((x) => x.artifact).join(", ");
        failures.push(`GATE ${phase} (${e.name}/PROGRESS.md) FAILS — missing/empty: ${missing}. Finish the phase before advancing (doctrine/gates.md).`);
      }
    }
  }

  if (failures.length) {
    console.error("⛔ The Webber gate guard blocked stop:\n" + failures.map((f) => "  - " + f).join("\n"));
    process.exit(2); // non-zero → Claude Code surfaces stderr back to the agent
  }
  process.exit(0);
}
main();
