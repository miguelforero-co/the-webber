---
project: cafe-la-pepita
phase: brand
date: 2026-06-11
direction: "C — Territorio (documentary-monumental)"
checkpoint: folds into Checkpoint 2
status: kit drafted; packaging generation deferred (no FAL/COMPOSIO key in session — prompts delivered ready-to-run)
---

# BRAND KIT — Café La Pepita

> A coffee that behaves like a documented place. The brand is not a label on a bag; it is the
> field record of a single finca at 1.800 m in San Gil, Santander. Type is monumental and proud,
> the mark is the initial fused with the seed, gold is rare and earns authority by scarcity, and
> two deep grounds — altitude-blue and roast-brown — carry the whole-bean / ground variant logic.
> Premium through documentary authority, never through luxury cosmetics (Direction C).

Every value below traces to an analyzed reference or a named editorial source. Steals are named per element. Anti-convergence checked against `library/decisions-log.md`.

---

## 1. Wordmark direction

The wordmark is **set type**, not a drawn logo — Direction C's authority comes from a monumental face used with discipline, not from a bespoke flourish (Madre's lesson: highway-sign type-as-structure beats prestige calligraphy; To'ak's lesson: large + quiet, never loud). The isotype (§2) carries the bespoke idea; the wordmark stays a confident, almost institutional typesetting.

Set as: **CAFÉ LA PEPITA** — two registers. "LA PEPITA" is the monumental territorial declaration (hero, pack face); "CAFÉ" rides above it as a small tracked label (the category, museum-caption register). The accent on É is kept and respected — it is Spanish, and the diacritic is part of the document.

### Three options (senior picks one at Checkpoint 2)

**Option A — "Censo" (recommended). A grotesque, never a serif.** Set "LA PEPITA" in **PP Right Grotesk** (Pangram Pangram) — a width-axis grotesque family whose "Spatial / Wide" widths give the monument and whose "Compact" carries the captions. One European grotesque family does the whole job.
- **Display:** PP Right Grotesk — "Spatial Tall" or "Wide Medium", ALL CAPS, weight 500, tracking -0.01em (do NOT over-track; Miguel's rule). Set "LA PEPITA" near viewport height.
- **Caption/label:** PP Right Grotesk "Compact" or the workhorse below, ALL CAPS, 12–14px, tracking +0.18em for "CAFÉ", "EN GRANO / MOLIDO", sizes.
- **Workhorse (body, UI, prices):** **Söhne** (Klim) — quiet Swiss-grotesque workhorse; OR free fallback **Geist** (Vercel) if Söhne licensing is out of scope.
- **Steal lineage:** Madre's mega-type-as-landscape + size/tracking-only hierarchy; To'ak's display-large-but-quiet weight discipline; Sey's letter-spacing-as-hierarchy. Right Grotesk verified via **Pangram Pangram** foundry + Typewolf "Popular this month" grotesque coverage; Söhne verified via Typewolf + Klim editorial.
- **Why it wins:** the width axis lets one family be BOTH the monument (wide/tall) and the caption (compact) — single-family monumentality, European grotesque, not US-highway (Madre's explicit warning honored).

**Option B — "Acta" (condensed-institutional).** Set "LA PEPITA" in **GT America Condensed** (Grilli Type) Bold, ALL CAPS — a condensed grotesque with Swiss-grid discipline, the "newspaper masthead at altitude" read.
- **Display:** GT America Condensed Bold, ALL CAPS, tracking 0, "LA PEPITA" as a dense vertical-feeling block.
- **Workhorse:** GT America (normal width) Regular/Medium for body and UI — one superfamily, condensed↔normal contrast.
- **Steal lineage:** Devoción's condensed ALL-CAPS weight-400 urgency-authority on dark imagery + LydiaBoldCondensed masthead read; Madre's documentary register. GT America verified via Typewolf "most popular fonts" + Grilli Type editorial.
- **Trade-off:** more journalistic, slightly less monumental-calm than A. Strong if the senior wants the "field dispatch / newsprint" edge over the "stone inscription" calm.

**Option C — "Mojón" (the boundary stone).** Set "LA PEPITA" in **PP Monument Extended** (Pangram Pangram) — an ultra-wide grotesque, the literal "monument" register: extended and short, reading as carved into a boundary marker.
- **Display:** PP Monument Extended Bold (or Black), ALL CAPS, tracking 0, two stacked lines "LA / PEPITA" — wide, low, planted.
- **Workhorse:** **PP Neue Montreal** Regular/Medium (same foundry, neutral grotesque) for body/UI.
- **Steal lineage:** Madre's territorial-declaration scale + To'ak's vast-empty-statement framing; the extended width = "monument" made literal. Monument Extended verified via Pangram Pangram + Typewolf coverage (heavily used in award sites 2024–2026 — verify current saturation before locking, per Miguel's recency test).
- **Trade-off:** Monument Extended is approaching saturation in the award-site circuit; if the senior's recency check flags it, fall back to A.

**Anti-convergence:** none of these reuse a banned display (Switzer, Bricolage, General Sans, Silkscreen) or a prior-project display (no overlap with taller-vega/cafe-morena/cifra/lukas rows). Inter/Helvetica/Space Grotesk avoided per LAW.

### Wordmark lockup (applies to whichever face wins)

```
CAFÉ                ← caption, tracked +0.18em, ~0.18× the LA PEPITA cap-height
LA PEPITA           ← monument, the declaration
```
- Isotype (§2) sits LEFT of the lockup at cap-height of "LA PEPITA" with one cap-width of air, OR stacked above-centre on the pack face.
- Never set "Café La Pepita" as one timid sentence-case line — that throws away the monument.
- The É accent is always present and correctly placed. Never "CAFE".

---

## 2. Isotype  →  `isotype.svg` (hand-drawn, final SVG)

**Concept — one idea:** a geometric monogram **P** whose bowl IS *la pepita* (the coffee seed). The seed's single true feature — its longitudinal furrow — is reinterpreted as a clean straight vertical SLIT through the bowl, NOT the curved decorative bean-crease (HARD-BANNED cliché). The stem of the P and the slit share the vertical-axis logic, so the **initial and the seed read as the same construction**. "Abstracción de la inicial, muy vectorial, muy plano" (Miguel's law) — flat, single-colour, solid fill.

- **Construction:** 200-unit grid. Stem x46–66 (w20), y30–170. Bowl outer r42 / inner r22 joined at top. Furrow slit x98–110 (w12), y38–106, vertical (the dominant seed read). Even-odd fill.
- **Colour:** solid gold `#C9962F` on dark, OR solid `#0E2A3B` on parchment. Single colour always — never two-tone, never gradient.
- **Steal lineage:** Sagi Haviv (minimal mark, strong silhouette, negative space carries the idea); Madre (type/shape-as-structure, zero ornament). Verified to read as both P and seed at 120px and 20px (rendered, `/tmp/bs2`).
- **Clear space:** one stem-width (20 units) on all sides. **Min size:** 16px. Below that the slit closes — use the wordmark caption alone.
- **Do NOT:** add a coffee-cherry red dot, a steam curl, a leaf, an outline ring, or render the furrow as a curve. Any of these = the banned cliché.

---

## 3. Icon system  →  `icons/*.svg` (10 hand-drawn)

The site educates by SHOWING (brief gate: no coffee-theory paragraphs). These attribute icons + the configurator's bean/ground pair are the educational devices.

### Spec
- **Grid:** 24×24 viewBox, 2px safe padding (live area 20×20).
- **Stroke:** 1.6px, `fill="none"` (except the few intentional solid accents below). **No round caps** — `stroke-linecap="square"`, `stroke-linejoin="miter"`. The miter/square language is the documentary-precision tell that separates this from cute rounded icon sets (Madre material precision; To'ak specimen register).
- **Corner language:** angular, surveyor's-drawing geometry. Curves only where botanically/physically true (seed ovals, drying sun, water flow).
- **Colour:** stroke `#0E2A3B` (ink-blue) on light; `#F2EAD8` on dark. Solid-fill accents (roast-level fills, particle dots) only where they encode data (roast darkness, grind particles) — semantics stay in the mark (deployment.md: data semantics stay in data).
- **Fill rule:** stroke-only by default; fill reserved for the roast-darkness scale and grind particles where fill = meaning.

### The 10 icons
| File | Reads as | Notes |
|---|---|---|
| `altitude.svg` | single peak + elevation marker tick | the 1.800 m fact |
| `varietal.svg` | branch node, paired leaves, one cherry | cultivar register |
| `hand-picked.svg` | hand reaching one cherry on a branch | selective harvest |
| `washed-process.svg` | seed in a wet-mill tank, flow lines | washed process |
| `sun-dried.svg` | sun over a raised drying bed with seed rows | patio sun-dry |
| `roast-level.svg` | three seeds, light→mid→dark fill scale | calibrated roast (fill=data) |
| `grind-bean.svg` | one intact seed with straight furrow | configurator: WHOLE BEAN (echoes isotype) |
| `grind-ground.svg` | contained mound of grounds + particles | configurator: GROUND (sibling pair) |
| `single-estate.svg` | one finca house alone on a hillside | single origin |
| `shipping.svg` | sealed parcel, tape-slit echoes the seed furrow | fulfillment |

`grind-bean` / `grind-ground` are a deliberate **matched pair** — same optical weight, same construction logic — because the configurator toggles them live against the pack-colour swap.

---

## 4. Packaging system  (the load-bearing piece)

One flagship coffee. Pouch in **3 sizes** (¼ lb / ½ lb / 1 lb) × **2 grinds**, where each grind owns its own pack colour and the configurator swaps it live.

### 4.1 Grind-colour logic (the variant grammar)

| Variant | Pack field colour | Hex | Trace |
|---|---|---|---|
| **EN GRANO** (whole bean) | deep altitude-blue | `#0E2A3B` | To'ak's *cooler dark = origin/place* ground, hue-shifted from forest-green `#062114` toward Andean teal-blue (altitude, mist) — satisfies Miguel's blue instinct; the raw seed sits closest to the field |
| **MOLIDO** (ground) | deep roast-brown | `#2A1A10` | To'ak's *warmer dark = the made product* ground (`#241405` cacao family), pushed to espresso-roast — the ground product sits closest to the cup |

Both packs share: the same gold foil `#C9962F`, the same parchment text panel `#F2EAD8`, the same lockup geometry, the same isotype. **Only the field colour changes** → instant family read, instant variant read. This is To'ak's two-dark-grounds *semantic* pattern applied to a product variant instead of a page section.

> Why not a third bright colour or a cream pack: cream collides with banned warm-paper anchors and would read as a different SKU, not a variant; terracotta collides with Madre's banned temperature. Two deep grounds + one gold keep the 46:1 accent-rarity discipline (Madre) on the shelf.

### 4.2 Full palette (token family, per Miguel's structure: base + lights + darks + accent)

| Token | Hex | Role | Trace |
|---|---|---|---|
| `field-bean` | `#0E2A3B` | whole-bean pack ground; site origin/story dark sections | To'ak forest-dark → Andean blue |
| `field-ground` | `#2A1A10` | ground pack ground; commerce/footer dark | To'ak cacao-dark `#241405` |
| `parchment` | `#F2EAD8` | site canvas; pack text panel; uncoated-stock feel | Onyx `#FBFAF3` / To'ak `#fcfaf2` family, warmed (NOT banned `#F4F0E8/#F5E9D0/#FAFAF7`) |
| `parchment-2` | `#E7DBC1` | section separation, card ground | derived light |
| `gold` | `#C9962F` | isotype, foil, the ONLY action/CTA/price colour | To'ak amber `#ce8606` → harvest-gold (distinct value) |
| `gold-bright` | `#E2B254` | foil specular highlight only (in-image, never a flat fill) | To'ak specular logic |
| `ink` | `#0E2A3B` | body text on parchment (= field-bean, double-duty) | deployment.md same-token-double-duty (Chipperfield) |
| `mist` | `#9DAEB6` | secondary text, captions, hairlines on dark | derived cool-grey from field-bean |

> Correction: `gold-bright` = `#E2B254` (specular only, never a flat fill). Gradients appear ONLY as in-image foil/lighting on generated photography — never as a UI/identity gradient (slop-tell: gradients-as-identity, banned).

**Accent discipline (LAW):** gold fires on actions only — CTA, price, active configurator state, the isotype. Never a background, never decorative. 46:1 dominant-to-accent rarity (Madre); single-saturated-accent-restricted-to-action (deployment.md, Mercury/cafe-morena).

### 4.3 Pack face layout (both variants, same geometry)

```
            [ isotype, gold ]              ← top-centre, isotype on the field colour
              CAFÉ                          ← caption, parchment, tracked +0.18em
            LA PEPITA                       ← monument wordmark, parchment/gold, the declaration
   ───────────────────────────             ← thin gold rule
   SAN GIL · SANTANDER · 1.800 M            ← terroir line, mist/parchment, tracked
   [ parchment panel ↓ ]
     EN GRANO  /  MOLIDO                    ← grind, ink on parchment panel
     LAVADO · SECADO AL SOL                 ← process facts (Spanish)
     ½ LB · 226 g                           ← size/measure
```
- Pack copy is **Spanish** (site copy is Spanish; repo English). Verbatim Spanish strings provided in the generation prompts below.
- Zero border-radius on the parchment panel and any pack rule (Madre/Devoción material precision).

### 4.4 Generated imagery (T-3 packaging + T-6 hands-in-use, verbatim)

**Routing:** product shots WITH brand text → `openai/gpt-image-2`, quality `medium` (global table + brand-prompting §1.1). Four images. **Photo-brief language held constant across the set:** matte soft-touch stand-up pouch · gold foil stamp · parchment label panel · *hard directional light from upper-left* (Aesop material-texture register) · *warm neutral grade* · *subtle realistic contact shadow* · `photorealistic, studio photography quality, no CGI tells`.

> **STATUS — deferred, not skipped.** No `FAL_KEY` / `COMPOSIO_API_KEY` in this session's env, and the Composio `fal_ai` MCP toolkit is not connected (only Figma MCP present). Per global rule "API keys via env vars only," I did not hunt for or hard-code a key. The four prompts below are final and verbatim; the senior runs the block with the key set, then logs costs. Each is also restated in the agent's final report.

Run (with `FAL_KEY` exported), from repo root:

```bash
# 1 — HERO, whole-bean pack (deep altitude-blue)
node scripts/genimg.ts --type photo --quality medium \
  --name lapepita-pack-bean-hero --size 1024x1024 \
  --prompt "Photorealistic hero product shot. One premium matte soft-touch stand-up coffee pouch, deep altitude-blue body (#0E2A3B), standing upright, front-facing, slight elevation. A rectangular warm parchment label panel (#F2EAD8) sits on the lower two-thirds. Top-centre: a flat gold (#C9962F) geometric monogram mark — a letter P whose bowl is a coffee seed with a single straight vertical slit through it. Below it, small gold tracked capitals read \"CAFÉ\" then large parchment-coloured condensed capitals read \"LA PEPITA\" — verbatim, no extra characters. A thin gold rule, then small tracked capitals read \"SAN GIL · SANTANDER · 1.800 M\" — verbatim. On the parchment panel, ink-blue capitals read \"EN GRANO\" and below \"LAVADO · SECADO AL SOL\" and below \"½ LB · 226 g\" — all verbatim, perfectly legible. Gold foil stamp with specular highlight on the mark and rule. Soft-touch matte finish on the pouch body, velvety, absorbs light. Hard directional light from upper-left revealing material texture. Warm neutral grade, creamy highlights, shadows not crushed. Clean parchment-grey studio surface. Subtle realistic contact shadow beneath the pouch. Photorealistic, studio photography quality, no CGI tells. No watermarks. No other text. No other brands."

# 2 — HERO, ground pack (deep roast-brown) — restate invariants, change only colour + grind word
node scripts/genimg.ts --type photo --quality medium \
  --name lapepita-pack-ground-hero --size 1024x1024 \
  --prompt "Photorealistic hero product shot. One premium matte soft-touch stand-up coffee pouch, deep roast espresso-brown body (#2A1A10), standing upright, front-facing, slight elevation. A rectangular warm parchment label panel (#F2EAD8) on the lower two-thirds. Top-centre: a flat gold (#C9962F) geometric monogram mark — a letter P whose bowl is a coffee seed with a single straight vertical slit through it. Below it, small gold tracked capitals read \"CAFÉ\" then large parchment-coloured condensed capitals read \"LA PEPITA\" — verbatim, no extra characters. A thin gold rule, then small tracked capitals read \"SAN GIL · SANTANDER · 1.800 M\" — verbatim. On the parchment panel, ink-brown capitals read \"MOLIDO\" and below \"LAVADO · SECADO AL SOL\" and below \"½ LB · 226 g\" — all verbatim, perfectly legible. Gold foil stamp with specular highlight on the mark and rule. Soft-touch matte finish, velvety, absorbs light. Hard directional light from upper-left. Warm neutral grade. Clean parchment-grey studio surface. Subtle realistic contact shadow. Photorealistic, studio photography quality, no CGI tells. Keep lighting, angle, surface, label layout and typography identical to the blue pouch — only the body colour and the grind word change. No watermarks. No other text. No other brands."

# 3 — FAMILY lineup, three sizes together (whole-bean blue)
node scripts/genimg.ts --type photo --quality medium \
  --name lapepita-family-lineup --size 1536x1024 \
  --prompt "Photorealistic product-family photograph. Three premium matte soft-touch stand-up coffee pouches in a row on a clean parchment-grey studio surface, ascending heights left to right (small ¼ lb, medium ½ lb, large 1 lb). All three deep altitude-blue (#0E2A3B) with the same warm parchment label panel (#F2EAD8) and the same gold (#C9962F) geometric P-seed monogram mark top-centre. Parchment capitals read \"LA PEPITA\" on each — verbatim. The parchment panels read, left to right, \"¼ LB · 113 g\", \"½ LB · 226 g\", \"1 LB · 454 g\" with \"EN GRANO\" above each — all verbatim, legible. Gold foil with specular highlight. Soft-touch matte finish. Hard directional light from upper-left, consistent across all three. Warm neutral grade. Subtle realistic contact shadows under each pouch. Front-facing, slight elevation. Photorealistic, studio photography quality, no CGI tells. No watermarks. No other text. No other brands."

# 4 — IN-USE with HANDS (Miguel loves humans) — T-6
node scripts/genimg.ts --type photo --quality medium \
  --name lapepita-hands-pour --size 1024x1536 \
  --prompt "Editorial lifestyle photograph. Warm-toned hands, relaxed natural grip, fingers gently curved, holding and tilting a deep altitude-blue (#0E2A3B) matte soft-touch coffee pouch, pouring whole coffee beans into a small ceramic dish at the lower frame. Skin texture visible, no retouching tells. The gold (#C9962F) P-seed monogram and parchment label panel with capitals \"LA PEPITA\" stay visible and legible on the pouch — verbatim, product mark not obscured by fingers. 50mm lifestyle lens look, mid-shot. Hard directional light from upper-left, Aesop material-texture register. Warm neutral grade, creamy highlights, shadows not crushed. Warm wooden surface, a few loose coffee beans scattered, slightly out of focus. Negative space upper-right for copy. Subtle realistic contact shadow. Photorealistic, commercial photography quality, no CGI tells. No watermarks. No other text. No other brands."
```

After running, append to `assets/generated/cost-log.jsonl` (one line each), e.g.:
```json
{"date":"2026-06-11","project":"cafe-la-pepita","model":"openai/gpt-image-2","quality":"medium","asset":"lapepita-pack-bean-hero","est_usd":0.042,"via":"fal genimg.ts"}
```
Move the four PNGs from `assets/generated/` to `projects/cafe-la-pepita/brand/packaging/`. Est. total: **4 × ~$0.042 = ~$0.17** at medium.

---

## 5. Brand world — how it behaves

### Type ↔ mark ↔ colour ↔ icon, together
- **The monument speaks, the mark signs, the icons annotate.** "LA PEPITA" at viewport scale is the declaration; the isotype is the seal/signature beside or above it; the icons are the marginalia (attributes, configurator) — never the headline.
- **One accent, one job.** Gold = isotype + foil + every action (CTA / price / active variant) and nothing else. If gold appears and it isn't actionable or the mark, it's wrong.
- **Two grounds = two grinds.** Blue is the bean / origin; brown is the ground / cup. The page can borrow the same semantics: origin & story chapters on `field-bean` blue dark; commerce & footer on `field-ground` brown dark; everything else on parchment.
- **Photography carries the warmth** the documentary type withholds (bench risk: coldness vs. legado-familiar warmth). Hands, beans, finca, hard side-light, warm grade. The type stays austere precisely because the imagery is warm.
- **Everything is a record.** Facts as numbers (1.800 M, 226 g, LAVADO), third-person museum-label voice, tracked caption capitals. No adjectives where a number will do (Devoción/Madre).

### Do
- Set "LA PEPITA" big, austere, ALL CAPS, in the chosen monumental grotesque; let it be the hero graphic over finca photography (Onyx wordmark-as-illustration).
- Keep the É. Keep the terroir line "SAN GIL · SANTANDER · 1.800 M".
- Swap ONLY the field colour between grinds; keep mark, panel, foil, layout identical.
- Use the isotype as a seal: footer colophon, pack top, favicon, loading state.
- Zero / near-zero border-radius on pack panels, rules, and configurator chips (material precision).
- Hold gold to action + mark; hold the icon stroke to 1.6px miter/square throughout.

### Don't
- ❌ No drawn flourish wordmark, no script, no serif "heritage" logo — Direction C is grotesque-monumental, not boutique-calligraphic.
- ❌ No coffee-bean-with-curved-crease, no steam curl, no swirl, no cherry-red dot on the mark, no leaf — banned clichés.
- ❌ No gold backgrounds, no gold as decoration, no second accent colour. No gradient as identity (in-image foil/light only).
- ❌ No banned faces (Inter, Helvetica, Space Grotesk) and no reuse of another project's display without written justification.
- ❌ No cream/terracotta third pack colour — it breaks the variant read and collides with banned anchors.
- ❌ No emojis, ever. No round-cap "friendly" icons. No icon from an image model — SVG by hand only.
- ❌ No coffee-theory paragraph to justify price — show it (brief gate).

---

## 6. Files in this kit

- `brand/BRAND.md` — this document
- `brand/isotype.svg` — final hand-drawn isotype (P = seed, furrow slit)
- `brand/icons/altitude.svg · varietal.svg · hand-picked.svg · washed-process.svg · sun-dried.svg · roast-level.svg · grind-bean.svg · grind-ground.svg · single-estate.svg · shipping.svg` — 10 hand-drawn
- `brand/packaging/` — target dir for 4 generated shots (run §4.4 with a key set)

## 7. Open decisions for the senior (Checkpoint 2)
1. **Wordmark option A / B / C** — recommend **A (PP Right Grotesk + Söhne/Geist)**; run a current-saturation recency check on Right Grotesk and Monument Extended before locking (Miguel's recency test).
2. **Söhne (licensed) vs Geist (free)** as workhorse.
3. Confirm grind-colour pair (blue bean / brown ground) before the configurator UI is built — the PDP depends on it.
4. Run the four generation prompts once a key is available; review pack-text fidelity (gpt-image-2 text is good but verify the É and "1.800 M").
