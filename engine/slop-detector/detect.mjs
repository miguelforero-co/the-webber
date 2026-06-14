// The Webber — deterministic slop-detector.
// A cheap, objective BACKSTOP to the evaluator/critic: lints compiled output for the
// mechanically-detectable ratified tells (fonts, colors, copy, emoji). Structural tells
// (three-card rows, split hero, generic centered hero) are NOT mechanically reliable —
// they remain the critic agent's + evaluator's job. This detector never claims to replace them.
//
// Usage:
//   node engine/slop-detector/detect.mjs <path> [<path> ...]   # files or dirs (recursive)
//   node engine/slop-detector/detect.mjs --json <path>          # machine-readable output
// Exit codes: 0 = clean, 1 = tells found, 2 = bad invocation.
//
// Source of truth for the tells: criterion/profiles/<owner>/slop-tells.md (the ratified list).
// This file encodes only the subset that is reliably detectable in static source.

import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const SCAN_EXT = new Set([".css", ".scss", ".html", ".htm", ".tsx", ".jsx", ".ts", ".js", ".astro", ".svelte", ".vue"]);

// Each rule: { id, severity, test(line) -> bool, why }. Line-based for precise evidence.
const RULES = [
  {
    id: "banned-display-font",
    severity: "critical",
    why: "Default AI fonts (Inter/Roboto/Arial/system-ui/Space Grotesk) as a primary family — slop-tells.md typography.",
    // Flag a font-family whose FIRST family is one of the banned ones (a leading fallback is fine).
    test: (l) => {
      const m = l.match(/font-family\s*:\s*([^;}{]+)/i);
      if (!m) return false;
      const first = m[1].split(",")[0].replace(/['"]/g, "").trim().toLowerCase();
      return ["inter", "roboto", "arial", "system-ui", "space grotesk", "-apple-system"].includes(first);
    },
  },
  {
    id: "space-grotesk-anywhere",
    severity: "critical",
    why: "Space Grotesk is hard-banned (the classic AI-convergence font) — slop-tells.md.",
    test: (l) => /space\s*grotesk/i.test(l),
  },
  {
    id: "purple-gradient",
    severity: "critical",
    why: "Purple/violet gradient (esp. purple-to-pink) — the canonical AI look — slop-tells.md color.",
    test: (l) => {
      if (!/gradient/i.test(l)) return false;
      return /(#a855f7|#8b5cf6|#7c3aed|#9333ea|#c026d3|#d946ef|\bpurple\b|\bviolet\b|\bfuchsia\b|\bindigo\b)/i.test(l);
    },
  },
  {
    id: "amber-accent",
    severity: "major",
    why: "Amber/rust/burnt-orange as a 'safe' accent reads as Claude's own brand color — slop-tells.md (Miguel ratified).",
    test: (l) => /(--accent|--brand|--primary|accent-color)\s*:\s*(#f59e0b|#fbbf24|#d97706|#f0b429|\bamber\b)/i.test(l),
  },
  {
    id: "claude-coral-palette",
    severity: "critical",
    why: "Coral/rust accent in Anthropic's brand family (esp. with a cream ground) reads as a clone of Claude's own identity — a famous-brand-palette tell (Miguel ratified, BRAVA v1: 'el color base es el coral de Claude').",
    // Anthropic coral family + the near-neighbours an AI reaches for, assigned to a brand/accent/base var.
    test: (l) => /(--accent|--brand|--primary|--brave|--bg|--base|--field|--ground|accent-color|background)\s*:\s*(#d97757|#cc785c|#c96442|#c15f3c|#bd5d3a|#ff6b3d|#f4795b|#e2552b|#e2562b|#ff7a4d|#fb7a59|\bcoral\b)/i.test(l),
  },
  {
    id: "em-dash-in-copy",
    severity: "critical",
    why: "Em-dash (—) in visible copy is a ratified AI prose tell — slop-tells.md. (Markup text nodes only; code/CSS comments exempt.)",
    test: (l, ext) => {
      if (![".html", ".htm", ".tsx", ".jsx", ".astro", ".svelte", ".vue"].includes(ext)) return false;
      if (!/—/.test(l)) return false;
      if (/^\s*<!--/.test(l)) return false;                 // HTML comment — not shipped copy
      if (/\/\*|\*\/|^\s*\*|\/\//.test(l)) return false;     // CSS/JS comment inside <style>/<script> — not copy
      // em-dash inside a markup text node (reliable across .html and components):
      if (/>[^<>]*—[^<>]*</.test(l)) return true;
      // bare JSX/text line (components only; .html copy always lives inside tags). Exempt code-looking lines.
      if (ext !== ".html" && ext !== ".htm" && !/[{};=]/.test(l) && /\p{L}/u.test(l)) return true;
      return false;
    },
  },
  {
    id: "vibecode-cobalt-navy",
    severity: "major",
    why: "One saturated cobalt/indigo accent on navy/near-black — the default 'AI startup' scheme — slop-tells.md (Miguel ratified).",
    test: (l) => /(--accent|--brand|--primary)\s*:\s*(#2563eb|#3b82f6|#1d4ed8|#4f46e5|#4338ca)\b/i.test(l),
  },
  {
    id: "emoji-in-markup",
    severity: "critical",
    why: "Emojis used as icons / sparkle ✨ to signal AI — slop-tells.md content & iconography.",
    test: (l, ext) => {
      if (![".html", ".htm", ".tsx", ".jsx", ".astro", ".svelte", ".vue", ".js", ".ts"].includes(ext)) return false;
      // Pictographic emoji planes + regional-indicator flags + the sparkle (U+2728) specifically.
      // Deliberately NOT the broad Dingbats/Misc-Symbols range (U+2600-27BF): ✓ ✗ ★ → are
      // legitimate typography, not the "emoji-as-icon" slop the tell targets.
      return /[\u{1F300}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u{2728}]/u.test(l);
    },
  },
  {
    id: "trusted-by-bar",
    severity: "major",
    why: "'Trusted by' logo bars with invented/generic logos — slop-tells.md content.",
    test: (l, ext) => [".html", ".htm", ".tsx", ".jsx", ".astro", ".svelte", ".vue"].includes(ext) && /trusted by/i.test(l),
  },
  {
    id: "generic-microcopy",
    severity: "major",
    why: "Generic AI microcopy ('Supercharge your workflow', 'Unlock the power of', 'Built for modern teams') — slop-tells.md.",
    test: (l, ext) =>
      [".html", ".htm", ".tsx", ".jsx", ".astro", ".svelte", ".vue"].includes(ext) &&
      /(supercharge your|unlock the power of|built for modern teams|take your .* to the next level)/i.test(l),
  },
];

function walk(p, out) {
  const st = statSync(p);
  if (st.isDirectory()) {
    // Skip build OUTPUT (minified, generated) — the detector lints authored SOURCE.
    if (/(^|\/)(node_modules|\.next|\.git|dist|build|out|\.astro|\.svelte-kit|\.vercel|coverage|__fixtures__)$/.test(p)) return;
    for (const e of readdirSync(p)) walk(join(p, e), out);
  } else if (SCAN_EXT.has(extname(p))) {
    out.push(p);
  }
}

export function detect(paths) {
  const files = [];
  for (const p of paths) {
    if (!existsSync(p)) continue;
    walk(p, files);
  }
  const findings = [];
  for (const file of files) {
    const ext = extname(file);
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      for (const rule of RULES) {
        if (rule.test(line, ext)) {
          findings.push({ id: rule.id, severity: rule.severity, file, line: i + 1, snippet: line.trim().slice(0, 120), why: rule.why });
        }
      }
    });
  }
  return { findings, filesScanned: files.length, criticals: findings.filter((f) => f.severity === "critical").length };
}

// CLI — only when run directly, not when imported.
import { argv } from "node:process";
import { fileURLToPath } from "node:url";
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = argv.slice(2);
  const asJson = args.includes("--json");
  const targets = args.filter((a) => a !== "--json");
  if (!targets.length) {
    console.error("usage: node engine/slop-detector/detect.mjs [--json] <path> [<path> ...]");
    process.exit(2);
  }
  const result = detect(targets);
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else if (!result.findings.length) {
    console.log(`SLOP-DETECTOR: clean (${result.filesScanned} files scanned). Em-dashes in copy and the Claude-coral palette are now caught here; STRUCTURAL/spatial tells (split hero, three-card row, generic centered hero) and famous-brand palette CLONES beyond the known hexes remain the critic agent's job on RENDERED pixels.`);
  } else {
    for (const f of result.findings) console.log(`  [${f.severity}] ${f.id} — ${f.file}:${f.line}\n    ${f.snippet}\n    → ${f.why}`);
    console.log(`\nSLOP-DETECTOR: ${result.findings.length} tell(s), ${result.criticals} critical. (${result.filesScanned} files)`);
  }
  process.exit(result.findings.length ? 1 : 0);
}
