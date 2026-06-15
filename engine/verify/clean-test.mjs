// The Webber — STATE-02 clean-test.
//
// This is the literal, deterministic proof of STATE-02: "delete all project state →
// the harness is still intact, gates still enforce, and ZERO in-harness `state/` write
// targets remain." Any future reintroduction of an in-harness `state/` write target
// (or removal of gate enforcement) turns this test red.
//
// Written RED-FIRST: it MUST fail against the current codebase, because the W1-W5
// residual `state/` write instructions are still present in live instruction files
// (skills/direction, skills/webber, skills/retro, doctrine/gates, doctrine/orchestration).
// It will go GREEN only after Plan 02-02 repoints those writers to $WORKSPACE.
//
// Grep SCOPE — read this before touching the allowlist:
// The residual-write-target assertion (Assertion 2) is run over an EXPLICIT allowlist of
// LIVE instruction surfaces only. It is NOT a repo glob. It deliberately EXCLUDES:
//   - docs/genesis/  — dead build-plan history archived in Phase 6; it intentionally
//                      narrates the OLD in-harness `state/` design and would false-positive.
//   - .planning/     — the GSD planning tree (briefs, research, plans, summaries); it
//                      discusses `state/` as the subject of this very migration and would
//                      false-positive.
//   - node_modules   — third-party code, never an instruction surface.
// Including any of those would flag historical/diagnosis text rather than live instructions
// (RESEARCH Pitfall 1). The allowlist is the mitigation for T-02-01 (Tampering).
//
// Idiom: plain node, no test runner — mirrors engine/verify/test.mjs +
// .claude/hooks/entrypoint-links.test.mjs (static grep over live files) +
// .claude/hooks/gate-guard.test.mjs (spawnSync exit-code assertions).
// Run: node engine/verify/clean-test.mjs   (exit 0 = GREEN, non-zero = RED)
//
// Assertions 4-6 (RETRO-01 / RETRO-02) extend this clean-contract the same way
// Assertions 1-3b lock STATE-02: a project run can never mutate the harness.
//   - Assertion 4 bans any harness-write-back directive in retro/SKILL.md and requires
//     retro to route learnings to $WORKSPACE/<slug>/RETRO.md (RETRO-01).
//   - Assertion 5 bans the "failed retro / harness must improve" mandate at BOTH
//     enforcement sites (retro/SKILL.md + webber/SKILL.md) (RETRO-02).
//   - Assertion 6 bans principles.md's "It grows… auto-grow" accumulation mandate (RETRO-02).
// Written RED-FIRST (mirrors STATE-02): they MUST fail against the current retro/webber/
// principles files, which still carry the banned directives; Plan 03-02 turns them GREEN
// by rewriting those files. The WRITEBACK regex is write-verb-scoped (see Assertion 4) so it
// targets WRITE directives toward harness dirs, not descriptive mentions of those dirs.

import { readFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

// engine/verify/clean-test.mjs is two levels below the organism root.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// The LIVE instruction surfaces — explicit allowlist, NOT a repo glob (see header).
const LIVE = [
  ".claude/skills/webber/SKILL.md",
  ".claude/skills/direction/SKILL.md",
  ".claude/skills/retro/SKILL.md",
  "doctrine/gates.md",
  "doctrine/orchestration.md",
  "doctrine/principles.md",
  "README.md",
  ".claude/hooks/README.md",
  "CLAUDE.md",
];
// An in-harness state WRITE target. These four names are the externalized substrate that
// must live in $WORKSPACE, never inside the harness.
const BANNED = /state\/(PROGRESS|STATE|runs|roadmap)/;

const hookPath = join(ROOT, ".claude/hooks/gate-guard.mjs");

// --- Assertion 1: no in-harness state/ directory exists (the substrate is externalized) ---
check("no in-harness state/ directory exists", !existsSync(join(ROOT, "state")));

// --- Assertion 2: no LIVE instruction file names an in-harness state write target ---
// This is the RED assertion today: the W1-W5 residuals still live in several LIVE files.
for (const f of LIVE) {
  const abs = join(ROOT, f);
  const txt = existsSync(abs) ? readFileSync(abs, "utf8") : "";
  check(`no in-harness state write target in ${f}`, !BANNED.test(txt));
}

// --- Assertion 3a: gates still enforce — clean idle workspace exits 0 ---
// A fresh empty mkdtemp dir EXISTS, so gate-guard reaches the readdir branch, finds no
// project with a gate-pending directive, and exits 0 (legitimately idle, not a no-op).
const emptyWs = mkdtempSync(join(tmpdir(), "webber-clean-ws-"));
{
  const r = spawnSync("node", [hookPath], {
    encoding: "utf8",
    env: { ...process.env, WEBBER_WORKSPACE: emptyWs },
  });
  check("gate-guard exits 0 on a clean idle workspace", r.status === 0);
}

// --- Assertion 3b: gates still enforce — unresolvable config fails loud (exit 2) ---
// No WEBBER_WORKSPACE, and WEBBER_CONFIG points at a guaranteed-missing file → the hook
// cannot resolve $WORKSPACE and must fail loud (never a blind exit 0).
{
  const { WEBBER_WORKSPACE, ...envNoWs } = process.env;
  const r = spawnSync("node", [hookPath], {
    encoding: "utf8",
    env: {
      ...envNoWs,
      WEBBER_CONFIG: join(tmpdir(), "webber-nonexistent-config-" + Date.now() + ".json"),
    },
  });
  check("gate-guard exits 2 on unresolvable config (enforcement is live, not a no-op)", r.status === 2);
}

rmSync(emptyWs, { recursive: true, force: true });

// --- Assertion 4: retro/SKILL.md has ZERO harness-write-back directives (RETRO-01) ---
// Ban a WRITE VERB pointed at a harness dir within the same clause. Verb-scoped so the
// skill can still DESCRIBE the dirs without flagging (see RESEARCH Pitfall 2).
const retro = readFileSync(join(ROOT, ".claude/skills/retro/SKILL.md"), "utf8");
const WRITE_VERB = "(?:promote|append|add|write|edit|update|propose it in|propose into)";
const HARNESS_DIR = "(?:primitives|criterion|doctrine|research)/";
const WRITEBACK = new RegExp(WRITE_VERB + "[^.\\n]{0,80}`?" + HARNESS_DIR, "i");
check("retro/SKILL.md has no harness-write-back directive", !WRITEBACK.test(retro));

// retro must route learnings to the project workspace (RETRO-01)
check("retro/SKILL.md writes to $WORKSPACE/<slug>/RETRO.md",
  /\$WORKSPACE\/<(?:slug|project)>\/RETRO\.md/.test(retro));

// --- Assertion 5: the no-change-retro-valid reframe, BOTH enforcement sites (RETRO-02) ---
const FAILED_MANDATE = /(failed retro|harness must improve|NOT done until retro|must change the harness)/i;
check("retro/SKILL.md drops the 'failed retro / must mutate' mandate", !FAILED_MANDATE.test(retro));
const webber = readFileSync(join(ROOT, ".claude/skills/webber/SKILL.md"), "utf8");
check("webber/SKILL.md drops the 'harness must improve' retro mandate", !FAILED_MANDATE.test(webber));

// --- Assertion 6: principles.md no longer mandates auto-growth (the :25 clause) (RETRO-02) ---
const principles = readFileSync(join(ROOT, "doctrine/principles.md"), "utf8");
check("principles.md drops the 'It grows: every critique may propose new tells' auto-grow mandate",
  !/It grows:\s*every critique may propose new tells/i.test(principles));

console.log(pass ? "\nCLEAN TEST: PASS" : "\nCLEAN TEST: FAIL");
process.exit(pass ? 0 : 1);
