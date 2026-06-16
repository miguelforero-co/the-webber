# Imagery tiers — what kind of image goes where

Promoted from Miguel's harness feedback. Every project's direction.md picks deliberately from this menu; a site that only uses one tier is usually underdressed.

## Tier 1 — SVG icons & marks
UI icons, patterns: hand-written SVG, stroke/corner/grid language specified in BRAND.md.
**Logos/isotypes (Miguel: "sus logos con SVG son muy feos"):** Claude does NOT draw brand marks directly in SVG. Workflow: generate the mark with `openai/gpt-image-2` (flat, single-color, on white, vector-style prompt per brand-prompting.md) → vectorize via tracing (`vtracer` / `potrace` locally, or a fal vectorize endpoint — verify slug at first use and log it here) → clean the traced SVG by hand (reduce nodes, snap to grid, single fill). Simple GEOMETRIC icons (lines, basic shapes) may still be hand-written; anything with organic curves or letterform fusion goes through generate-then-trace.

## Tier 2 — Spot illustrations as iconography (TRANSPARENT, no backgrounds)
Small illustrated pieces (60-200px) used like icons: feature spots, empty states, list markers. Generated per style.json on a FLAT solid background → background removed → transparent PNG.
**Transparency pipeline (gpt-image-1.5 unavailable on this fal account):** generate with `fal-ai/flux/dev` or `openai/gpt-image-2` on a flat plain/cream background → remove background with a fal endpoint. **Verified route:** `fal-ai/birefnet` via Composio `FAL_AI_RUN_MODEL_SYNC`, input `{"image_url": "<src>"}`, returns the cut-out PNG at `data.image.url` — clean, reliable on flat-ground character art. (Other candidates: `fal-ai/bria/background/remove`, `fal-ai/imageutils/rembg`; i2i fallback `fal-ai/nano-banana-2/edit`.)
**Generation quality notes:** `fal-ai/flux/dev` at ~30 steps renders SOFT — bump `num_inference_steps` (or use a sharper model) for crisp marks/hero plates. For CAST/SET consistency, prefer i2i (`fal-ai/nano-banana-2/edit`) anchored on an approved first render over re-prompting; a detailed shape-language codec in the prompt gets families close but i2i locks them.

**Nano Banana Pro is the text+consistency route when gpt-image-2 is unavailable.** The routing "text/brand → gpt-image-2" assumes `OPENAI_API_KEY`; on the fal-only setup that key is often absent and fal has no gpt-image endpoint. The connected fal account exposes **Nano Banana 2**, and **`GEMINI_GENERATE_IMAGE` (`model:"gemini-3-pro-image-preview"` = Nano Banana Pro) runs with NO auth via Composio** — text-capable, `image_size` 1K/2K/4K, `aspect_ratio` enum, up to 14 reference images for character/style consistency. One run produced the isotype, a 4-character cast lineup (one image, all consistent), a hero landscape plate, and a warm team photo — single-shot, clean. Returns an expiring `data.image.s3url` → **curl it down immediately** to project assets. Preference when gpt-image-2 is down: Nano Banana Pro for brand/text/photo/consistency · flux/dev for decorative no-text · nano-banana-2/edit for i2i locks.
- **Soft oval shadow gotcha:** Nano Banana adds a grey oval ground-shadow by default; for a flat `style.json` wanting pill-in-body-tint, say so explicitly or accept it (reads OK + uniform) — a consistency-critique note, not a tell.

**Local transparency cut when birefnet-via-Composio upload is awkward:** `FAL_AI_UPLOAD_FILE` wants an `s3key` from a prior Composio download, not a local path, so cutting a LOCAL generation through birefnet needs an upload dance. For art on a FLAT solid ground, a pure-PIL **edge flood-fill color-key** is faster: `ImageDraw.floodfill` from many border seeds (`thresh~60`; thick outlines seal each figure so the fill cannot leak in), map the sentinel colour to alpha, then slice a multi-character lineup into cutouts by fixed width-fraction bands + per-band `getbbox()` trim. No numpy. Birefnet for photographic/complex grounds; PIL flood-fill for flat illustration.

## Tier 3 — Product shots
Physical products (packaging, devices, merch) photographed: `openai/gpt-image-2` medium, brand text rendered IN the image. Consistent studio/light language across the set, specified like a photo brief (lens feel, surface, shadows).
**Product-shot rules:** (a) prompts derive from a multimodal BREAKDOWN of award-winning category references (Dieline/BP&O) — generic prompts produce information-poor packs; (b) the first approved render is the CANONICAL anchor — all other shots in the set are image-to-image on that anchor (text-only re-description drifts the design); (c) sets are DRESSED (props as tokens: beans, fruit, textiles). Owner: `.claude/agents/product-photographer.md`. Full law: primitives/patterns/product-photography.md.

## Tier 4 — Product UI imagery
Dashboards/app screens. Two grades: (a) HTML-built mock in-page (crisp, responsive, free), (b) **rich composed product scenes** — the HTML mock screenshot composited or a gpt-image-2 render of the device-in-context when the scene needs atmosphere. Prefer (a) for the fold, (b) for secondary storytelling.

## Tier 5 — Hero scenes / plates
Full-bleed photography or illustration plates (taller-vega, morena hillside). The protagonist tier — only when the direction says imagery leads.

## Image-as-input (i2i) for consistency — applies across ALL tiers (Miguel)
Generation accepts **reference images as input alongside the prompt**, not just text. Use it whenever an asset must stay faithful to something that already exists:
- **Brand-application mockups**: pass the actual finished logo/wordmark PNG as input + a prompt like "this logo embroidered on a charcoal t-shirt, studio light" → the mark stays correct instead of being re-hallucinated. Same for signage, laptop stickers, business cards, packaging, office walls.
- **Set consistency**: the canonical-anchor rule (Tier 3) is one case of this — every later shot is i2i on the first approved render.
- **Style lock**: feed an approved style frame as input to keep a series on-model.
Endpoints that take image input: `openai/gpt-image-2` (edit/reference), `fal-ai/nano-banana-2/edit`, flux i2i/redux variants — verify the exact input-field name at first use and log it. **Lean on this heavily for the brand phase**: once the wordmark/isotype is locked, all applications (apparel, environment, product surfaces) should be i2i on the real mark, never text-only re-renders.

## fal schema notes (saves a 422 round-trip)
`openai/gpt-image-2` via fal queue: `image_size` is an ENUM — `square_hd · square · portrait_4_3 · portrait_16_9 · landscape_4_3 · landscape_16_9 · auto` (never "1024x1024") · `quality`: low/medium/high · async queue always; results fetched with the same model_id + request_id.

## Shared illustration LANGUAGE across the set (HOW — neutral principle)
A site's imagery must read as ONE family even when it spans many sections. **Principle: per-section variety is allowed, but the whole set shares a defined language** — one `style.json` governs stroke/palette/perspective/finish. This is the POSITIVE inverse of the slop-tell "recurrence of the same resource = lack of criterion": consistency-of-language ≠ repetition-of-asset. The illustration phase declares the language once (stolen FRESH from this project's bench, never carried over); critique checks every section's imagery against it.

Generic composite pipeline (when an organic/photographic element sits on a designed ground): read the bench reference → extract its prompt via multimodal breakdown → generate → background-remove → composite on a code-built ground (e.g. a gradient/shader stack). Prefer building crisp UI/cards in code; reserve generation for the organic/photographic layer.

## Deployment rule
direction.md's Imagery section MUST name which tiers the project uses and why. Critique checks delivered imagery against the declared tiers.
