// DIST-03 — ≥2-agent cold-invoke integration test (Claude + Codex).
// The literal DIST-03 proof: install the SAME neutral core into two fresh, throwaway runtime
// homes (a Claude home and a Codex home) and assert each runtime's generated SKILL adapter
// `@`-includes a core path that actually resolves on disk UNDER ITS OWN home — i.e. both agents
// can cold-invoke the conductor against their own staged copy. Then prove single-source: a
// sentinel core file is byte-identical across the two staged homes (one core, N pointers — the
// conductor body is never duplicated per runtime).
//
// Idiom: plain node, no runner — mirrors tests/install-claude.test.mjs + gate-guard.test.mjs
// (spawnSync + mkdtempSync throwaway fixtures + exit-code/file asserts). The installer is aimed
// at each tmp home via its descriptor's declared env seam (CLAUDE_CONFIG_DIR / CODEX_HOME), so
// the real ~/.claude and ~/.codex are never touched.
// Run: node tests/install-multi-agent.test.mjs   (exit 0 = pass, non-zero = fail)
//
// RED until Plan 02 Task 2: the codex descriptor + --codex/--all flag handling do not exist yet.

import { mkdtempSync, readFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir, homedir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// tests/ is one level below the organism root.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const binPath = join(ROOT, "bin/install.js");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// Extract the first @-token in the generated SKILL adapter that points at the staged core's
// doctrine/pipeline.md, expand a leading `~`/home prefix to the given tmp home, and return an
// absolute path to existsSync. The adapter is home-anchored, so the token already holds the
// concrete tmp-home path — the `~` expansion is a belt-and-suspenders for any home-prefix form.
const resolveAtInclude = (skillText, home) => {
  const m = skillText.match(/@(\S*the-webber\/doctrine\/pipeline\.md)/);
  if (!m) return null;
  let p = m[1];
  if (p === "~" || p.startsWith("~/")) p = join(homedir(), p.slice(1));
  return p;
};

const claudeHome = mkdtempSync(join(tmpdir(), "webber-install-claude-"));
const codexHome = mkdtempSync(join(tmpdir(), "webber-install-codex-"));
try {
  // --- 1: install --claude into the Claude home (env seam CLAUDE_CONFIG_DIR) ---
  {
    const r = spawnSync("node", [binPath, "install", "--claude"], {
      encoding: "utf8",
      env: { ...process.env, CLAUDE_CONFIG_DIR: claudeHome },
    });
    check("install --claude exits 0", r.status === 0);
    check("claude staged core present (<claudeHome>/the-webber/doctrine/pipeline.md)",
      existsSync(join(claudeHome, "the-webber", "doctrine", "pipeline.md")));
    const skillPath = join(claudeHome, "skills", "webber", "SKILL.md");
    const skill = existsSync(skillPath) ? readFileSync(skillPath, "utf8") : "";
    check("claude adapter @-include matches the staged the-webber/doctrine core",
      /@.*the-webber\/doctrine/.test(skill));
    const resolved = resolveAtInclude(skill, claudeHome);
    check("claude adapter @-include resolves on disk under the claude home",
      resolved !== null && resolved.startsWith(resolve(claudeHome)) && existsSync(resolved));
  }

  // --- 2: install --codex into the Codex home (env seam CODEX_HOME) ---
  {
    const r = spawnSync("node", [binPath, "install", "--codex"], {
      encoding: "utf8",
      env: { ...process.env, CODEX_HOME: codexHome },
    });
    check("install --codex exits 0", r.status === 0);
    check("codex staged core present (<codexHome>/the-webber/doctrine/pipeline.md)",
      existsSync(join(codexHome, "the-webber", "doctrine", "pipeline.md")));
    // Codex's NATIVE entrypoint is AGENTS.md — NOT CLAUDE.md.
    check("codex entrypoint is AGENTS.md (<codexHome>/AGENTS.md)",
      existsSync(join(codexHome, "AGENTS.md")));
    check("codex did NOT write a CLAUDE.md entrypoint",
      !existsSync(join(codexHome, "CLAUDE.md")));
    const skillPath = join(codexHome, "skills", "webber", "SKILL.md");
    const skill = existsSync(skillPath) ? readFileSync(skillPath, "utf8") : "";
    check("codex adapter @-include matches the staged the-webber/doctrine core",
      /@.*the-webber\/doctrine/.test(skill));
    const resolved = resolveAtInclude(skill, codexHome);
    check("codex adapter @-include resolves on disk under the codex home",
      resolved !== null && resolved.startsWith(resolve(codexHome)) && existsSync(resolved));
  }

  // --- 3: install --all into BOTH homes, proving single-source (byte-identical core) ---
  {
    const r = spawnSync("node", [binPath, "install", "--all"], {
      encoding: "utf8",
      env: { ...process.env, CLAUDE_CONFIG_DIR: claudeHome, CODEX_HOME: codexHome },
    });
    check("install --all exits 0", r.status === 0);
    check("--all populated the claude home",
      existsSync(join(claudeHome, "the-webber", "doctrine", "pipeline.md")));
    check("--all populated the codex home",
      existsSync(join(codexHome, "the-webber", "doctrine", "pipeline.md")));
    // Single-source proof: a sentinel core file is byte-identical across both staged homes.
    const sentinel = join("the-webber", "doctrine", "spec-driven-design.md");
    const claudeSentinel = join(claudeHome, sentinel);
    const codexSentinel = join(codexHome, sentinel);
    const both = existsSync(claudeSentinel) && existsSync(codexSentinel);
    check("single-source: doctrine/spec-driven-design.md byte-identical across both staged cores",
      both && readFileSync(claudeSentinel).equals(readFileSync(codexSentinel)));
  }
} finally {
  rmSync(claudeHome, { recursive: true, force: true });
  rmSync(codexHome, { recursive: true, force: true });
}

console.log(pass ? "\nINSTALL-MULTI-AGENT TESTS: PASS" : "\nINSTALL-MULTI-AGENT TESTS: FAIL");
process.exit(pass ? 0 : 1);
