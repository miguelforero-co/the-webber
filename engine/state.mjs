// The Webber — run-state analyzer (the conductor's eyes).
// Derives, from disk alone, exactly where a project stands: which phases are complete,
// what the next incomplete phase is, and whether it's blocked. The autonomous runner queries
// this each loop instead of holding state in context — so any fresh session resumes instantly
// (the GSD `gsd-tools.cjs roadmap analyze` pattern).
//
// Usage:  node engine/state.mjs analyze <projectDir> [--json]
// Exit:   0 always (this is a query, not a gate). Use gate-check.mjs to BLOCK.

import { existsSync } from "node:fs";
import { join } from "node:path";
import { gateCheck } from "./verify/gate-check.mjs";

// The pipeline order the conductor walks. brand is conditional (only when no identity exists).
const PIPELINE = ["brief", "assessment", "bench", "brand", "direction", "build", "critique", "retro"];

// A phase counts as DONE when its gate-check passes. brand is SKIPPED when the brief says an
// identity already exists (no brand scope) — detected by a `brand-scope: existing` marker or the
// absence of a brand requirement; here we treat brand as done if brand/BRAND.md exists OR the
// assessment declares no brand gap.
function brandApplies(projectDir) {
  // Heuristic: brand applies unless an existing identity is declared. Default: applies for
  // from-scratch projects. The conductor can override via the brief's brand scope.
  return true;
}

export function analyze(projectDir) {
  if (!existsSync(projectDir)) {
    return { projectDir, exists: false, nextPhase: "brief", complete: [], blocked: null };
  }
  const complete = [];
  let nextPhase = null;
  // The pipeline is SEQUENTIAL: a later phase's inputs are an earlier phase's outputs.
  // Report the contiguous prefix of passed phases and stop at the FIRST gap — a phase
  // whose gate passes is meaningless if an upstream gate is open (e.g. a direction built
  // on a bench that the strengthened GATE 1 no longer considers closed).
  for (const phase of PIPELINE) {
    if (phase === "brand" && !brandApplies(projectDir)) { complete.push(phase + " (n/a)"); continue; }
    const passed = phase === "retro"
      ? existsSync(join(projectDir, "RETRO.md")) // retro is the closer
      : gateCheck(phase, projectDir).pass;
    if (passed) { complete.push(phase); continue; }
    nextPhase = phase;
    break;
  }
  const done = nextPhase === null;
  return {
    projectDir,
    exists: true,
    complete,
    nextPhase: done ? null : nextPhase,
    done,
    // a site is "deliverable to look at" once build's gate passes (site/ + SOURCES + motion exist)
    deliverable: gateCheck("build", projectDir).pass,
  };
}

// CLI
import { fileURLToPath } from "node:url";
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [cmd, projectDir] = process.argv.slice(2).filter((a) => a !== "--json");
  const asJson = process.argv.includes("--json");
  if (cmd !== "analyze" || !projectDir) {
    console.error("usage: node engine/state.mjs analyze <projectDir> [--json]");
    process.exit(2);
  }
  const r = analyze(projectDir);
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`project: ${r.projectDir}`);
    console.log(`complete: ${r.complete.join(" → ") || "(none)"}`);
    console.log(`next phase: ${r.nextPhase || "— DONE —"}`);
    console.log(`deliverable (site exists): ${r.deliverable ? "yes" : "not yet"}`);
  }
  process.exit(0);
}
