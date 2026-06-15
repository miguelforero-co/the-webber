// gate-check-from-arbitrary-cwd portability test (DIST-01/02 supporting proof).
// Proves RESEARCH § Gate Portability point 1: engine/verify/gate-check.mjs is a CLI that
// takes <projectDir> as an EXPLICIT arg, so it enforces a gate identically when invoked from
// ANY cwd (not just the harness root). This is the cwd-relative-defect regression guard —
// it must stay GREEN forever once the engine takes <projectDir> as an arg (it already does,
// gate-check.mjs:74-77), so this is NOT a RED-first test.
//
// Idiom: plain node, no runner — mirrors engine/verify/test.mjs (gateCheck fixtures) +
// .claude/hooks/gate-guard.test.mjs (spawnSync from a foreign cwd, exit-code asserts).
// Run: node tests/gate-cli-portable.test.mjs   (exit 0 = pass, non-zero = fail)

import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// tests/ is one level below the organism root.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const gateCheckPath = resolve(ROOT, "engine/verify/gate-check.mjs");
const body = "x".repeat(80); // > MIN_BYTES (40) so brief.md counts as a real artifact

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// --- POSITIVE: a satisfied brief gate, invoked from a FOREIGN cwd, exits 0 ---
{
  const ws = mkdtempSync(join(tmpdir(), "webber-gateportable-pass-"));
  const proj = join(ws, "proj");
  mkdirSync(proj, { recursive: true });
  writeFileSync(join(proj, "brief.md"), body); // ≥40 bytes → brief gate passes
  // cwd ≠ harness: run from tmpdir() and pass <projectDir> as an explicit absolute arg.
  const r = spawnSync("node", [gateCheckPath, "brief", proj], {
    cwd: tmpdir(),
    encoding: "utf8",
  });
  check("gate-check runs from a foreign cwd, exits 0 on a satisfied gate", r.status === 0);
  rmSync(ws, { recursive: true, force: true });
}

// --- NEGATIVE: a project WITHOUT brief.md, from a foreign cwd, exits 1 (gate fails) ---
{
  const ws = mkdtempSync(join(tmpdir(), "webber-gateportable-fail-"));
  const proj = join(ws, "proj");
  mkdirSync(proj, { recursive: true }); // no brief.md
  const r = spawnSync("node", [gateCheckPath, "brief", proj], {
    cwd: tmpdir(),
    encoding: "utf8",
  });
  check("gate-check from a foreign cwd exits 1 on a failing gate (no brief.md)", r.status === 1);
  rmSync(ws, { recursive: true, force: true });
}

console.log(pass ? "\nGATE-CLI-PORTABLE TESTS: PASS" : "\nGATE-CLI-PORTABLE TESTS: FAIL");
process.exit(pass ? 0 : 1);
