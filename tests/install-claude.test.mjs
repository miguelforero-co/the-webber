// DIST-01 — cold-install integration test.
// Proves `node bin/install.js install --claude` into a FRESH config home stages the
// neutral core to `<home>/the-webber/`, writes a Claude entrypoint, and generates a thin
// SKILL adapter whose `@`-include points at the staged core (Pitfall 1 fix), never a
// cwd-relative path.
//
// Idiom: plain node, no runner — mirrors .claude/hooks/gate-guard.test.mjs (spawnSync +
// mkdtempSync throwaway fixture + exit-code/file asserts). The installer is aimed at the
// tmp home via the descriptor's declared env seam CLAUDE_CONFIG_DIR, so the real ~/.claude
// is never touched.
// Run: node tests/install-claude.test.mjs   (exit 0 = pass, non-zero = fail)
//
// RED until bin/install.js + entrypoints land (Tasks 2-3): the installer does not exist yet.

import { mkdtempSync, readFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// tests/ is one level below the organism root.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const binPath = resolve(ROOT, "bin/install.js");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

const home = mkdtempSync(join(tmpdir(), "webber-install-claude-"));
try {
  // Aim the installer at the tmp home via the env seam CLAUDE_CONFIG_DIR (the descriptor's
  // declared env override). NO stdin.
  const r = spawnSync("node", [binPath, "install", "--claude"], {
    encoding: "utf8",
    env: { ...process.env, CLAUDE_CONFIG_DIR: home },
  });

  check("install --claude exits 0", r.status === 0);

  // staged neutral core present (a representative deep file)
  check("staged core present (<home>/the-webber/doctrine/pipeline.md)",
    existsSync(join(home, "the-webber", "doctrine", "pipeline.md")));

  // Claude entrypoint written into the home
  check("entrypoint written (<home>/CLAUDE.md)", existsSync(join(home, "CLAUDE.md")));

  // thin SKILL adapter generated + its @-include is home-anchored to the staged core
  const adapterPath = join(home, "skills", "webber", "SKILL.md");
  check("adapter generated (<home>/skills/webber/SKILL.md)", existsSync(adapterPath));
  const adapter = existsSync(adapterPath) ? readFileSync(adapterPath, "utf8") : "";
  check("adapter @-include resolves to the staged the-webber/doctrine core",
    /@.*the-webber\/doctrine/.test(adapter));
} finally {
  rmSync(home, { recursive: true, force: true });
}

console.log(pass ? "\nINSTALL-CLAUDE TESTS: PASS" : "\nINSTALL-CLAUDE TESTS: FAIL");
process.exit(pass ? 0 : 1);
