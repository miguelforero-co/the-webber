// Verifies the Phase-1 migration lost nothing and duplicated nothing.
// Usage: node scripts/migration-audit.mjs
import { readdirSync, statSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "/Users/miguelforero/Documents/Websites";
const DST = "/Users/miguelforero/Documents/the-webber";

let ok = true;
const fail = (m) => { console.error("  ✗", m); ok = false; };

// 1) Every source content concept has a destination.
const destExpect = [
  "CLAUDE.md", "README.md", "webber.config.json",
  "doctrine/pipeline.md", "doctrine/gates.md", "doctrine/orchestration.md", "doctrine/principles.md",
  "criterion/profiles/miguel/intake.md", "criterion/profiles/miguel/criterion.md",
  "criterion/profiles/miguel/slop-tells.md", "criterion/profiles/miguel/type-rules.md",
  "criterion/profiles/miguel/color-rules.md", "criterion/profiles/miguel/cases.md",
  "criterion/profiles/miguel/rubric.md",
  "library/decisions-log.md", "library/sources.md", "library/INDEX.md",
  "state/STATE.md", "state/roadmap.md", "state/runs/the-studio-history.md",
];
console.log("[1] destination files present:");
for (const f of destExpect) if (!existsSync(join(DST, f))) fail(`MISSING ${f}`);

// 2) Reference count preserved (the brain lost no reference).
const srcRefs = readdirSync(join(SRC, "library/references")).sort();
const dstRefs = readdirSync(join(DST, "library/references")).sort();
console.log(`[2] references: src ${srcRefs.length} vs dst ${dstRefs.length}`);
if (srcRefs.length !== dstRefs.length) fail(`reference count drift`);

// 3) Research files preserved.
const srcRes = readdirSync(join(SRC, "system/research")).filter(f => f.endsWith(".md")).sort();
const dstRes = readdirSync(join(DST, "research")).filter(f => f.endsWith(".md")).sort();
const dstResSet = new Set(dstRes);
const missingRes = srcRes.filter((f) => !dstResSet.has(f));
console.log(`[3] research docs: ${srcRes.length} source present in target (target has ${dstRes.length}, extras like README ok)`);
if (missingRes.length) fail(`research docs missing: ${missingRes.join(", ")}`);

// 4) No duplicated pipeline table outside doctrine/pipeline.md.
function grepFiles(dir, marker) {
  const hits = [];
  const walk = (d) => {
    for (const e of readdirSync(d)) {
      if (e === ".git" || e === "node_modules" || e === "examples" || e === "docs") continue;
      const p = join(d, e);
      if (statSync(p).isDirectory()) walk(p);
      else if (e.endsWith(".md") && readFileSync(p, "utf8").includes(marker)) hits.push(p.replace(DST + "/", ""));
    }
  };
  walk(dir);
  return hits;
}
const pipeHits = grepFiles(DST, "| brief |");
console.log(`[4] pipeline-table files (expect 1): ${pipeHits.join(", ") || "none"}`);
if (pipeHits.length !== 1) fail(`pipeline table in ${pipeHits.length} files`);

// 5) No model names hardcoded in the always-on index.
const claude = readFileSync(join(DST, "CLAUDE.md"), "utf8").toLowerCase();
const modelLeak = ["haiku", "sonnet", "opus", "fable"].filter(m => claude.includes(m));
console.log(`[5] model names in CLAUDE.md (expect none): ${modelLeak.join(", ") || "none"}`);
if (modelLeak.length) fail(`model names leaked into the index`);

console.log(ok ? "\nMIGRATION AUDIT: PASS" : "\nMIGRATION AUDIT: FAIL");
process.exit(ok ? 0 : 1);
