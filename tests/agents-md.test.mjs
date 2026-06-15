// DIST-05 — universal AGENTS.md static-grep test.
// Asserts entrypoints/AGENTS.md (a) carries NO stale "accumulates neutral primitives" retro
// directive (RESEARCH Pitfall 2 / D6), (b) every backtick-quoted repo path and every
// `@`-include resolves on disk (against the repo dirs, which are what the installer stages
// into <home>/the-webber/), and (c) names gate-check.mjs as the portable gate authority.
//
// Idiom: plain node, no runner — mirrors .claude/hooks/entrypoint-links.test.mjs (read a
// markdown surface, static-grep, assert zero stale refs + every path resolves). The
// looksLikePath / isSlashCommand helpers are reused verbatim; a $WEBBER_HOME / @~-home
// handler is added so home-anchored tokens resolve against the repo core (the staged copy).
// Run: node tests/agents-md.test.mjs   (exit 0 = pass, non-zero = fail)
//
// RED until entrypoints/AGENTS.md lands (Task 3): the file does not exist yet.

import { readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// tests/ is one level below the organism root.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const agentsPath = join(ROOT, "entrypoints/AGENTS.md");

let pass = true;
const check = (name, cond) => { console.log(`  ${cond ? "✓" : "✗"} ${name}`); if (!cond) pass = false; };

check("entrypoints/AGENTS.md exists", existsSync(agentsPath));
const agentsMd = existsSync(agentsPath) ? readFileSync(agentsPath, "utf8") : "";

// (DIST-05 / Pitfall 2) zero stale "accumulates … primitives" retro directive.
check("no stale 'accumulates neutral primitives' retro directive",
  !/accumulates? .*primitives/i.test(agentsMd));

// (Gate Portability) the universal surface must name the portable CLI-gate authority.
check("names gate-check.mjs (the portable gate authority)", /gate-check\.mjs/.test(agentsMd));

// Helpers reused verbatim from entrypoint-links.test.mjs:49-50.
const isSlashCommand = (w) => /^\/[A-Za-z][\w-]*$/.test(w);
const looksLikePath = (w) => (w.includes("/") || /\.md$/.test(w)) && !isSlashCommand(w);

// Collect candidate path-words from both backtick tokens AND @-include lines. The staged
// core is a byte copy of the repo dirs, so a home-anchored token (`$WEBBER_HOME/doctrine/…`
// or `@~/.claude/the-webber/doctrine/…`) is checked by stripping the home prefix and
// resolving the remainder under the repo root.
const backtickTokens = [...agentsMd.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const atTokens = [...agentsMd.matchAll(/(^|\s)(@\S+)/gm)].map((m) => m[2]);
const allTokens = [...backtickTokens, ...atTokens];
const pathWords = allTokens.flatMap((t) => t.split(/\s+/)).filter((w) => {
  const bare = w.replace(/^@/, "");
  return looksLikePath(bare);
});

// Normalize a token to a repo-relative path, or null if it is runtime-resolved / not a repo file.
const toRepoRelative = (raw) => {
  let w = raw.replace(/^@/, "");        // drop a leading @ on an include
  w = w.replace(/^["'`]+|["'`]+$/g, ""); // strip surrounding quotes/backticks
  // Runtime-resolved roots are not repo files — skip them (check BEFORE prefix stripping).
  if (w.startsWith("$WORKSPACE")) return null;
  // Home-anchored forms → strip the home prefix, keep the core-relative remainder.
  //   $WEBBER_HOME/doctrine/pipeline.md            → doctrine/pipeline.md
  //   ~/.claude/the-webber/doctrine/pipeline.md    → doctrine/pipeline.md
  //   <agentHome>/the-webber/doctrine/pipeline.md  → doctrine/pipeline.md
  w = w.replace(/^\$WEBBER_HOME\/?/, "");
  w = w.replace(/^.*?the-webber\//, ""); // strip any …the-webber/ prefix (incl. <agentHome>/, ~/.claude/)
  // After stripping, a bare "the-webber/" placeholder (no remainder) is not a repo file.
  if (w === "" || w === "the-webber" || w === "the-webber/") return null;
  // Any remaining runtime-rooted token is not a repo file.
  if (w.startsWith("$") || w.startsWith("~")) return null;
  // Drop a trailing "/<slug>"/"/<project>" placeholder and any residual placeholder.
  w = w.replace(/\/<[^>]+>.*$/, "").replace(/<[^>]+>/g, "");
  if (!w || w.startsWith("$")) return null;
  return w;
};

for (const raw of pathWords) {
  const rel = toRepoRelative(raw);
  if (rel === null) continue;
  check(`referenced path resolves under the core: ${rel}`, existsSync(join(ROOT, rel)));
}

console.log(pass ? "\nAGENTS-MD TESTS: PASS" : "\nAGENTS-MD TESTS: FAIL");
process.exit(pass ? 0 : 1);
