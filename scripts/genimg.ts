/**
 * genimg.ts — unified image generation script for The Webber.
 * Routing table (owner law in CLAUDE.md + criterion.md):
 *   --type illustration  → Flux via fal.ai (FAL_KEY)
 *   --type photo         → gpt-image-2 via OpenAI (OPENAI_API_KEY)
 *   --type transparent   → gpt-image-1.5 via OpenAI (OPENAI_API_KEY)
 *   --type placeholder   → writes an SVG stub ($0, no API call)
 *
 * Usage:
 *   node scripts/genimg.ts --type photo --prompt "..." --name my-asset [--quality medium] [--size 1024x1024] [--n 1]
 *
 * Outputs to: $PROJECT/brand/assets/generated/<name>-<n>.png (or .svg for placeholder)
 * Costs logged to: $PROJECT/brand/assets/generated/cost-log.jsonl
 * $PROJECT defaults to ../webber-projects/gin-premium — override with --project <path>
 *
 * API keys (from env, never in code):
 *   FAL_KEY           — fal.ai (illustration/flux)
 *   OPENAI_API_KEY    — OpenAI (photo/transparent)
 */

import { mkdirSync, writeFileSync, appendFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const get = (flag: string): string | undefined => {
  const i = args.indexOf(`--${flag}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const type    = get("type");
const prompt  = get("prompt");
const name    = get("name") ?? "asset";
const quality = get("quality") ?? "medium";
const size    = get("size") ?? "1024x1024";
const nStr    = get("n") ?? "1";
const n       = parseInt(nStr, 10);
const project = get("project")
  ? resolve(get("project")!)
  : resolve("../webber-projects/gin-premium");

if (!type) { console.error("--type required (illustration|photo|transparent|placeholder)"); process.exit(1); }
if (!prompt && type !== "placeholder") { console.error("--prompt required"); process.exit(1); }

const outDir = join(project, "brand", "assets", "generated");
mkdirSync(outDir, { recursive: true });

const costLog = join(outDir, "cost-log.jsonl");

function logCost(entry: Record<string, unknown>) {
  appendFileSync(costLog, JSON.stringify({ ts: new Date().toISOString(), ...entry }) + "\n");
}

// ── PLACEHOLDER (SVG, $0) ──────────────────────────────────────────────────
if (type === "placeholder") {
  const [w, h] = size.split("x").map(Number);
  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${w}" height="${h}" fill="#0E0E0E"/>
  <text x="${w/2}" y="${h/2 - 8}" font-family="monospace" font-size="14" fill="#444" text-anchor="middle">[ placeholder ]</text>
  <text x="${w/2}" y="${h/2 + 12}" font-family="monospace" font-size="11" fill="#333" text-anchor="middle">${name} · ${w}×${h}</text>
</svg>`;
  const outPath = join(outDir, `${name}.svg`);
  writeFileSync(outPath, svg);
  console.log(JSON.stringify({ ok: true, type: "placeholder", path: outPath, cost_usd: 0 }));
  process.exit(0);
}

// ── FLUX VIA FAL.AI (illustration) ────────────────────────────────────────
if (type === "illustration") {
  const FAL_KEY = process.env.FAL_KEY;
  if (!FAL_KEY) { console.error("FAL_KEY not set in environment"); process.exit(1); }

  const modelId = quality === "low" ? "fal-ai/flux/schnell" : "fal-ai/flux/dev";
  const [width, height] = size.split("x").map(Number);
  const steps = quality === "low" ? 4 : quality === "medium" ? 28 : 50;

  console.error(`[genimg] Submitting to fal.ai queue: ${modelId}`);
  const submitRes = await fetch(`https://queue.fal.run/${modelId}`, {
    method: "POST",
    headers: { "Authorization": `Key ${FAL_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, image_size: { width, height }, num_inference_steps: steps, num_images: n }),
  });
  if (!submitRes.ok) {
    const err = await submitRes.text();
    console.error("[genimg] fal.ai submit error:", err);
    process.exit(1);
  }
  const { request_id } = await submitRes.json() as { request_id: string };
  console.error(`[genimg] Queued: ${request_id}`);

  // Poll status
  let result: { images: { url: string }[] } | null = null;
  for (let attempt = 0; attempt < 120; attempt++) {
    await new Promise(r => setTimeout(r, 2000));
    const statusRes = await fetch(`https://queue.fal.run/${modelId}/requests/${request_id}/status`, {
      headers: { "Authorization": `Key ${FAL_KEY}` },
    });
    const status = await statusRes.json() as { status: string };
    console.error(`[genimg] Status: ${status.status}`);
    if (status.status === "COMPLETED") {
      const resultRes = await fetch(`https://queue.fal.run/${modelId}/requests/${request_id}`, {
        headers: { "Authorization": `Key ${FAL_KEY}` },
      });
      result = await resultRes.json() as { images: { url: string }[] };
      break;
    }
    if (status.status === "FAILED") { console.error("[genimg] Job failed"); process.exit(1); }
  }
  if (!result) { console.error("[genimg] Timed out waiting for result"); process.exit(1); }

  // Download images
  const paths: string[] = [];
  for (let i = 0; i < result.images.length; i++) {
    const imgRes = await fetch(result.images[i].url);
    const buf = Buffer.from(await imgRes.arrayBuffer());
    const outPath = join(outDir, `${name}-${i + 1}.png`);
    writeFileSync(outPath, buf);
    paths.push(outPath);
    console.error(`[genimg] Saved: ${outPath}`);
  }

  const cost_est = quality === "low" ? 0.003 * n : quality === "medium" ? 0.007 * n : 0.012 * n;
  logCost({ type: "illustration", model: modelId, name, n, quality, cost_est_usd: cost_est, paths });
  console.log(JSON.stringify({ ok: true, type: "illustration", model: modelId, paths, cost_est_usd: cost_est }));
  process.exit(0);
}

// ── GPT-IMAGE-2 / GPT-IMAGE-1.5 (photo + transparent) ─────────────────────
if (type === "photo" || type === "transparent") {
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  if (!OPENAI_API_KEY) {
    console.error("OPENAI_API_KEY not set in environment");
    console.error("Set it with: export OPENAI_API_KEY=sk-...");
    process.exit(1);
  }

  const model   = type === "transparent" ? "gpt-image-1" : "gpt-image-2";
  const qualMap: Record<string, string> = { low: "low", medium: "medium", high: "high" };
  const q = qualMap[quality] ?? "medium";

  // gpt-image-2 size options: 1024x1024, 1024x1536, 1536x1024, auto
  // map --size aliases
  const sizeMap: Record<string, string> = {
    "1024x1024":      "1024x1024",
    "portrait_4_3":   "1024x1536",
    "landscape_4_3":  "1536x1024",
    "square_hd":      "1024x1024",
    "1024x1536":      "1024x1536",
    "1536x1024":      "1536x1024",
  };
  const imgSize = sizeMap[size] ?? "1024x1024";

  // transparent requires output_format png + background transparent
  const body: Record<string, unknown> = {
    model,
    prompt,
    n,
    size: imgSize,
    quality: q,
    output_format: "png",
    ...(type === "transparent" ? { background: "transparent" } : {}),
  };

  console.error(`[genimg] Calling OpenAI ${model} (${q}, ${imgSize}, n=${n})…`);
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("[genimg] OpenAI error:", err);
    process.exit(1);
  }

  const data = await res.json() as { data: { url?: string; b64_json?: string }[] };
  const paths: string[] = [];

  for (let i = 0; i < data.data.length; i++) {
    const item = data.data[i];
    const outPath = join(outDir, `${name}-${i + 1}.png`);
    if (item.b64_json) {
      writeFileSync(outPath, Buffer.from(item.b64_json, "base64"));
    } else if (item.url) {
      const imgRes = await fetch(item.url);
      writeFileSync(outPath, Buffer.from(await imgRes.arrayBuffer()));
    }
    paths.push(outPath);
    console.error(`[genimg] Saved: ${outPath}`);
  }

  // Cost estimates (approximate, verify at https://openai.com/api/pricing)
  const costTable: Record<string, Record<string, number>> = {
    "gpt-image-2":   { low: 0.02, medium: 0.07, high: 0.19 },
    "gpt-image-1":   { low: 0.02, medium: 0.07, high: 0.19 },
  };
  const cost_est = (costTable[model]?.[q] ?? 0.07) * n;
  logCost({ type, model, name, n, quality: q, size: imgSize, cost_est_usd: cost_est, paths });
  console.log(JSON.stringify({ ok: true, type, model, paths, cost_est_usd: cost_est }));
  process.exit(0);
}

console.error(`Unknown --type: ${type}. Use: illustration | photo | transparent | placeholder`);
process.exit(1);
