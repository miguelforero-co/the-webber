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

// ===========================================================================
// Phase 4 — Spec-driven Design Contract (SPEC-01 / SPEC-02 / SPEC-03)
//
// Assertions 7-9 lock "the criterion is current LAW, the history is gone, and a
// single contract names the zero-accumulation invariant." They are RED-first the
// same way Assertions 1-6 were:
//   - Assertion 7 (PRESERVATION) is GREEN NOW and must STAY green through every
//     de-historicization strip in Plan 04-02. It is the safety net: if a strip
//     deletes a real taste rule (not just its dated provenance), this goes RED.
//   - Assertion 8 (SEDIMENT ABSENCE) is RED NOW — the dated provenance / growth
//     contracts still live in criterion/ + doctrine/; it goes GREEN as 04-02 strips.
//   - Assertion 9 (CONTRACT) is RED NOW — doctrine/spec-driven-design.md does not
//     yet exist and CLAUDE.md does not yet reference it; goes GREEN when 04-02
//     writes the contract + the one CLAUDE.md link.
//
// SCOPE — same allowlist discipline as the header: Assertions 8-9 read an EXPLICIT
// criterion/ + doctrine/ file list, NEVER a repo glob. They deliberately EXCLUDE
// .planning/, docs/genesis/, research/, primitives/, node_modules — those carry the
// migration's own diagnosis text and the Phase-6 de-dating targets, and would
// false-positive (RESEARCH Pitfall 1 + Scope-Trap Boundaries).
//
// COLLISION GUARD (the #1 verification trap, RESEARCH Pitfall 1): `RATIFIED —`,
// `(ratified —`, `(proposed —`, `RATIFIED instance (` are provenance TAGS to strip;
// `ratified tell`, `ratified ones`, `a ratified slop-tell` are CONCEPT NOUNS that
// MUST survive. Every sediment regex below is anchored to the provenance FORM (an
// em-dash / a date / `instance (` follows), NEVER the bare word — so the concept
// nouns are never matched. (Verified: the live criterion/principles concept-noun
// lines do not satisfy any regex below.)
// ===========================================================================

// --- Assertion 7: SPEC-01/guardrail content PRESERVATION (GREEN now, must STAY green) ---
// A stable identifier for every rule cluster MUST still be grep-present. These pass
// pre-strip and must never go RED — the executable form of the Taste-Content
// Preservation Manifest (04-RESEARCH §"Taste-Content Preservation Manifest").
const slop = readFileSync(join(ROOT, "criterion/profiles/miguel/slop-tells.md"), "utf8");
// Identifiers matched verbatim against the LIVE file (includes() is case-sensitive):
// the live headings capitalise the first word ("Split hero", "Three identical…"),
// so the identifiers carry the live casing — the goal is GREEN-now.
const KEEP_TELLS = [
  "Space Grotesk", "glassmorphism", "Split hero", "cobalt", "amber", "cream + coral",
  "Three identical feature cards", "Generic centered hero", "Ghosting text scrim",
  "Trusted by", "Emojis used as icons", "Sparkle", "Building before the bench is CLOSED",
  "Hover scale(1.05)", "claude-coral-palette", "Redundant decorative line",
];
for (const t of KEEP_TELLS) check(`slop-tell preserved: ${t}`, slop.includes(t));
// Count proxy: the blocklist must not shrink. Live count is 51 bullet lines; floor 49
// stays GREEN now and goes RED the moment a rule line is deleted (margin = 2).
check("slop-tells bullet count >= 49", (slop.match(/^\s*-\s/gm) || []).length >= 49);

const crit = readFileSync(join(ROOT, "criterion/profiles/miguel/criterion.md"), "utf8");
for (const k of ["MASSIVE", "synthetic harmony", "code-theft", "award-bar",
  "split hero is BANNED", "Doubts first", "generated, never hand-drawn", "Curiosity"]) {
  check(`criterion preserved: ${k}`, crit.includes(k));
}

const cases = readFileSync(join(ROOT, "criterion/profiles/miguel/cases.md"), "utf8");
for (const c of ["Estufas", "Agencia", "Lukas", "Morena", "Taller Vega"]) {
  check(`case preserved: ${c}`, cases.includes(c));
}

// --- Assertion 8: SPEC-02 sediment ABSENCE (criterion+doctrine; RED until 04-02 strips) ---
// Explicit criterion/ + doctrine/ corpus — NOT a repo glob (see SCOPE above).
// gates.md / pipeline.md are already date-clean (RESEARCH A1) and out of scope here.
const CRIT = ["criterion.md", "slop-tells.md", "cases.md", "rubric.md", "color-rules.md", "type-rules.md", "intake.md"]
  .map((f) => readFileSync(join(ROOT, "criterion/profiles/miguel", f), "utf8")).join("\n");
const DOCT = ["principles.md", "orchestration.md"]
  .map((f) => readFileSync(join(ROOT, "doctrine", f), "utf8")).join("\n");
const SPEC = CRIT + "\n" + DOCT;

// Every regex is anchored to the provenance FORM, never the bare word (collision guard).
check("no RATIFIED— provenance tag", !/RATIFIED\s+(?:instance\s*\(|—|-)/.test(SPEC));
check("no (proposed — …) provenance tag", !/\(proposed\s+—/i.test(SPEC));
check("no (ratified — …) provenance tag", !/\(ratified\s+—/i.test(SPEC));
check("no 'living document'/'living blocklist'", !/living\s+(?:document|blocklist)/i.test(SPEC));
check("no 'How to add' growth contract", !/how to add/i.test(SPEC));
check("no 'add the case here' growth contract", !/add the case here|add .* as a new exemplar/i.test(SPEC));
check("no 'harness run N' case key", !/harness run\s*\d/i.test(SPEC));
check("no dated 'Proven YYYY-' war-story", !/Proven\s+\d{4}-\d{2}-\d{2}/.test(SPEC));
check("no other dated provenance (YYYY-MM-DD)", !/\d{4}-\d{2}-\d{2}/.test(SPEC));
check("no '<!-- ingested … -->' provenance", !/<!--\s*ingested/i.test(SPEC));
check("no 'owner-approved YYYY' carve-out tag", !/owner-approved\s+\d{4}/i.test(SPEC));

// --- Assertion 9: SPEC-03 contract doc exists + referenced (RED until 04-02 writes it) ---
check("spec-driven-design contract exists", existsSync(join(ROOT, "doctrine/spec-driven-design.md")));
const claudemd = readFileSync(join(ROOT, "CLAUDE.md"), "utf8");
check("CLAUDE.md references the contract", /doctrine\/spec-driven-design\.md/.test(claudemd));
const contract = existsSync(join(ROOT, "doctrine/spec-driven-design.md"))
  ? readFileSync(join(ROOT, "doctrine/spec-driven-design.md"), "utf8")
  : "";
check("contract states the zero-accumulation invariant",
  /zero-accumulation|never .* append|modif.* in place/i.test(contract));

console.log(pass ? "\nCLEAN TEST: PASS" : "\nCLEAN TEST: FAIL");
process.exit(pass ? 0 : 1);
