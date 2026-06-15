// GATE-02 — entrypoint link-existence guard.
// Asserts that CLAUDE.md's "## Session start" block (a) contains ZERO references to the
// deleted in-harness `state/` tree, and (b) every backtick-quoted repo path it names
// actually resolves on disk. A reintroduced `state/` ref or a dangling path turns this red.
// Bounded to the session-start section ONLY — the invariants/hard-rules block (and its
// Phase-5-scoped dead links elsewhere) are deliberately out of scope here.
// Run: node .claude/hooks/entrypoint-links.test.mjs   (exit 0 = pass, non-zero = fail)
//
// Mirrors the plain-node idiom of engine/verify/test.mjs + engine/state.test.mjs:
// no test runner, a check() helper, process.exit(pass ? 0 : 1).

import { readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// organism root = two levels up from .claude/hooks/
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const claudeMd = readFileSync(join(ROOT, "CLAUDE.md"), "utf8");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// Extract the session-start section: from the "## Session start" heading up to (but not
// including) the next "## " heading. Bounding the scan here keeps the test from flagging
// the Phase-5-scoped dead refs that live in the invariants/hard-rules block below it.
const lines = claudeMd.split("\n");
const startIdx = lines.findIndex((l) => /^##\s+Session start\b/.test(l));
let endIdx = lines.length;
if (startIdx !== -1) {
  for (let i = startIdx + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) { endIdx = i; break; }
  }
}
const sessionStart = startIdx === -1 ? "" : lines.slice(startIdx + 1, endIdx).join("\n");

check("session-start section found in CLAUDE.md", startIdx !== -1 && sessionStart.length > 0);

// (row 1-02-01a) Zero `state/` dead refs in the session-start block.
check("zero `state/` references in session-start", !/state\//.test(sessionStart));

// (row 1-02-01b) Every backtick-quoted PATH in session-start resolves on disk.
// A token counts as a repo path if it contains an internal "/" or ends in ".md". Runtime-
// resolved tokens ($WORKSPACE/...) and slash-commands (`/webber` — starts with "/", no
// further separator, not a .md) are skipped: they are not repo files.
const isSlashCommand = (t) => /^\/[A-Za-z][\w-]*$/.test(t);
const tokens = [...sessionStart.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const pathTokens = tokens.filter((t) => (t.includes("/") || /\.md$/.test(t)) && !isSlashCommand(t));
for (const raw of pathTokens) {
  // strip runtime placeholders; skip tokens rooted at $WORKSPACE
  if (raw.startsWith("$WORKSPACE")) continue;
  // drop a trailing "<slug>" / "<project>" placeholder segment and any flags after a space
  const cleaned = raw
    .replace(/\s.*$/, "")          // drop "analyze ..." style trailing args if any slipped in
    .replace(/\/<[^>]+>.*$/, "")   // drop "/<slug>" and anything after it
    .replace(/<[^>]+>/g, "");      // strip any residual placeholder
  if (!cleaned || cleaned.startsWith("$")) continue;
  check(`referenced path exists: ${cleaned}`, existsSync(join(ROOT, cleaned)));
}

console.log(pass ? "\nENTRYPOINT-LINKS TESTS: PASS" : "\nENTRYPOINT-LINKS TESTS: FAIL");
process.exit(pass ? 0 : 1);
