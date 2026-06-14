// Mechanical checks for the critique phase (pass C).
// Usage: node scripts/mech-check.mjs --url <url>
// Reports: horizontal overflow at 320px, console errors, images without alt, link hrefs.

import { chromium } from "playwright";

const i = process.argv.indexOf("--url");
const url = i >= 0 ? process.argv[i + 1] : null;
if (!url) {
  console.error("Usage: node scripts/mech-check.mjs --url <url>");
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 320, height: 700 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
const result = await page.evaluate(() => ({
  overflow320: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  imagesWithoutAlt: [...document.images].filter((im) => !im.alt).length,
  links: [...document.querySelectorAll("a")].map((a) => a.getAttribute("href")),
}));
console.log(JSON.stringify({ ...result, consoleErrors: errors }));
await browser.close();
