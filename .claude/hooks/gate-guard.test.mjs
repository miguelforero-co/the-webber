// Test the Stop-hook gate guard (gate-guard.mjs) against SYNTHETIC fixtures — the same
// plain-node, synthetic-tmp-fixture idiom as engine/verify/test.mjs + engine/state.test.mjs.
// The hook reads NO stdin; it discovers everything from disk + config. So we invoke it as a
// SUBPROCESS and assert on the exit code (r.status) and stderr. Two test seams aim the hook
// at fixtures without mutating the repo's real config:
//   WEBBER_WORKSPACE — overrides the resolved $WORKSPACE root (point at a tmp fixture tree)
//   WEBBER_CONFIG    — overrides the config file path (point at a missing file to force the
//                      fail-loud "config unresolvable" branch without touching webber.config.json)
// Run: node .claude/hooks/gate-guard.test.mjs
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const thisDir = dirname(fileURLToPath(import.meta.url));
const hookPath = resolve(thisDir, "gate-guard.mjs");
const body = "x".repeat(80); // > MIN_BYTES so files count as non-trivial

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// Invoke the hook as a subprocess with the given env (NO stdin — the hook ignores stdin, and
// piping any would risk a hang per Pitfall 5). Returns { status, stderr }.
const runHook = (env) =>
  spawnSync("node", [hookPath], { encoding: "utf8", env: { ...process.env, ...env } });

// --- 1 (row 1-01-01): active project + unmet gate → exit 2 + actionable stderr ---
{
  const ws = mkdtempSync(join(tmpdir(), "webber-gateguard-blocked-"));
  const proj = join(ws, "blocked");
  mkdirSync(proj, { recursive: true });
  // declare a pending bench gate but DO NOT create bench artifacts (no bench-directions.md, no bench/refs)
  writeFileSync(join(proj, "PROGRESS.md"), `gate-pending: bench | ${proj}\n`);
  const r = runHook({ WEBBER_WORKSPACE: ws });
  check("active project + unmet bench gate → exit 2", r.status === 2);
  check("  └ stderr names the failing phase (bench)", /bench/.test(r.stderr || ""));
  check("  └ stderr names a missing artifact (bench/refs or bench-directions.md)",
    /bench\/refs|bench-directions\.md/.test(r.stderr || ""));
  rmSync(ws, { recursive: true, force: true });
}

// --- 2 (row 1-01-02): gate satisfied → exit 0 ---
{
  const ws = mkdtempSync(join(tmpdir(), "webber-gateguard-passing-"));
  const proj = join(ws, "passing");
  mkdirSync(proj, { recursive: true });
  writeFileSync(join(proj, "PROGRESS.md"), `gate-pending: brief | ${proj}\n`);
  writeFileSync(join(proj, "brief.md"), body); // ≥40 bytes → brief gate passes
  const r = runHook({ WEBBER_WORKSPACE: ws });
  check("gate satisfied (brief.md present) → exit 0", r.status === 0);
  rmSync(ws, { recursive: true, force: true });
}

// --- 3a (row 1-01-03): workspace EXISTS but has zero PROGRESS.md → legitimately idle, exit 0 ---
{
  const ws = mkdtempSync(join(tmpdir(), "webber-gateguard-idle-"));
  // a project subdir with NO PROGRESS.md (nothing declared a pending gate)
  mkdirSync(join(ws, "some-project"), { recursive: true });
  const r = runHook({ WEBBER_WORKSPACE: ws });
  check("workspace resolvable, no gate-pending directive → clean exit 0 (idle)", r.status === 0);
  rmSync(ws, { recursive: true, force: true });
}

// --- 3b (row 1-01-03): config UNRESOLVABLE → fail loud (exit 2), never a blind exit 0 ---
{
  // WEBBER_WORKSPACE unset, and WEBBER_CONFIG points at a path that does not exist →
  // the hook cannot resolve $WORKSPACE from config → it must fail loud, not silently pass.
  const env = { WEBBER_CONFIG: join(tmpdir(), "webber-nonexistent-config-" + Date.now() + ".json") };
  delete env.WEBBER_WORKSPACE; // ensure no env override masks the unresolvable config
  const r = spawnSync("node", [hookPath], {
    encoding: "utf8",
    env: { ...process.env, WEBBER_WORKSPACE: undefined, ...env },
  });
  check("config unresolvable (no env, missing config file) → fail loud exit 2", r.status === 2);
  check("  └ stderr explains it refuses to silently skip enforcement", /\$WORKSPACE|workspace|skip/i.test(r.stderr || ""));
}

// --- 4 (row 1-01-04): idle / non-Webber Stop, empty workspace → clean exit 0, no false-block ---
{
  const ws = mkdtempSync(join(tmpdir(), "webber-gateguard-empty-"));
  // empty existing dir, no project subdirs at all → ordinary conversation Stop must not be blocked
  const r = runHook({ WEBBER_WORKSPACE: ws });
  check("empty workspace (non-Webber idle Stop) → clean exit 0", r.status === 0);
  rmSync(ws, { recursive: true, force: true });
}

// --- bonus: a RESOLVED-but-not-yet-created workspace dir is idle (exit 0), not fail-loud ---
{
  const ws = join(tmpdir(), "webber-gateguard-absent-" + Date.now()); // not created
  const r = runHook({ WEBBER_WORKSPACE: ws });
  check("resolved-but-absent workspace → idle exit 0 (no project created yet)", r.status === 0);
}

console.log(pass ? "\nGATE-GUARD TESTS: PASS" : "\nGATE-GUARD TESTS: FAIL");
process.exit(pass ? 0 : 1);
