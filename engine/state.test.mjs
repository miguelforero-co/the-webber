// Test the run-state analyzer (the conductor's eyes) against synthetic fixtures.
// Run: node engine/state.test.mjs
import { analyze } from "./state.mjs";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const root = mkdtempSync(join(tmpdir(), "webber-state-"));
const body = "x".repeat(80);
const file = (p, c = body) => { mkdirSync(join(root, p, ".."), { recursive: true }); writeFileSync(join(root, p), c); };
const proj = (n) => join(root, n);

// brief only
file("just-brief/brief.md");

// brief+assessment, with a later artifact (direction.md) present but bench NOT closed —
// prefix semantics must stop at bench and NOT mark direction complete.
file("gap/brief.md");
file("gap/assessment.md");
file("gap/direction.md");
file("gap/direction-specimen.html");

// a fully done project (every gate's artifacts + RETRO.md)
file("done/brief.md");
file("done/assessment.md");
file("done/bench-directions.md");
for (let i = 1; i <= 6; i++) file(`done/bench/refs/s${i}/analysis.md`);
file("done/brand/BRAND.md");
file("done/direction.md");
file("done/direction-specimen.html");
mkdirSync(join(root, "done/site"), { recursive: true });
file("done/site/index.html");
file("done/SOURCES.md");
file("done/motion.md");
file("done/critiques/slop-report-1.md");
file("done/RETRO.md");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

const empty = analyze(proj("does-not-exist"));
check("nonexistent → nextPhase brief, exists false", empty.nextPhase === "brief" && empty.exists === false);

const b = analyze(proj("just-brief"));
check("brief only → next assessment", b.nextPhase === "assessment" && b.complete.join() === "brief");

const g = analyze(proj("gap"));
check("gap → next bench (prefix stops at first gap)", g.nextPhase === "bench");
check("  └ direction NOT marked complete despite its files existing", !g.complete.includes("direction"));
check("  └ complete is the contiguous prefix [brief, assessment]", g.complete.join() === "brief,assessment");

const d = analyze(proj("done"));
check("done project → done true, nextPhase null", d.done === true && d.nextPhase === null);
check("  └ deliverable true (site exists)", d.deliverable === true);

rmSync(root, { recursive: true, force: true });
console.log(pass ? "\nSTATE-ANALYZER TESTS: PASS" : "\nSTATE-ANALYZER TESTS: FAIL");
process.exit(pass ? 0 : 1);
