// Motion review capture (critique pass / motion-designer Mode B).
// Usage: node scripts/motion-capture.ts --url <url> --name <slug> [--out <dir>]
// Records: (1) load + slow scroll-through as WebM video, (2) the same with
// prefers-reduced-motion to verify the fallback. Output paths in JSON summary.

import { chromium } from "playwright";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { join } from "node:path";

const get = (f: string) => {
  const i = process.argv.indexOf(`--${f}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const url = get("url");
const name = get("name");
if (!url || !name) {
  console.error("Usage: node scripts/motion-capture.ts --url <url> --name <slug> [--out <dir>]");
  process.exit(1);
}
const outDir = get("out") ?? join("projects", name, "critiques", "motion");
mkdirSync(outDir, { recursive: true });

async function record(label: string, reducedMotion: "reduce" | "no-preference") {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: outDir, size: { width: 1440, height: 900 } },
    reducedMotion,
  });
  const page = await ctx.newPage();
  await page.goto(url!, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForTimeout(2500); // entrance choreography
  // slow scroll-through so scroll-triggered motion fires on camera
  await page.evaluate(async () => {
    const total = document.body.scrollHeight - window.innerHeight;
    const steps = 40;
    for (let s = 0; s <= steps; s++) {
      window.scrollTo({ top: (total * s) / steps, behavior: "instant" as ScrollBehavior });
      await new Promise((r) => setTimeout(r, 180));
    }
  });
  await page.waitForTimeout(1500); // loops at rest, bottom of page
  await ctx.close(); // flushes video
  await browser.close();
  // playwright names videos randomly; rename the newest .webm
  const vids = readdirSync(outDir).filter((f) => f.endsWith(".webm") && !f.startsWith(name));
  const newest = vids.map((f) => join(outDir, f)).sort().pop();
  const target = join(outDir, `${name}-${label}.webm`);
  if (newest) renameSync(newest, target);
  return target;
}

const full = await record("motion", "no-preference");
const reduced = await record("reduced", "reduce");
console.log(JSON.stringify({ ok: true, url, videos: { motion: full, reduced } }));
