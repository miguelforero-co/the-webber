// WIDE reference hunting (Miguel's law: skim dozens, ingest winners).
// Usage: node scripts/hunt.ts --urls <url1,url2,...> [--out <dir>]
// Fast pass: desktop-fold screenshot ONLY per URL (no mobile, no full-page,
// no token extraction). Output: <out>/<slug>.png + JSON summary.
// Winners then go through the full ingest (capture.ts + extract.ts + analyst).

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const i = process.argv.indexOf("--urls");
const urls = i >= 0 ? process.argv[i + 1].split(",").filter(Boolean) : [];
const oi = process.argv.indexOf("--out");
const outDir = oi >= 0 ? process.argv[oi + 1] : "primitives/hunts/latest";
if (!urls.length) {
  console.error("Usage: node scripts/hunt.ts --urls <url1,url2,...> [--out <dir>]");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const results: { url: string; file?: string; error?: string }[] = [];
// modest parallelism: 4 pages at a time
const queue = [...urls];
async function worker() {
  while (queue.length) {
    const url = queue.shift()!;
    const slug = url.replace(/https?:\/\//, "").replace(/[^a-z0-9.-]/gi, "_").slice(0, 60);
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
      await page.waitForTimeout(1200);
      const file = join(outDir, `${slug}.png`);
      await page.screenshot({ path: file });
      results.push({ url, file });
    } catch (err) {
      results.push({ url, error: String(err).slice(0, 120) });
    } finally {
      await page.close();
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
console.log(JSON.stringify({ ok: true, captured: results.filter((r) => r.file).length, total: urls.length, results }));
