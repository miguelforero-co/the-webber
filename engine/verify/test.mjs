// Test gate-check against SYNTHETIC fixtures (self-contained — no examples/ corpus,
// which was deleted to kill aesthetic bias). Builds throwaway project trees in a temp
// dir and asserts the mechanical gate behavior.
// Run: node engine/verify/test.mjs
import { gateCheck } from "./gate-check.mjs";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const root = mkdtempSync(join(tmpdir(), "webber-gatecheck-"));
const body = "x".repeat(80); // > MIN_BYTES so files count as non-trivial
const file = (p, c = body) => { mkdirSync(join(root, p, ".."), { recursive: true }); writeFileSync(join(root, p), c); };
const proj = (name) => join(root, name);

// --- fixture: a project with a CLOSED bench (directions + 6 fresh analyses) ---
file("good/brief.md");
file("good/bench-directions.md");
for (let i = 1; i <= 6; i++) file(`good/bench/refs/site${i}/analysis.md`);
// + a full build
mkdirSync(join(root, "good/site"), { recursive: true });
file("good/site/index.html");
file("good/SOURCES.md");
file("good/motion.md");
file("good/RETRO.md");

// --- fixture: a THIN bench (directions present but only 3 fresh analyses) ---
file("thin/bench-directions.md");
for (let i = 1; i <= 3; i++) file(`thin/bench/refs/site${i}/analysis.md`);

// --- fixture: a build missing motion.md ---
file("nomotion/bench-directions.md");
mkdirSync(join(root, "nomotion/site"), { recursive: true });
file("nomotion/site/index.html");
file("nomotion/SOURCES.md");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

check("brief@good PASS", gateCheck("brief", proj("good")).pass === true);
check("bench@good PASS (directions + 6 fresh analyses)", gateCheck("bench", proj("good")).pass === true);
check("bench@thin FAIL (only 3 fresh analyses)", gateCheck("bench", proj("thin")).pass === false);
check("  └ the failing artifact is bench/refs", gateCheck("bench", proj("thin")).requirements.find((r) => r.artifact === "bench/refs")?.status === "FAIL");
check("build@good PASS", gateCheck("build", proj("good")).pass === true);
check("build@nomotion FAIL (no motion.md)", gateCheck("build", proj("nomotion")).pass === false);
check("  └ the failing artifact is motion.md", gateCheck("build", proj("nomotion")).requirements.find((r) => r.artifact === "motion.md")?.status === "FAIL");
check("retro@good PASS", gateCheck("retro", proj("good")).pass === true);
check("brief@nonexistent FAIL", gateCheck("brief", proj("does-not-exist")).pass === false);
check("unknown phase → error, not pass", gateCheck("bogus", proj("good")).pass === false);

rmSync(root, { recursive: true, force: true });
console.log(pass ? "\nGATE-CHECK TESTS: PASS" : "\nGATE-CHECK TESTS: FAIL");
process.exit(pass ? 0 : 1);
