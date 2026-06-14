// The Webber — deterministic gate-check (the mechanical half of the verifier).
// Confirms a phase's REQUIRED artifacts exist and are non-trivial, per doctrine/pipeline.md
// + doctrine/gates.md. The verifier AGENT calls this and adds the semantic judgment
// (e.g. "are these THIS project's bench winners?"); this script only answers "do the
// required files exist and have substance?" — the part the orchestrator cannot rationalize past.
//
// Usage:  node engine/verify/gate-check.mjs <phase> <projectDir> [--json]
// Exit:   0 = gate passes, 1 = gate fails (missing/empty artifact), 2 = bad invocation.

import { existsSync, statSync, readdirSync } from "node:fs";
import { join } from "node:path";

const MIN_BYTES = 40; // smaller than this = a stub, not a real artifact

// Phase → required artifacts (project-relative). dir:true means "a non-empty directory".
// glob:true means "at least one file matching the prefix in that subdir".
const REQUIRED = {
  brief: [{ path: "brief.md" }],
  assessment: [{ path: "assessment.md" }],
  bench: [{ path: "bench-directions.md", note: "the per-section steal map; ≥6 ingested analyses is the verifier agent's semantic check against library/references" }],
  brand: [{ path: "brand/BRAND.md", note: "only when the project creates a new identity; marks are generated-then-traced, never hand-SVG" }],
  direction: [{ path: "direction.md" }, { path: "direction-specimen.html", note: "GATE 2: rendered + looked at" }],
  build: [{ path: "site", dir: true }, { path: "SOURCES.md" }, { path: "motion.md", note: "GATE 3: no designed motion = no build" }],
  critique: [{ path: "critiques", glob: "slop-report", note: "GATE 4: a slop report must exist; zero-criticals is the verifier agent's read" }],
  illustration: [{ path: "style.json", note: "only when direction declares an illustration tier" }],
  retro: [{ path: "RETRO.md" }],
};

function nonTrivialFile(p) {
  try { return statSync(p).size >= MIN_BYTES; } catch { return false; }
}
function nonEmptyDir(p) {
  try { return statSync(p).isDirectory() && readdirSync(p).length > 0; } catch { return false; }
}
function globHit(dir, prefix) {
  try { return readdirSync(dir).some((f) => f.startsWith(prefix)); } catch { return false; }
}

export function gateCheck(phase, projectDir) {
  const reqs = REQUIRED[phase];
  if (!reqs) return { phase, error: `unknown phase "${phase}"`, pass: false, requirements: [] };
  const requirements = reqs.map((r) => {
    const full = join(projectDir, r.path);
    let ok;
    if (r.dir) ok = nonEmptyDir(full);
    else if (r.glob) ok = existsSync(full) && globHit(full, r.glob);
    else ok = nonTrivialFile(full);
    return { artifact: r.path, status: ok ? "PASS" : "FAIL", note: r.note || "" };
  });
  return { phase, projectDir, pass: requirements.every((r) => r.status === "PASS"), requirements };
}

// CLI
import { fileURLToPath } from "node:url";
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const asJson = args.includes("--json");
  const [phase, projectDir] = args.filter((a) => a !== "--json");
  if (!phase || !projectDir) {
    console.error("usage: node engine/verify/gate-check.mjs <phase> <projectDir> [--json]");
    process.exit(2);
  }
  const r = gateCheck(phase, projectDir);
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else {
    if (r.error) { console.error(r.error); process.exit(2); }
    for (const req of r.requirements) console.log(`  [${req.status}] ${req.artifact}${req.note ? "  — " + req.note : ""}`);
    console.log(`\nGATE ${phase}: ${r.pass ? "PASS" : "FAIL"}`);
  }
  process.exit(r.pass ? 0 : 1);
}
