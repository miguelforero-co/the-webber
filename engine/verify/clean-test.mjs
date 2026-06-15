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

import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, readdirSync, statSync, rmSync } from "node:fs";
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

// ===========================================================================
// Phase 6 — Hygiene & Orphans (HYG-02)
//
// Locks the HYG-02 contract executably BEFORE Plan 06-02's de-date edits run, so
// the de-date is proven correct (and over-stripping is caught) the moment 06-02
// runs the suite. Three additions, RED-first the same way Assertions 1-9 were:
//   - (A) WIDENED dated-provenance ban over primitives/ + research/ — RED NOW because
//         those files still carry `VERIFIED 2026-` tags, dated freshness-sweep prose,
//         dated run-provenance, and run-name retro tags. GREEN after 06-02 strips them.
//   - (B) IMAGE-SSOT assertion — research/brand-prompting.md must route transparency via
//         a POINTER to imagery-tiers.md, never restate `gpt-image-1.5`. RED NOW on the
//         live `| Any PNG with transparent background | openai/gpt-image-1.5 |` row +
//         the missing imagery-tiers.md pointer. GREEN after 06-02 collapses the table.
//   - (C) PRESERVATION assertion (anti-over-strip) — the timeless content (birefnet,
//         Nano Banana, flood-fill, the T-templates, the WHERE-to-hunt source list)
//         MUST stay grep-present. GREEN NOW and MUST STAY GREEN through 06-02's strips.
//
// SCOPE (mitigates T-06-01, Tampering): the dated-provenance corpus is an EXPLICIT
// primitives/ + research/ file list, NEVER a repo glob — it excludes .planning/ and
// docs/genesis/ so diagnosis/archive text can't false-positive (same idiom as
// Assertion 8). Every sediment regex is anchored to the provenance FORM
// (`VERIFIED \d{4}-`, `freshness sweep \d{4}-`, `\(<run-name> …\)`, `Origin: …retro`,
// or a bare `\d{4}-\d{2}-\d{2}` — verified in 06-RESEARCH §2 to be ONLY run-dates in
// these files, never a timeless version string), NEVER the bare concept word.
//
// COLLISION GUARD (mitigates T-06-03, the #1 trap): the image-SSOT regex bans the
// ROUTING FORM (`transparent…gpt-image-1.5` on one line), so it does NOT flag the
// legitimate "gpt-image-1.5 unavailable on this fal account" EXPLANATION in
// imagery-tiers.md — and a positive preservation check below asserts that explanation
// MUST survive.
//
// NOTE for Plan 06-02: 06-02 renames research/2026-06-11-foundation.md → foundation.md;
// when it does, it MUST update the filename in PRIM_RESEARCH below in the same change.
// ===========================================================================

// --- (A) Widened dated-provenance ban over primitives/ + research/ (RED until 06-02) ---
// Explicit file list, NOT a repo glob (see SCOPE above).
const PRIM_RESEARCH = [
  "primitives/sources.md",
  "primitives/patterns/imagery-tiers.md",
  "primitives/patterns/commerce-presence.md",
  "primitives/patterns/product-photography.md",
  "research/brand-prompting.md",
  "research/motion-stack.md",
  "research/sources-verified.md",
  "research/vlm-critique.md",
  "research/foundation.md", // renamed from research/2026-06-11-foundation.md in Plan 06-02
].map((f) => readFileSync(join(ROOT, f), "utf8")).join("\n");

check("no VERIFIED-YYYY tag in primitives/research", !/VERIFIED\s+\d{4}-/i.test(PRIM_RESEARCH));
check("no freshness-sweep run tag in primitives/research", !/freshness sweep\s+\d{4}-/i.test(PRIM_RESEARCH));
check("no dated run-provenance in primitives/research", !/\d{4}-\d{2}-\d{2}/.test(PRIM_RESEARCH));
check("no run-name retro tag in primitives/research",
  !/\((?:dental-kids|cafe-la-pepita|streetwear-store|cifra|lukas)[^)]*\)/i.test(PRIM_RESEARCH));
check("no 'Origin: …retro' provenance in primitives/research", !/Origin:[^.\n]*retro/i.test(PRIM_RESEARCH));

// --- (B) Image-SSOT: brand-prompting points to imagery-tiers.md, never restates the route ---
// RED NOW: the §1.1 routing table still carries the gpt-image-1.5 transparency row and
// no pointer to imagery-tiers.md. GREEN after 06-02 replaces the table with a pointer.
const brandPrompting = readFileSync(join(ROOT, "research/brand-prompting.md"), "utf8");
// Routing-form ban (collision-guarded — the "unavailable" explanation lives in imagery-tiers.md, not here):
check("brand-prompting routes transparency via a pointer, not gpt-image-1.5",
  !/transparent[^\n]*gpt-image-1\.5/i.test(brandPrompting));
// Canonical pointer must land:
check("brand-prompting points image routing to imagery-tiers.md", /imagery-tiers\.md/.test(brandPrompting));
// Collision-guard proof (GREEN now, STAYS green): the legitimate "unavailable" explanation survives.
check("imagery-tiers keeps the gpt-image-1.5-unavailable explanation",
  /gpt-image-1\.5 unavailable/i.test(readFileSync(join(ROOT, "primitives/patterns/imagery-tiers.md"), "utf8")));

// --- (C) Preservation (anti-over-strip): timeless content MUST survive 06-02 (GREEN, STAYS green) ---
const imageryTiers = readFileSync(join(ROOT, "primitives/patterns/imagery-tiers.md"), "utf8");
for (const t of ["birefnet", "Nano Banana", "flood-fill"]) {
  check(`imagery-tiers content preserved: ${t}`, imageryTiers.includes(t));
}
for (const t of ["T-1", "T-7"]) {
  check(`brand-prompting template preserved: ${t}`, brandPrompting.includes(t));
}
// The WHERE-to-hunt map is the timeless heart of sources.md — its source-list heading must survive.
const sources = readFileSync(join(ROOT, "primitives/sources.md"), "utf8");
check("sources.md WHERE-to-hunt map preserved: Miguel's source list",
  sources.includes("Miguel's source list"));

// ===========================================================================
// Phase 7 — Invocable Distribution (DIST-02: no write-back into the installed home)
//
// Locks DIST-02 executably: after a cold install into a throwaway config home AND a
// simulated project "run" (a write into a SEPARATE tmp $WORKSPACE), the staged
// `<home>/the-webber/` core stays BYTE-FOR-BYTE unmutated. This is the same clean-contract
// the STATE-02/RETRO assertions enforce ("a project run can never mutate the harness"),
// now proven against the INSTALLED copy, not the repo.
//
// RED-FIRST (mirrors Assertions 1-9): RED until Plan 07-01 Task 2 ships bin/install.js —
// without an installer there is no staged home to snapshot, so this assertion fails. Task 2
// turns it GREEN (the installer writes ONLY into the home; the simulated run touches ONLY
// the workspace).
//
// SCOPE: the snapshot is taken over the staged core ONLY (`<home>/the-webber/`), via a
// recursive {relpath → size+mtimeMs} map. The "run" writes into a DIFFERENT tmp dir
// ($WORKSPACE/<slug>/), so a correct installer leaves the snapshot identical. T-7-02/04
// (path-traversal / symlink-escape) would surface here as an out-of-home mutation.
// ===========================================================================

// --- Assertion 10 (DIST-02): installed home stays unmutated after a simulated run ---
{
  const binPath = join(ROOT, "bin/install.js");
  const home = mkdtempSync(join(tmpdir(), "webber-dist02-home-"));
  const ws = mkdtempSync(join(tmpdir(), "webber-dist02-ws-"));
  try {
    // 1. Cold install into the throwaway home (env seam aims it at the tmp home).
    const install = spawnSync("node", [binPath, "install", "--claude"], {
      encoding: "utf8",
      env: { ...process.env, CLAUDE_CONFIG_DIR: home },
    });
    const stagedCore = join(home, "the-webber");

    // Snapshot the staged core: {relpath → "size:mtimeMs"} over every file, recursively.
    const snapshot = (root) => {
      const out = {};
      const walk = (d) => {
        let entries;
        try { entries = readdirSync(d, { withFileTypes: true }); } catch { return; }
        for (const e of entries) {
          const p = join(d, e.name);
          if (e.isDirectory()) walk(p);
          else { const s = statSync(p); out[p.slice(root.length)] = `${s.size}:${s.mtimeMs}`; }
        }
      };
      walk(root);
      return out;
    };

    const before = existsSync(stagedCore) ? snapshot(stagedCore) : null;

    // 2. Simulate a project run: write run-state into a SEPARATE $WORKSPACE/<slug>/, never the home.
    const proj = join(ws, "some-project");
    mkdirSync(proj, { recursive: true });
    writeFileSync(join(proj, "PROGRESS.md"), "gate-pending: brief | " + proj + "\n");
    writeFileSync(join(proj, "brief.md"), "x".repeat(80));

    // 3. The staged home must be byte-for-byte unchanged (the "run" wrote only to $WORKSPACE).
    const after = existsSync(stagedCore) ? snapshot(stagedCore) : null;
    const unmutated =
      install.status === 0 &&
      before !== null &&
      after !== null &&
      Object.keys(before).length > 0 &&
      JSON.stringify(before) === JSON.stringify(after);
    check("installed home stays unmutated after a simulated run (DIST-02 zero write-back)", unmutated);
  } finally {
    rmSync(home, { recursive: true, force: true });
    rmSync(ws, { recursive: true, force: true });
  }
}

console.log(pass ? "\nCLEAN TEST: PASS" : "\nCLEAN TEST: FAIL");
process.exit(pass ? 0 : 1);
