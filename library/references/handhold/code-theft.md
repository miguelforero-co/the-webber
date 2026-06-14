# handhold.io — code theft (2026-06-12)

Source: https://handhold.io/
Framework: Next.js (App Router, Turbopack) + Tailwind CSS v4 + Framer Motion + Three.js

---

## Stack identified

| Layer | Tech |
|---|---|
| Framework | Next.js (App Router, `/_next/static/chunks/` Turbopack bundles) |
| Styling | Tailwind CSS v4 + custom CSS properties (`--surface-*`, `--content-*`, `--border-*` semantic tokens) |
| Animation | Framer Motion (confirmed: `motionComponentSymbol`, `createMotionProxy`, `NativeAnimation`, `motionValue`) |
| 3D / canvas | **Three.js r170+** (`THREE.WebGLRenderer`, `ShaderMaterial`, `BufferGeometry`, `PointsMaterial`) — multiple `<canvas>` elements on page |
| GLSL | Three.js built-in shader chunks (not custom GLSL) + `webgl2` context |
| Logo strip | CSS `@keyframes logoSlide` translate(-100%) loop |
| Typeface | **Inter** (variable, `inter_5901b7c6` class) + **STK Bureau Serif** (full weight family: Light/Book/Regular/Medium/SemiBold/Bold + Italics) |
| Color mode | Light-only detected; semantic token system with `--surface-base`, `--surface-elevated`, `--content-primary` etc. |
| Noise/grain | None detected in CSS |
| Embed | `/pa/script.js` (Plausible Analytics); `/homepage/demo/embed.js` (inline product demo iframe) |

---

## Hero composition

- Full-viewport `<section>` with `grid-rows: [minmax(max-content,1fr) / minmax(0,1fr) / max-content]`, `overflow-hidden`
- Text content: eyebrow pill + `<h1>` ("A dedicated guide for every buyer") in `font-serif` (Bureau Serif) `font-extralight text-[72px] leading-[72px] tracking-[-2.16px]` — starts `opacity:0 scale(1.02)`, animates in via Framer Motion
- Hero visual: `<canvas class="absolute top-1/2 left-1/2 aspect-[3024/1592] w-full min-w-[1440px] -translate-x-1/2 -translate-y-1/2">` — a **Three.js scene** inside a `pointer-events-none relative -z-1` div, initially `opacity:0; transform:scale(1.02)`. This is the primary visual focus.
- Below hero: use-case grid with additional `<canvas>` elements (6 total), each `absolute inset-0` within `rounded-3xl overflow-hidden` cards; SVG overlay images layered on top for UI mockup decoration
- Logo strip row: masked horizontal scroll (`mask: linear-gradient(to_right...)`) with CSS `@keyframes logoSlide`
- Type over matter: NO — text and canvas are in separate rows; the Three.js scene IS the hero matter and sits below the fold-line, fully visible as the dominant visual

---

## Stolen shader / Three.js code (verbatim extracts)

Three.js is the full library (~562KB chunk `0krvrs6ib_k0..js`). The GLSL found is Three.js's built-in shader library chunks, not a bespoke shader. The canvas renders are **3D scenes using Three.js standard materials** — most likely MeshBasicMaterial or MeshLambertMaterial on custom geometry (confirmed: `nN.meshbasic_frag`, `nN.meshlambert_frag`).

```js
// Three.js scene setup pattern extracted from bundle
// WebGL2 context confirmed:
// "webgl2" context request found in renderer init

// ShaderMaterial type present — but uses Three.js builtins:
// vertexShader: nN.meshbasic_vert
// fragmentShader: nN.meshbasic_frag

// Buffer geometry usage:
// new THREE.BufferGeometry()  — 14 instances
// new THREE.PointsMaterial()  — 2 instances (particle system likely)

// Canvas sizing pattern:
// aspect-[3024/1592] w-full min-w-[1440px] — hero canvas is 3024:1592 (1.9:1 widescreen)
// Smaller use-case canvases: aspect-731/708 (near square)
```

```js
// Framer Motion animation pattern (from chunk 0gu0nyr57z_mf.js)
// All motion done through framer-motion's React API
// Confirmed keyframe resolution, timeline drivers, onComplete callbacks

// Standard entry animation (deduced from initial style in SSR HTML):
// opacity: 0, transform: scale(1.02) → opacity: 1, scale(1.0)
// opacity: 0, transform: translateY(24px) → opacity: 1, translateY(0)
```

---

## Logo strip (verbatim CSS — stealable)

```css
@keyframes logoSlide {
  0%  { transform: translate(0%) }
  to  { transform: translate(-100%) }
}

/* Masking for fade edges — applied to the strip container */
/* class: mask-[linear-gradient(to_right,#0000_0%,#000_20%_80%,#0000_100%)] */
mask-image: linear-gradient(to right, #0000 0%, #000 20% 80%, #0000 100%);
```

---

## Gradient / palette values

```
Background base:        #f2f1ed  (parchment-warm off-white)
Surface elevated:       #e8e7e3  (used for card backgrounds)
Surface medium:         #dfdeda
Interactive hover:      #E8E7E3 / #DFDEDA
Text primary:           #101828  (near-black, cool)
Text secondary:         #364153
Text tertiary:          #6a7282
Borders base:           #1018281a  (black at 10% opacity)
Hero canvas background: likely matches --surface-base (#f2f1ed) or dark — not decoded without runtime
Accent blue:            #155dfc  (primary CTA)
Accent green:           #22c55e  (success states)
Pure white overlays:    #ffffff1a, #ffffff66 (glass effects on dark surfaces)
```

Color language: two-temperature system — warm parchment backgrounds (`#f2f1ed`) against cool-toned dark text (`#101828`). The tension between warm bg and cool fg is the signature move. No gradient hero — Three.js canvas provides all atmosphere.

---

## How to rebuild in Next.js + R3F

1. **Three.js canvas hero with R3F**: The hero canvas is `aspect-[3024/1592] w-full min-w-[1440px]` absolutely centered. In R3F: `<Canvas style={{ aspectRatio: '3024/1592' }} camera={{ fov: 45 }}>`. The scene likely contains particle systems (PointsMaterial confirmed) or abstract geometry with Lambert/Basic materials — no custom shaders needed to match the effect.

2. **Multiple canvases per section**: Each feature card has its own `<Canvas>` absolutely positioned `inset-0` inside a `rounded-3xl overflow-hidden` container. Use R3F `<Canvas gl={{ antialias: true }}` per card with independent scenes. SVG overlay images (`/homepage/usecase-overlay-*.svg`) sit `absolute inset-0` on top via z-index.

3. **Framer Motion stagger entry**: SSR HTML shows `opacity:0; transform:scale(1.02)` and `opacity:0; transform:translateY(24px)` as initial states. Wrap each section in `<motion.div initial={{ opacity: 0, scale: 1.02 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }}>`.

4. **Bureau Serif pairing**: STK Bureau Serif (full family, self-hosted) for editorial headings + Inter (variable) for UI. Bureau Serif at `font-extralight` (100-200 weight) + extreme tracking `-2.16px` at 72px — this is the primary typographic character of the site. Source: likely licensed from Schick Toikka or reseller.

5. **Logo strip mask fade**: Use the `logoSlide` keyframe above with `mask-image: linear-gradient(to right, transparent 0%, black 15% 85%, transparent 100%)` on the outer container. No JS, no library — pure CSS scroll illusion. Duplicate the logo list twice (original + clone) and animate only the first to -100%; the clone creates seamless wrap.
