// Multi-viewport screenshot capture for reference sites and built projects.
// Usage: node scripts/capture.ts --url <url> --name <slug> --out <dir>
// Output: <out>/{desktop,mobile}-{fold,full}.png + JSON summary on stdout.
// --out is REQUIRED: fresh bench references live in $WORKSPACE/<slug>/bench/refs/<site>/,
// never accumulated inside this organism (docs/genesis/flow-fix-no-library-bias.md).

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .map((a, i, arr) => (a.startsWith("--") ? [a.slice(2), arr[i + 1]] : null))
    .filter(Boolean) as [string, string][]
);
const { url, name } = args;
if (!url || !name || !args.out) {
  console.error("Usage: node scripts/capture.ts --url <url> --name <slug> --out <dir>\n--out is required — fresh bench refs live in $WORKSPACE/<slug>/bench/refs/<site>/screenshots, never in the organism.");
  process.exit(1);
}
const outDir = args.out;
mkdirSync(outDir, { recursive: true });

const VIEWPORTS = [
  { label: "desktop", width: 1440, height: 900 },
  { label: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch();
const files: string[] = [];
try {
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    } catch {
      // Heavy sites never reach networkidle; settle for DOM ready.
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    }
    await page.waitForTimeout(1500); // let entrance animations settle
    // Walk the page so scroll-triggered reveals (IntersectionObserver) fire
    // before the full-page capture; then return to top for the fold shot.
    await page.evaluate(async () => {
      // behavior:'instant' defeats the page's own scroll-behavior:smooth,
      // which otherwise leaves the viewport mid-animation at capture time.
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 400));
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(900); // let reveal transitions finish
    const fold = join(outDir, `${vp.label}-fold.png`);
    await page.screenshot({ path: fold });
    files.push(fold);
    const full = join(outDir, `${vp.label}-full.png`);
    await page.screenshot({ path: full, fullPage: true });
    files.push(full);
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ ok: true, url, name, files }));
