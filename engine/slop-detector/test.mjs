// Test the slop-detector against known-sloppy and known-clean fixtures.
// Run: node engine/slop-detector/test.mjs
import { detect } from "./detect.mjs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const fx = join(here, "__fixtures__");
let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

// 1) Sloppy fixtures must be flagged, with the specific tells.
const sloppy = detect([join(fx, "sloppy.css"), join(fx, "sloppy.tsx")]);
const ids = new Set(sloppy.findings.map((f) => f.id));
check("sloppy: has findings", sloppy.findings.length > 0);
check("sloppy: catches banned-display-font (Inter)", ids.has("banned-display-font"));
check("sloppy: catches space-grotesk", ids.has("space-grotesk-anywhere"));
check("sloppy: catches purple-gradient", ids.has("purple-gradient"));
check("sloppy: catches amber-accent", ids.has("amber-accent"));
check("sloppy: catches vibecode-cobalt-navy", ids.has("vibecode-cobalt-navy"));
check("sloppy: catches emoji-in-markup", ids.has("emoji-in-markup"));
check("sloppy: catches generic-microcopy", ids.has("generic-microcopy"));
check("sloppy: catches trusted-by-bar", ids.has("trusted-by-bar"));
check("sloppy: catches em-dash-in-copy (—  in the h1 text node)", ids.has("em-dash-in-copy"));
check("sloppy: catches claude-coral-palette (--brave:#ff6b3d)", ids.has("claude-coral-palette"));
check("sloppy: has at least one critical", sloppy.criticals > 0);

// 2) Clean fixtures must pass with zero findings.
const clean = detect([join(fx, "clean.css"), join(fx, "clean.tsx")]);
check("clean: zero findings", clean.findings.length === 0);
if (clean.findings.length) clean.findings.forEach((f) => console.log(`     unexpected: ${f.id} @ ${f.file}:${f.line}`));

console.log(pass ? "\nSLOP-DETECTOR TESTS: PASS" : "\nSLOP-DETECTOR TESTS: FAIL");
process.exit(pass ? 0 : 1);
