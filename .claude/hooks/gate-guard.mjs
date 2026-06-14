#!/usr/bin/env node
// The Webber — Stop-hook gate guard.
// Makes the deterministic gates hard to skip: before the orchestrator advances past a phase,
// it writes a `gate-pending:` directive into the project's PROGRESS ledger. This hook fires on
// Stop, finds any pending gate, runs the deterministic gate-check, and BLOCKS (exit 2 + stderr,
// which Claude Code feeds back to the agent) if the gate fails. No pending gate → silent no-op.
//
// Wiring: .claude/settings.json → hooks.Stop. The scripts (gate-check, slop-detector) are the
// authority; this hook only automates honoring their exit codes. Full enforcement = scripts +
// the verifier agent + this hook, not the hook alone.

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".."); // organism root
const STATE = join(ROOT, "state");

async function main() {
  // Read (and ignore) any stdin the hook runtime passes; we don't need it.
  if (!existsSync(STATE)) process.exit(0);
  const ledgers = readdirSync(STATE).filter((f) => /^PROGRESS-.*\.md$/.test(f));
  const failures = [];
  for (const file of ledgers) {
    const text = readFileSync(join(STATE, file), "utf8");
    // Directive format (one per line): `gate-pending: <phase> | <projectPath>`
    for (const m of text.matchAll(/^gate-pending:\s*([a-z-]+)\s*\|\s*(.+)\s*$/gim)) {
      const phase = m[1].trim();
      const projectPath = m[2].trim().replace(/^~\//, process.env.HOME + "/");
      const { gateCheck } = await import(join(ROOT, "engine", "verify", "gate-check.mjs"));
      const r = gateCheck(phase, projectPath);
      if (!r.pass) {
        const missing = r.requirements.filter((x) => x.status === "FAIL").map((x) => x.artifact).join(", ");
        failures.push(`GATE ${phase} (${file}) FAILS — missing/empty: ${missing}. Finish the phase before advancing (doctrine/gates.md).`);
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
