// Test gate-check against the archived example projects (known artifact sets).
// Run: node engine/verify/test.mjs
import { gateCheck } from "./gate-check.mjs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ex = (p) => join(root, "examples", p);
let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// taller-vega has: brief, assessment, bench-directions, direction, SOURCES, site, critiques — but NO motion.md.
check("brief@taller-vega PASS", gateCheck("brief", ex("taller-vega")).pass === true);
check("bench@taller-vega PASS (bench-directions.md present)", gateCheck("bench", ex("taller-vega")).pass === true);
check("build@taller-vega FAIL (no motion.md)", gateCheck("build", ex("taller-vega")).pass === false);
check("  └ the failing artifact is motion.md", gateCheck("build", ex("taller-vega")).requirements.find((r) => r.artifact === "motion.md")?.status === "FAIL");

// cafe-la-pepita has motion.md + RETRO.md.
check("retro@cafe-la-pepita PASS", gateCheck("retro", ex("cafe-la-pepita")).pass === true);

// Missing project dir / unknown phase.
check("brief@nonexistent FAIL", gateCheck("brief", ex("does-not-exist")).pass === false);
check("unknown phase → error, not pass", gateCheck("bogus", ex("taller-vega")).pass === false);

console.log(pass ? "\nGATE-CHECK TESTS: PASS" : "\nGATE-CHECK TESTS: FAIL");
process.exit(pass ? 0 : 1);
