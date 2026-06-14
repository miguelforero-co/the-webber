# Imagery tiers — what kind of image goes where

Promoted from Miguel's harness feedback (2026-06-11, post-cifra/lukas review). Every project's direction.md picks deliberately from this menu; a site that only uses one tier is usually underdressed.

## Tier 1 — SVG icons & marks
UI icons, patterns: hand-written SVG, stroke/corner/grid language specified in BRAND.md.
**Logos/isotypes (REVISED — cafe-la-pepita retro, Miguel: "sus logos con SVG son muy feos"):** Claude does NOT draw brand marks directly in SVG. Workflow: generate the mark with `openai/gpt-image-2` (flat, single-color, on white, vector-style prompt per brand-prompting.md) → vectorize via tracing (`vtracer` / `potrace` locally, or a fal vectorize endpoint — verify slug at first use and log it here) → clean the traced SVG by hand (reduce nodes, snap to grid, single fill). Simple GEOMETRIC icons (lines, basic shapes) may still be hand-written; anything with organic curves or letterform fusion goes through generate-then-trace.

## Tier 2 — Spot illustrations as iconography (TRANSPARENT, no backgrounds)
Small illustrated pieces (60-200px) used like icons: feature spots, empty states, list markers. Generated per style.json on a FLAT solid background → background removed → transparent PNG.
**Transparency pipeline (gpt-image-1.5 unavailable on this fal account):** generate with `fal-ai/flux/dev` or `openai/gpt-image-2` on a flat #00FF00-style key color or plain white → remove background with a fal endpoint (verify slug at first use via FAL_AI_GET_MODELS; known candidates: `fal-ai/birefnet`, `fal-ai/bria/background/remove`, `fal-ai/imageutils/rembg`; fallback: `fal-ai/nano-banana-2/edit` with an instruction to isolate the subject on transparency). Log which endpoint worked in this file.

## Tier 3 — Product shots
Physical products (packaging, devices, merch) photographed: `openai/gpt-image-2` medium, brand text rendered IN the image. Consistent studio/light language across the set, specified like a photo brief (lens feel, surface, shadows).
**REVISED (cafe-la-pepita retro):** (a) prompts derive from a multimodal BREAKDOWN of award-winning category references (Dieline/BP&O) — generic prompts produce information-poor packs; (b) the first approved render is the CANONICAL anchor — all other shots in the set are image-to-image on that anchor (text-only re-description drifts the design); (c) sets are DRESSED (props as tokens: beans, fruit, textiles). Owner: `.claude/agents/product-photographer.md`. Full law: library/patterns/product-photography.md.

## Tier 4 — Product UI imagery
Dashboards/app screens. Two grades: (a) HTML-built mock in-page (cifra pattern — crisp, responsive, free), (b) **rich composed product scenes** — the HTML mock screenshot composited or a gpt-image-2 render of the device-in-context when the scene needs atmosphere. Prefer (a) for the fold, (b) for secondary storytelling.

## Tier 5 — Hero scenes / plates
Full-bleed photography or illustration plates (taller-vega, morena hillside). The protagonist tier — only when the direction says imagery leads.

## Image-as-input (i2i) for consistency — applies across ALL tiers (Miguel, 2026-06-12)
Generation accepts **reference images as input alongside the prompt**, not just text. Use it whenever an asset must stay faithful to something that already exists:
- **Brand-application mockups**: pass the actual finished logo/wordmark PNG as input + a prompt like "this logo embroidered on a charcoal t-shirt, studio light" → the mark stays correct instead of being re-hallucinated. Same for signage, laptop stickers, business cards, packaging, office walls.
- **Set consistency**: the canonical-anchor rule (Tier 3) is one case of this — every later shot is i2i on the first approved render.
- **Style lock**: feed an approved style frame as input to keep a series on-model.
Endpoints that take image input: `openai/gpt-image-2` (edit/reference), `fal-ai/nano-banana-2/edit`, flux i2i/redux variants — verify the exact input-field name at first use and log it. **Lean on this heavily for the brand phase**: once the wordmark/isotype is locked, all applications (apparel, environment, product surfaces) should be i2i on the real mark, never text-only re-renders.

## fal schema notes (verified 2026-06-12 — saves a 422 round-trip)
`openai/gpt-image-2` via fal queue: `image_size` is an ENUM — `square_hd · square · portrait_4_3 · portrait_16_9 · landscape_4_3 · landscape_16_9 · auto` (never "1024x1024") · `quality`: low/medium/high · async queue always; results fetched with the same model_id + request_id.

## Shared illustration LANGUAGE across the set (Miguel, 2026-06-12 — criteria refs)
A site's imagery must read as ONE family even when it spans many sections. Miguel's liked examples:
- **orchid blog** — every article card carries an image, all in the same beautiful style; the *consistency* is what reads as quality.
- **arcade** — a bento of product images treated as **extracted UI elements** in one consistent style (UI fragments as imagery).
- **runlayer** — a per-section illustration system: the "tools" section, the "enterprise-grade security" section etc. EACH has its own illustration treatment, but ALL share one visual language (line weight, palette, perspective, grain).
Principle: **per-section variety is allowed, but the whole set shares a defined language** (one style.json governs stroke/palette/perspective/finish). This is the POSITIVE inverse of the slop-tell "recurrence of the same resource = lack of criterion": consistency-of-language ≠ repetition-of-asset. The illustration phase declares this language once; critique checks every section's imagery against it.

## Deployment rule
direction.md's Imagery section MUST name which tiers the project uses and why. Critique checks delivered imagery against the declared tiers.

## UI-vignette over grainy living gradient (Miguel's illustration language, criteria 2026-06-12)
His references (ronda 3): a floating white UI card (mini dashboard, cursor, rounded corners) with an
agent-chip caption pill ("Let me pull up…"), sitting on a GRAINY animated gradient ground; and the
photo-chip-over-card persona/testimonial treatment (taito). His pipeline, verbatim: "leer la referencia →
extraer el prompt → promptear → extraer el fondo → ponerla sobre un shader de gradiente sobre un fondo
de color." Implementation notes (criteria): the vignette UI is often CRISPER built in code (HTML/CSS card +
cursor + chip) placed over a `.illo-ground` (iridescent radial stack + feTurbulence grain + slow drift);
generation is for organic/photographic elements, then background-removed and composited on the same ground.
Testimonials: circular photo chip overlapping a quiet card with name + role + company, never a bare quote.
