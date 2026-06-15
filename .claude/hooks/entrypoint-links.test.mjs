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
// A backtick token may be a bare path (`doctrine/pipeline.md`) OR a whole command
// (`node engine/state.mjs analyze $WORKSPACE/<slug> --json`). Split each token on
// whitespace and validate only the WORDS that look like a repo path — a word containing
// an internal "/" or ending in ".md". Skip:
//   - slash-commands (`/webber`)            — not a repo file
//   - $WORKSPACE-rooted words ($WORKSPACE/…) — runtime-resolved, not in the repo
//   - bare command names / flags (`node`, `--json`) — not path-shaped, filtered out
const isSlashCommand = (w) => /^\/[A-Za-z][\w-]*$/.test(w);
const looksLikePath = (w) => (w.includes("/") || /\.md$/.test(w)) && !isSlashCommand(w);
const tokens = [...sessionStart.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const pathWords = tokens.flatMap((t) => t.split(/\s+/)).filter(looksLikePath);
for (const raw of pathWords) {
  if (raw.startsWith("$WORKSPACE") || raw.startsWith("$")) continue; // runtime-resolved
  // drop a trailing "/<slug>" / "/<project>" placeholder segment and any residual placeholder
  const cleaned = raw
    .replace(/\/<[^>]+>.*$/, "")   // drop "/<slug>" and anything after it
    .replace(/<[^>]+>/g, "");      // strip any residual placeholder
  if (!cleaned || cleaned.startsWith("$")) continue;
  check(`referenced path exists: ${cleaned}`, existsSync(join(ROOT, cleaned)));
}

console.log(pass ? "\nENTRYPOINT-LINKS TESTS: PASS" : "\nENTRYPOINT-LINKS TESTS: FAIL");
process.exit(pass ? 0 : 1);
