# Brand Prompting Reference
**For The Studio — brand-designer and illustrator agents**
*~18 sources synthesized. Includes the owner correction on the brand-guide workflow.*

---

## 0. Brand identity workflow — OWNER LAW

**The wrong approach (DO NOT DO):** build individual constrained prompts per mark element ("flat design", "stroke only", "no gradients"). This produces SVG-like outputs — the model reads the constraints as instructions to draw geometric primitives, not real brand work.

**The correct approach:** give the model the FULL BRIEF and ask for a brand guide with many options. ONE call → complete brand guide sheet with multiple wordmarks, marks, and identity system elements. Let the model do the creative lifting.

**Approved models for brand identity:**
- `openai/gpt-image-2` — primary (requires OPENAI_API_KEY direct; NOT via fal.ai proxy which blocks spirits/alcohol content non-deterministically)
- Nano Banana (fal-ai/nano-banana-2 or gemini-3-pro-image-preview) — fallback when gpt-image-2 unavailable
- Other models ONLY for non-brand assets: video, 3D, motion — NOT for brand identity

**The brand guide prompt pattern:**
```
Brand identity guide for [BRAND NAME], [one-line premise]. 
Show [N] wordmark options and [N] logo mark options as a complete brand board.
[key visual direction: style, mood, references]
[color palette with hex values]
[typography vibe]
Include marks on both dark and light backgrounds.
```

One call returns a board. Owner reviews and picks. No construction of individual prompts per mark variant.

---

---

## Table of Contents

1. [Universal Rules for Brand-Grade AI Generation](#1-universal-rules)
2. [Logo & Isotype Generation](#2-logo--isotype-generation)
3. [Brand Board & Moodboard Generation](#3-brand-board--moodboard-generation)
4. [Packaging Mockups with Rendered Text](#4-packaging-mockups-with-rendered-text)
5. [Character & Mascot Consistency](#5-character--mascot-consistency)
6. [Photography-in-Use: Human-Centric Brand Photography](#6-photography-in-use)
7. [Quick-Reference Prompt Templates](#7-quick-reference-prompt-templates)
8. [Sources](#8-sources)

---

## 1. Universal Rules

These apply to every generation task regardless of asset type.

### 1.1 Model routing

Model routing is canonical in `primitives/patterns/imagery-tiers.md` — see it, don't restate.

### 1.2 Quality tier defaults

- **`quality="medium"`** for all iteration and draft work.
- **`quality="high"`** only for finals — text-heavy layouts, small typography, multi-font brand boards, dense information panels.
- **`quality="low"`** only for high-volume concept exploration where cost matters.

### 1.3 Core prompt anatomy

Write every brand prompt in this order:

```
[USE-CASE DECLARATION] → [SUBJECT + EXACT TEXT] → [STYLE ANCHORS] → [LIGHTING + FINISH] → [LAYOUT CONSTRAINTS] → [INVARIANT EXCLUSIONS]
```

Example skeleton:
```
Editorial product shot for a wellness skincare brand. One amber glass dropper bottle. 
Label reads "LUMIÈRE SERUM" in thin serif font, white, perfectly legible — verbatim, 
no extra characters. Polished black marble surface. Hard directional light from 
upper-right. Shallow depth of field. Photorealistic, high detail on glass texture 
and label typography. No watermarks. No other text.
```

### 1.4 Text: the single most important rule

- Place brand copy inside **"quotation marks"** in the prompt and specify rendering requirements immediately after.
- For tricky brand names or unusual ligatures, spell them out **letter-by-letter**: `"N-I-B-S"`.
- Always append: `verbatim — no extra characters, no substitutions`.
- Never leave text to inference: state font style, weight, color, and placement explicitly.
- Add `"no watermarks"` and `"no extra text"` to every prompt containing brand copy.

### 1.5 Consistency across iterations (drift prevention)

On every follow-up edit or variant, **restate invariants explicitly**. Do not assume the model remembers:

```
Keep all other aspects of the image unchanged — same lighting, camera angle, 
surface, shadow, and label text. Only [state what changes].
```

Effective preservation phrases:
- `"Do not change any other aspect of the image"`
- `"Preserve [element] exactly"`
- `"Same illustration style. Only the scene changes."`
- `"Original design only — do not redesign"`

---

## 2. Logo & Isotype Generation

GPT-image-2 can produce strong **logo concepts** and **isotype sketches** for exploration. Final brand marks should be composited or redrawn in vector software. Treat AI output as a resolved sketch, not a production file.

### 2.1 Rules

- Always specify `flat design, no gradients` unless gradients are intentional to the identity.
- Request `no shadows, no shading, no realistic detail` — complexity kills logo scalability.
- Use `--no` exclusions in Midjourney or append `avoid: drop shadows, bevels, gradients, realistic textures, watermarks` in GPT-image-2 prompts.
- Specify color count: `single color` or `two-color max` keeps marks versatile.
- Ask for `reads clearly at small sizes` to force the model into simplified geometry.
- Request `white background, generous padding` to evaluate negative space properly.
- Use the `n=4` parameter (or equivalent) to generate multiple explorations in one call.

### 2.1b Reference-seeded generation — the Dribbble loop (Miguel)

Plain text prompts converge on "generic startup sans" because the model fills gaps with its defaults. Miguel's prescribed exercise breaks this by anchoring every generation in **popularity-validated** branding:

1. **Find popular branding on Dribbble** — `scripts/capture.ts` on `dribbble.com/search/<query>` or `dribbble.com/tags/<tag>` (e.g. `wordmark-logo`, `wordmark`, `branding`, `logo`) renders the grid; Dribbble does NOT bot-wall capture.ts. Popularity = validated criterion.
2. **Pass a chosen shot through a model to get the prompt** — either (a) a multimodal model (Claude itself) reads the shot and writes a faithful generation prompt capturing its *specific* treatment (custom letterforms, the one distinctive detail, weight, case), or (b) true image-to-image: feed the shot as input to `nano-banana-2/edit` or `openai/gpt-image-2` edit with "make this a wordmark for '<brand>', same style".
3. **Test, then repeat several times** — generate, review against the reference, refine the prompt, regenerate. Iterate; don't expect round 1 to land.

What popular branding has that generic prompts miss (inject these explicitly): **custom/modified letterforms** (not a stock font), **one distinctive detail** (a cut, a notch, a ligature, a swapped counter), a **conceptual hook** tying the mark to the name, **confident weight/character**. Always add `NOT a generic startup sans` to the exclusions.

### 2.2 Referencing designers to condition style

Appending `by [designer]` meaningfully shifts AI output toward logo-appropriate aesthetics. Reliable references:

| Designer | Style effect |
|---|---|
| Paul Rand | Bold geometric, high-contrast, grid-anchored |
| Ivan Chermayeff | Abstract letterform integration, flat color |
| Sagi Haviv | Minimal mark, strong silhouette, negative space |
| Rob Janoff | Pictorial simplicity, one clear idea |
| Steff Geissbuhler | Clean typographic precision |

### 2.3 Prompt templates

**Minimal isotype (abstract shape):**
```
A minimal logo mark for a coffee brand called "ORIN." Abstract flame or leaf shape 
forming the letter O. Flat design, single color — deep espresso brown (#3B1F0A). 
No gradients. Clean negative space. Scalable icon style, reads clearly at small 
sizes. White background, generous padding. By Sagi Haviv. 
Avoid: shadows, gradients, realistic textures, watermarks.
```

**Lettermark / monogram:**
```
Letter [A] logo mark. Lettermark style. Slab serif typography. Flat vector, 
single color — navy (#0A1F44). No shading, no 3D, no detail. Clean geometry, 
strong silhouette. White background. By Steff Geissbuhler. 
Avoid: realistic photo detail, shading, drop shadows.
```

**Geometric wordmark:**
```
A geometric logo for a fintech startup called "KOVE." Bold angular letterform. 
Navy and white only. Flat design, strong shape, no shadows. Reads clearly at 
small sizes. Straight-on composition, white background. 
Avoid: gradients, bevels, decoration, watermarks.
```

**Elegant wordmark (typography-first):**
```
A minimal wordmark logo for a wellness brand called "ELARA." Thin modern serif 
font. Soft sage green (#8FAF8A). No icon — typography only. Balanced kerning, 
elegant proportions, premium feel. White background, centered. 
Avoid: icons, shadows, gradients, extra text.
```

**Pictorial isotype:**
```
Flat vector graphic logo of a [deer head / frog / leaf]. Simple minimal, 
single-color, no realistic photo details. Strong silhouette. White background. 
By Rob Janoff. Avoid: shading, gradients, realism, complexity.
```

---

## 3. Brand Board & Moodboard Generation

Use moodboards to establish visual direction before producing individual assets. Generate boards first; use approved outputs as reference images for all subsequent generations.

### 3.1 Rules

- Generate **by category separately**, then combine — never request "a complete brand board" in one shot (output will be incoherent).
- Categories: hero photography, packaging references, texture/material swatches, typography layout, color palette swatch, iconography.
- Limit final moodboards to **12 images max**: 3 hero visuals, 3 photography references, 2 texture references, 2 typography references, 2 packaging/icon references.
- Label every section: `"Photography: soft natural light, clean shadows, close-up framing"` — this transforms inspiration into actionable direction.
- Extract palette as: 1 primary, 2 secondary, 2 neutrals, 1 accent. Assign descriptive names (`"Sandstone Beige"`, `"Linen White"`).

### 3.2 Moodboard prompt template (master formula)

```
Brand moodboard for a [type of brand], designed for [target audience]. 
Visual identity inspired by [style reference]. Color palette includes [colors]. 
Photography style is [lighting + composition direction]. Design elements include 
[textures/materials]. Typography inspiration is [font vibe]. 
Aesthetic: [3–5 keywords]. Cohesive, high-end branding, professional layout, 
moodboard collage, clean composition, modern. No text unless specified.
```

**Ready-to-use: luxury skincare**
```
Brand moodboard for a premium wellness skincare brand targeting women 30–45. 
Visual identity inspired by Scandinavian minimalism and editorial magazine layouts. 
Color palette: warm beige, ivory, muted gold. Photography style: soft natural 
lighting, cream and sage green palette, linen textures, stone surfaces, fresh 
botanicals, clean close-ups. Design elements: marble, linen, matte glass. 
Typography: elegant serif headlines paired with modern sans-serif body. 
Aesthetic: calm, refined, minimal, luxurious. Cohesive, high-end branding, 
professional moodboard layout. No text.
```

**Ready-to-use: streetwear / Gen Z**
```
Brand moodboard for a streetwear brand targeting Gen Z creators. Visual identity 
inspired by underground music posters and Tokyo street culture. Color palette: 
black, neon green, white, deep red. Photography: gritty urban flash photography, 
high contrast. Design elements: graffiti textures, sticker overlays. Typography: 
condensed sans-serif, brutalist. Aesthetic: rebellious, energetic, bold, futuristic. 
Cohesive, professional moodboard layout. No extra text.
```

**Ready-to-use: digital wellness / SaaS**
```
Brand moodboard for a wellness-tech startup targeting busy professionals. 
Visual identity inspired by modern spa aesthetics and minimal product branding. 
Color palette: soft sage green, cream white, warm clay. Photography: soft warm 
lifestyle photography, close-up skin texture, natural light. Design elements: 
organic textures, handmade paper grain. Typography: soft rounded sans-serif. 
Aesthetic: calming, clean, grounded, modern. Professional moodboard collage.
```

### 3.3 Controlled variation strategy

Generate variants by changing **only one variable at a time**:
- Same prompt, swap only `color palette includes` value
- Same prompt, swap only `photography style is` value
- Same prompt, swap only `aesthetic:` keywords

This produces a comparable set for client review without style drift.

---

## 4. Packaging Mockups with Rendered Text

This is where GPT-image-2 excels over all other models. Photorealistic packaging with legible, brand-accurate text on physical substrates.

### 4.1 Rules

- **Always specify substrate first**: `matte black plastic jar`, `amber glass bottle`, `kraft paper pouch`, `clear glass tube`. The model cannot infer material plausibility without it.
- **Specify finish explicitly**: `matte`, `gloss`, `soft-touch matte`, `metallic foil`, `letterpress`, `embossed`. Each changes surface behavior and light response.
- **Lighting direction determines physical plausibility**: `soft commercial lighting` reads as catalog; `hard directional light from upper-right` reads as editorial; `diffused natural light from left` reads as lifestyle.
- **Lock camera angle**: `front-facing hero shot`, `three-quarter 45° view`, `flat lay top-down`. Unspecified angles produce arbitrary perspective.
- **Environment = context signal**: `clean white studio surface` → ecommerce; `polished black marble` → luxury; `light wood surface, botanicals in frame` → organic/wellness; `rough concrete` → industrial/urban.
- **Include a contact shadow**: always request `subtle realistic contact shadow` or `natural drop shadow beneath` — objects floating without ground contact break physical plausibility.
- **Realism safety phrase**: `photorealistic, studio photography quality, no CGI tells`.

### 4.2 Physical plausibility cue vocabulary

Use these descriptors verbatim in prompts:

| Effect | Phrase |
|---|---|
| Label wrap on cylindrical bottle | `label wrapping the cylindrical form, slight curve visible at edges` |
| Embossed print | `embossed text, subtle raised relief, side-lit to show depth` |
| Foil stamp | `gold foil stamp, specular highlight from key light` |
| Soft-touch matte | `soft-touch matte finish, velvety surface, absorbs light` |
| Kraft paper | `unbleached kraft paper, visible fiber texture, raw edge` |
| Glass transparency | `high-detail glass texture, visible refraction, liquid level visible` |
| Metal seam | `visible seam on tin, rolled edge, industrial finish` |
| Wax seal | `wax seal medallion, slight surface irregularity, premium detail` |

### 4.3 Prompt templates

**Hero ecommerce shot:**
```
A photorealistic matte black protein powder jar on a clean white studio surface. 
Front-facing hero shot. Soft commercial lighting, gentle diffusion. Realistic 
plastic surface reflections. Label reads "APEX FUEL" in bold white sans-serif, 
perfectly legible — verbatim. Subtle contact shadow beneath the jar. 
Ecommerce product photography style. No watermarks. No other text.
```

**Premium skincare editorial:**
```
Editorial product shot. One amber glass dropper bottle on polished black marble. 
Hard directional light from upper-right, specular highlight on glass. 
The label reads "LUMIÈRE SERUM" in thin serif font, white text, perfectly legible 
— verbatim, no extra characters. Label wrapping the cylindrical form, slight curve 
visible at edges. Shallow depth of field. Photorealistic, high detail on glass 
texture and label typography. quality="high". No watermarks. No other text.
```

**Lifestyle packaging with botanicals:**
```
Premium granola pouch standing upright on a light wood surface. Brand name 
"NOVA OATS" on the label in bold sans-serif, perfectly legible — verbatim. 
Oats and dried fruit arranged at the base. Warm natural light from left. 
Kraft paper texture visible, soft-touch matte finish. Subtle contact shadow. 
Premium but approachable packaging. No extra brands. No watermarks.
```

**Tin/can with foil detail:**
```
Cylindrical tin candle container on aged oak surface. Matte forest green exterior. 
Gold foil stamp reads "FORÊT" in elegant serif capitals — verbatim, specular 
highlight from key light. Visible metal seam on tin, rolled edge. 
Soft diffused natural light from upper-left. Sprig of dried eucalyptus beside 
the tin. Photorealistic, studio quality. Subtle contact shadow. No extra text.
```

**Multi-SKU lineup (brand family shot):**
```
Three skincare bottles in a row on a white marble surface, varying heights. 
Same label design across all three — primary color #4CD3D6, serif logotype 
"VÉRA" top-centered, product name below in light weight. Each bottle is glass 
with a soft-touch matte label. Soft key light from left, subtle fill from right. 
Front-facing, slight elevation. All labels legible — verbatim. 
Photorealistic product photography. No watermarks. No other brands.
```

---

## 5. Character & Mascot Consistency

Character consistency is the hardest challenge in AI image generation — every prompt is an independent event. The solution is a **canonical-pose reference first, then reference-image conditioning on all variants**.

### 5.1 Workflow: establish then vary

**Step 1 — Create the canonical reference (character sheet)**

Generate one definitive full-body pose (standing, neutral, facing camera) with maximum detail specification. This image becomes the source-of-truth reference for all subsequent generations.

**Step 2 — Upload the canonical image as reference**

Use image-to-image input (or reference-image conditioning) in every subsequent generation. The model uses the image as a visual anchor — facial structure, body proportions, clothing, and color palette are extracted numerically and maintained.

**Step 3 — Vary only what you declare variable**

State explicitly what can change: `pose`, `expression`, `background`, `prop`. State explicitly what must not change: `character appearance`, `outfit`, `color palette`, `facial features`.

**Step 4 — Save the exact prompt as a template**

Reuse identical prompt language across all generations. Changing even one word describing a fixed attribute triggers drift.

### 5.2 Canonical-pose prompt structure

Five layers, always in this order:

1. **Identity** — role, personality, audience alignment
2. **Visual style** — art style (flat, anime, 3D, painterly), line work, shading approach
3. **Fixed attributes** — exact colors (HEX), outfit, facial features, proportions
4. **Variable declarations** — what is allowed to change (pose, expression only)
5. **Technical** — background, quality, format

### 5.3 Prompt templates

**Canonical character sheet (human mascot, flat style):**
```
[CHARACTER ANCHOR — DO NOT REDESIGN THIS CHARACTER]
A young woman named Mara. Short dark hair with blunt bangs, warm brown skin (#8B5E3C), 
light freckles across her nose, dark brown eyes. Wearing an oversized orange knit 
sweater (#E8622A) and dark indigo jeans. Illustrated in a flat, modern character 
design style with clean lines and a muted warm palette. Full body, neutral standing 
pose, facing camera. White background. High detail. This is her character reference.
```

**Variant prompt (pose change, same character):**
```
[Reference image: canonical Mara image above]
Same character — Mara — do not change her appearance, outfit, colors, or facial 
features in any way. She is now [sitting at a coffee shop table, holding a ceramic 
mug, warm expression]. Same flat illustration style, same muted warm palette. 
Soft cafe background, slightly out of focus. White background replaced by interior.
Only the pose, expression, and scene change.
```

**Anime/chibi mascot canonical:**
```
Cute anime mascot character: [gender, age range]. [Hair color (#HEX)], [eye color], 
[chibi proportions — large head, small body / standard anime proportions]. 
Wearing [specific outfit with each piece named and colored]. [Defining accessory — 
e.g., red ribbon, star earring]. Clean anime style, soft shading. Flat color areas. 
[Character name] reference sheet — canonical pose, front-facing, arms relaxed at 
sides. White background. High detail. Same outfit and colors in all future variants.
```

**Variant (expression and context only):**
```
[Reference image: canonical mascot above]
Same mascot character — do not redesign. Same outfit, hair, colors, proportions. 
Now shown [in a park / at a desk / celebrating]. Expression: [cheerful / focused / 
surprised]. Pose: [arms raised / sitting cross-legged / waving]. Background matches 
new scene. All other character attributes unchanged.
```

### 5.4 Critical rules

- **Never omit fixed attributes** — if you drop a color HEX from the prompt, that attribute becomes variable.
- **Reuse identical wording** for locked elements across every generation.
- **Use seeds** (where supported) to anchor random state on approved outputs.
- **Build a character reference sheet** as a saved document: prompt template + canonical image + HEX codes + fixed-attribute list.
- **Layers of the prompt**: character layer (fixed) → pose layer (variable) → style layer (fixed) → scene layer (variable).

---

## 6. Photography-in-Use

### 6.1 Why human photography matters

Top brand websites use human photography — especially hands, skin texture, and close application shots — to signal authenticity, scale, and sensory quality. It is the fastest route from "product catalog" to "brand world." Miguel's brief specifically calls for this: hands, skin close-ups, product-in-use.

### 6.2 Five reference brands and their techniques

**Glossier (glossier.com)**
- Technique: Close-crop human shots cutting out parts of the face to fill the frame with very little negative space.
- Models appear mid-conversation or mid-motion rather than formally posed — signals approachable authenticity.
- Soft, diffused, warm-key lighting — recognizable across all their channels.
- Single hero product against solid white or pastel, with model's hand introducing the product at the edge of frame.
- Grade: desaturated highlights, clean whites, skin slightly warm-toned without retouched-perfection.

**Aesop (aesop.com)**
- Technique: Tabletop still-life with hard side-lighting to reveal material texture (amber resin, matte metal, paper label).
- Dynamics created through light and shadow movement rather than camera movement — static frame, shifting light.
- Industrial concrete + wild botanicals at frame edge creates tension between artificial and organic.
- Evolving toward human introduction: application on skin shown as a close crop — hands in foreground, product mid-ground.
- Grade: desaturated, warm neutrals, controlled near-monochrome.

**Mantle (mantleskin.com)**
- Technique: Mix of clean product shots and lifestyle visuals — product application on skin, swatches displayed on skin, close crop.
- Playful but considered — close-ups of texture swatches on the back of the hand against a skin-tone background.
- Grade: soft pastel lift, skin tones kept natural.

**Dr. Barbara Sturm (drsturm.com)**
- Technique: Transparent glass packaging against clean white, with model close-ups of skin results.
- "Scientific but aspirational" — before/after skin texture shots using macro lens.
- Human photography signals clinical credibility without clinical coldness.
- Grade: clean, slightly cool, high-key, clinical white.

**Patagonia (patagonia.com)**
- Technique: Real people in real environments — outdoor, physical, weathered hands holding gear.
- Wide-to-close progression: landscape establishing shot → waist-up action → hand detail (buckle, zipper, texture).
- Grade: naturalistic, slight fade in shadows, no skin retouching.
- Lens: wide on location, 85mm on portraits.

### 6.3 Art director vocabulary

Use these terms when prompting AI-generated photography or briefing a photographer:

**Lens vocabulary**
| Lens | When to use |
|---|---|
| 85mm f/1.8 | Portraits, product held in hand — natural compression, soft background |
| 100mm f/2.8 macro | Extreme skin texture, ingredient close-ups, emboss detail on packaging |
| 50mm f/1.4 | Versatile — lifestyle, mid-shot hands with product |
| 24–70mm f/2.8 | Scene-setting, multi-product shots, tabletop arrangements |

**Crop vocabulary**
- `Hero shot` — full product, straight-on or slight elevation
- `Three-quarter view` — product at 45°, depth visible
- `Flat lay` — top-down, product + props arranged on surface
- `Close-crop / tight crop` — fills frame, cuts face or body at unexpected edge
- `Macro detail` — extreme close-up on texture, skin, material

**Lighting vocabulary**
- `Soft key light` — flatters skin, reduces texture
- `Hard directional light` — reveals texture, material, form — editorial
- `45° key light` — dimensional modeling on hands and skin
- `North-facing window / natural diffused` — even, no harsh shadows
- `Backlit / rim light` — product glow, hair/skin separation from background

**Color grade vocabulary**
- `Warm neutral grade` — skin lifted slightly warm, highlights creamy, not blown
- `Clean high-key` — white backgrounds white, no crush in shadows
- `Desaturated editorial` — muted overall saturation, skin retains color
- `Naturalistic / no grade` — used for authentic/documentary feel (Patagonia style)
- `Slight shadow fade` — shadows lifted to 10–20% brightness, avoids deep black

**Composition directives**
- `Negative space [left/right/above] for copy` — leaves room for type overlay
- `Product in [lower/upper] third` — positions brand element using rule of thirds
- `Hands relaxed, fingers naturally curved` — avoids rigid, artificial look
- `Product not obscured by fingers` — brand mark or key feature stays visible
- `Eye-level angle` — creates viewer connection for handheld products

### 6.4 AI photography-style prompt template

Use GPT-image-2 to generate photography-style reference images (not final photography, but art direction references and campaign mockups):

**Hand + product lifestyle:**
```
Editorial lifestyle photograph. Well-groomed hand holding a [amber glass dropper 
bottle] at mid-frame. Relaxed, natural grip — fingers gently curved, no tension. 
Skin texture visible, warm skin tone, no retouching tells. Background: soft 
[cream linen surface], slightly out of focus. 85mm lens compression effect. 
Soft key light from upper-left, flattering on skin. Warm neutral grade — 
creamy highlights, shadows not crushed. Negative space to the right for copy. 
Photorealistic. Commercial photography quality.
```

**Macro skin texture / application:**
```
Macro close-up photograph. A small pearl of [translucent serum] being pressed 
gently into the back of a hand. Skin texture visible — pores, fine lines, 
natural surface. Product spreading, slightly reflective. 100mm macro lens. 
Soft diffused natural light from left. Background out of focus, clean. 
Warm skin tone, warm neutral grade. No retouching. Photorealistic.
```

**Hands + context (in-use):**
```
Lifestyle product photograph. Two hands [cradling a ceramic jar of face cream]. 
Hands relaxed and natural. Matte cream [jar label reads "SÈVE" in small serif 
font, legible — verbatim]. Stone surface below. Botanicals at frame edge, 
slightly out of focus. Soft natural light, diffused. Warm editorial grade, 
slightly desaturated. Photorealistic. Product label legible and sharp.
```

---

## 7. Quick-Reference Prompt Templates

Agents: copy these blocks directly. Fill `[BRACKETED]` values.

### T-1: Logo concept
```
A minimal logo [mark / wordmark / lettermark] for a [industry] brand called 
"[BRAND NAME]." [Abstract shape / initial letterform / pictorial mark of 
[subject]]. Flat design, [single color — #HEX / two colors: #HEX and #HEX]. 
No gradients. No shadows. Clean negative space. Reads clearly at small sizes. 
White background, generous padding. By [designer reference]. 
Avoid: drop shadows, gradients, realistic textures, watermarks, extra text.
```

### T-2: Brand moodboard
```
Brand moodboard for a [brand type] targeting [audience]. Visual identity 
inspired by [style reference]. Color palette: [colors]. Photography style: 
[lighting and composition]. Materials: [textures]. Typography: [font vibe]. 
Aesthetic: [3–5 keywords]. Cohesive, professional moodboard collage, 
clean composition. No text.
```

### T-3: Packaging hero shot
```
Photorealistic [substrate: glass bottle / matte jar / kraft pouch / tin] on 
[surface: white studio / black marble / oak surface]. [Camera angle]. 
Label reads "[BRAND NAME]" in [font style], [color], perfectly legible — 
verbatim. [Finish: matte / gloss / foil stamp / emboss]. [Lighting direction]. 
Subtle contact shadow. Photorealistic, studio photography quality. 
No watermarks. No other text.
```

### T-4: Character canonical reference
```
[CHARACTER ANCHOR — DO NOT REDESIGN]
[Gender/age/type] character named [Name]. [Hair: color #HEX, style]. 
[Skin tone #HEX]. [Eyes: color]. [Outfit: each piece named with color #HEX]. 
[Defining accessory]. [Art style: flat / anime / painterly]. Full body, 
neutral standing pose, facing camera. White background. 
This is the canonical reference — all future variants preserve this appearance.
```

### T-5: Character variant
```
[Reference image: canonical [Name] above]
Same character — [Name] — do not change appearance, outfit, or colors. 
Now [describe new pose / expression / scene]. [Art style unchanged]. 
Only pose, expression, and scene change. All other attributes unchanged.
```

### T-6: Hand + product lifestyle photo
```
Editorial lifestyle photograph. [Skin tone] hand [action: holding / applying / 
cradling] a [product description]. Relaxed natural grip. [Surface/background]. 
[Lens effect: 85mm compression / macro detail]. [Lighting: soft key from 
upper-left / hard directional / natural diffused]. [Grade: warm neutral / 
desaturated editorial / clean high-key]. Negative space [direction] for copy. 
Photorealistic. [quality="high" for finals].
```

### T-7: Macro skin detail
```
Macro close-up photograph. [Product texture / ingredient] on [skin / surface]. 
Skin texture visible — pores, natural surface. [Product property: spreading / 
melting / absorbing]. 100mm macro effect. Soft diffused natural light. 
Warm neutral grade. No retouching. Photorealistic.
```

---

## 8. Sources

- [OpenAI GPT Image Generation Models Prompting Guide](https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide)
- [GPT Image 2 Prompt Guide + 70 Prompts — imagine.art](https://www.imagine.art/blogs/gpt-image-2-prompt-guide)
- [GPT Image 2 Prompt Guide: 80+ Examples — PixVerse](https://pixverse.ai/en/blog/gpt-image-2-review-and-prompt-guide)
- [GPT Image 2 for Branding — Framia/Converge](https://framia.converge.ai/page/en-US/news/gpt-image-2-for-branding)
- [GPT Image-2 for Brand Style Guides — CapCut](https://www.capcut.com/ideas/gpt-image-2/gpt-image-2-for-brand-style-guides)
- [How to Use AI Image Generation for Brand Guidelines — MindStudio](https://www.mindstudio.ai/blog/ai-image-generation-brand-guidelines-design-systems)
- [How to Build a Brand Visual Identity Using GPT Image 2 — InvestorIdeas](https://www.investorideas.com/news/2026/technology/04221-gpt-image-2-brand-visual-identity.asp)
- [Best AI Models for Product Mockups in 2026 — QuestStudio](https://queststudio.io/blog/best-ai-models-for-product-mockups)
- [AI Image for Packaging Mockups: A Practical Guide — CapCut](https://www.capcut.com/ideas/ai-image/ai-image-for-packaging-mockups)
- [AI Prompt for Brand Mascot Character Design Consistency — Banana Prompts](https://www.banana-prompts.net/ai-prompt-for-brand-mascot-character-design-consistency-guide/)
- [How to Create Consistent AI Characters — Lovart](https://www.lovart.ai/blog/how-to-create-consistent-ai-characters)
- [Ideogram Character Consistency Guide — Cliprise](https://www.cliprise.app/learn/guides/model-guides/ideogram-character-complete-guide)
- [50+ Midjourney Logo Design Prompts — Aituts](https://aituts.com/how-to-create-actual-ai-generated-logos/)
- [How To Use Midjourney For Logo Design — Ebaq Design](https://www.ebaqdesign.com/blog/midjourney-logo-design)
- [Create a Brand Moodboard with AI — God of Prompt](https://godofprompt.ai/blog/create-a-brand-moodboard-with-ai/)
- [Hand Product Photography Guide — SellerPic](https://www.sellerpic.ai/blog/hand-product-photography-guide)
- [Aesop Photography & Video Case Study — Névé Studios](https://neve.studio/aesop-photography-video-case-study/)
- [8 Skincare Brands with Minimalistic Product Photography — Wowcontly](https://www.wowcontly.com/blog/skincare-brands-with-minimalistic-product-photography)
