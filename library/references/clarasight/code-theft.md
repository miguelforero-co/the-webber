# clarasight.com — code theft (2026-06-12)

Source: https://www.clarasight.com/
Platform: Webflow (data-wf-site="69bd9a3628f03d7aa1b12d3f")

---

## Stack identified

| Layer | Technology |
|---|---|
| CMS/build | Webflow |
| Hero background | **Three.js `0.159.0`** — custom dot-matrix shader over video texture, via `<script type="importmap">` + inline module script |
| "How it works" section | **Rive** (`@rive-app/canvas@2.26.1`) — scroll-driven state machine via `scrollProgress` input |
| Globe (outcomes section) | **Three.js** — `SphereGeometry(1, 256, 256)` + `AdditiveBlending` dots texture |
| Scroll reveal | Custom `IntersectionObserver` auto-reveal system (no GSAP for reveals) |
| Text animations | **GSAP SplitText + ScrollTrigger** (`gsap/3.15.0`) |
| Fonts | TWK Lausanne (primary), Inter (secondary) — Google Fonts WebFont loader |
| Icons | SVG inline |

---

## Hero composition

- Full-bleed dark section (`section.home-hero`) with `position: relative; isolation: isolate`
- Background: vertical gradient from deep midnight indigo to near-white, with P3 color-space override
- Over the gradient: `<div id="hero-background">` containing a hidden `<video>` (1px × 1px, opacity:0) and a Three.js canvas
- The canvas samples the video luma per-frame, pixelates it into a dot-matrix grid (80–320 cols depending on viewport), driven by two-pass ping-pong render targets
- Hover: pointer position morphs dot sizes via noisy field shader — organic blob distortion, not a hard circle
- Grain overlay: inline SVG `<feTurbulence>` noise at `baseFrequency=1.1`, `160px × 160px` tile, `opacity: 0.028`, `mix-blend-mode: soft-light`
- Hero text sits above at `z-index: 1`, no blur, no scroll animation — immediate

---

## Stolen: Clarasight hero dot-matrix GLSL shaders (verbatim)

### Simulation pass — vertex shader
```glsl
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
```

### Simulation pass — fragment shader (luma extraction + hover field)
```glsl
varying vec2 vUv;
uniform sampler2D uVideo;
uniform sampler2D uPrev;
uniform float uThreshold;
uniform float uFeather;
uniform float uGamma;
uniform float uSmoothing;
uniform float uVideoAspect;
uniform float uCanvasAspect;
uniform float uContentOffsetY;
uniform float uContentScale;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uPointerRadius;
uniform float uPointerSoftness;
uniform float uPointerStrength;
uniform float uTime;
uniform float uHoverMorphSpeed;
uniform float uHoverNoiseScale;
uniform float uHoverNoiseAmount;

vec2 coverUv(vec2 uv, float textureAspect, float screenAspect, float offsetY, float zoom) {
  vec2 newUv = uv;
  if (screenAspect > textureAspect) {
    float scale = textureAspect / screenAspect;
    newUv.y = (uv.y - 0.5) * scale + 0.5;
  } else {
    float scale = screenAspect / textureAspect;
    newUv.x = (uv.x - 0.5) * scale + 0.5;
  }
  newUv = (newUv - 0.5) / zoom + 0.5;
  newUv.y += offsetY;
  return newUv;
}

float hoverField(vec2 uv, vec2 pointer, float canvasAspect, float timeValue) {
  vec2 delta = uv - pointer;
  delta.x *= canvasAspect;

  float t = timeValue * uHoverMorphSpeed;
  float n1 = sin((uv.x * uHoverNoiseScale) + t * 1.7 + sin(uv.y * 17.0 - t * 1.1) * 2.2);
  float n2 = sin((uv.y * (uHoverNoiseScale * 0.82)) - t * 1.35 + sin(uv.x * 21.0 + t * 0.9) * 1.9);
  float n3 = sin(((uv.x + uv.y) * (uHoverNoiseScale * 0.58)) + t * 1.9);
  float n = (n1 * 0.42 + n2 * 0.35 + n3 * 0.23);
  float irregularRadius = uPointerRadius * (1.0 + n * uHoverNoiseAmount);
  float irregularSoftness = uPointerSoftness * (0.9 + (n * 0.5 + 0.5) * 0.8);

  float d = length(delta);
  float base = 1.0 - smoothstep(irregularRadius, irregularRadius + irregularSoftness, d);

  float warp1 = sin((atan(delta.y, delta.x) * 5.0) + t * 1.4) * 0.08;
  float warp2 = sin((delta.x * 28.0) - (delta.y * 19.0) + t * 2.1) * 0.06;
  float warp3 = sin((delta.y * 34.0) + t * 1.6) * 0.05;

  float breakup = clamp(base + warp1 + warp2 + warp3, 0.0, 1.0);
  return breakup;
}

void main() {
  vec2 sampleUv = coverUv(vUv, uVideoAspect, uCanvasAspect, uContentOffsetY, uContentScale);
  vec3 videoColor = texture2D(uVideo, sampleUv).rgb;
  float luma = dot(videoColor, vec3(0.2126, 0.7152, 0.0722));
  luma = pow(clamp(luma, 0.0, 1.0), uGamma);

  float videoTarget = smoothstep(uThreshold, uThreshold + uFeather, luma);
  float hoverTarget = hoverField(vUv, uPointer, uCanvasAspect, uTime) * uPointerStrength * uPointerActive;

  float target = max(videoTarget, hoverTarget);
  float prev = texture2D(uPrev, vUv).r;
  float nextValue = mix(prev, target, uSmoothing);

  gl_FragColor = vec4(nextValue, nextValue, nextValue, 1.0);
}
```

### Dot render pass — vertex shader
```glsl
varying float vStrength;
uniform sampler2D uBrightnessTex;
uniform float uMinSize;
uniform float uMaxSize;

void main() {
  float strength = texture2D(uBrightnessTex, uv).r;
  vStrength = strength;
  gl_PointSize = mix(uMinSize, uMaxSize, strength);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
```

### Dot render pass — fragment shader
```glsl
varying float vStrength;
uniform float uOpacity;
uniform float uSoftness;
uniform vec3 uColor;

void main() {
  vec2 p = gl_PointCoord - vec2(0.5);
  float d = length(p);

  float outer = smoothstep(0.5, 0.5 - uSoftness, d);
  float inner = smoothstep(0.14, 0.0, d);

  float alpha = (outer * 0.75 + inner * 0.4) * vStrength * uOpacity;

  if (alpha < 0.008) discard;
  gl_FragColor = vec4(uColor, alpha);
}
```

---

## Stolen: dot-matrix CONFIG object (all tunable parameters)

```js
const CONFIG = {
  density: 80,           // 0-100, drives cols count
  minCols: 90,
  maxCols: 320,
  densityReferenceWidth: 1440,
  densityMinScale: 0.28,
  densityMaxScale: 1.0,
  densityWidthExponent: 1.55,
  minDotMinSize: 0.7,    // px at low density
  maxDotMinSize: 0.32,
  minDotMaxSize: 4.8,    // px at high density
  maxDotMaxSize: 2.4,
  mobileDotScaleMin: 0.82,
  mobileDotScaleMax: 1.0,
  minThreshold: 0.06,    // luma cutoff — tune to taste
  maxThreshold: 0.1,
  minFeather: 0.2,       // edge softness
  maxFeather: 0.12,
  gamma: 1.1,
  opacity: 0.92,
  softness: 0.22,
  smoothing: 0.085,      // temporal smoothing between frames
  dotColor: '#FFFFFF',
  contentOffsetY: 0.35,  // video texture Y-offset (pan video to frame subject)
  contentScale: 1.2,     // video texture zoom
  hoverEnabled: true,
  hoverRadius: 0.1,
  hoverSoftness: 0.12,
  hoverStrength: 1.0,
  hoverSmoothing: 0.12,
  hoverMorphSpeed: 0.9,
  hoverNoiseScale: 36.0,
  hoverNoiseAmount: 0.42,
};
```

---

## Stolen: Rive scroll-driven integration

```js
// Rive file URL:
const RIVE_FILE = 'https://cdn.prod.website-files.com/69bd9a3628f03d7aa1b12d3f/69d0417ed7437947a3e9dbd5_05ee79203c3af57ea6c81f5c872ac52e_clarasight_–_how_it_works.riv';

// State machine config
const ARTBOARD_NAME = 'Production';
const STATE_MACHINE_NAME = 'State Machine';
const INPUT_NAME = 'scrollProgress';       // float 0-1 driven by scroll position
const SCROLL_COMPLETION_POINT = 0.5;       // animation completes at 50% of scroll range
const CANVAS_FADE_RANGE = 0.12;
const STATEMENT_FADE_RANGE = 0.12;

// Canvas transition in/out
canvas.style.transition = 'opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)';

// Rive runtime loaded lazily:
// script.src = 'https://unpkg.com/@rive-app/canvas@2.26.1'
```

The pattern: sticky section → `IntersectionObserver` shows canvas → scroll maps to `scrollProgress` float input → Rive state machine plays animation. Canvas fades in/out via CSS transition on scroll entry/exit.

---

## Stolen: globe Three.js setup

```js
import * as THREE from 'three';
// importmap: "three": "https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.module.js"

const texture = new THREE.TextureLoader().load(
  'https://cdn.prod.website-files.com/69bd9a3628f03d7aa1b12d3f/69dacd360c35f4526d1ee1f2_world-map.png',
  (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }
);

const geometry = new THREE.SphereGeometry(1, 256, 256);   // very high poly for clean silhouette

const dotsMaterial = new THREE.MeshBasicMaterial({
  map: texture,
  transparent: true,
  blending: THREE.AdditiveBlending,   // dots glow, background shows through
  depthWrite: false,
});

const pivot = new THREE.Group();
pivot.rotation.x = 0.25;    // tilt toward viewer
pivot.rotation.z = -0.08;
// Animate:
pivot.rotation.y += delta * 0.07;  // slow continuous rotation
```

---

## Stolen: Clarasight scroll-reveal system

Custom `IntersectionObserver` auto-reveal — no GSAP dependency for reveals. Config:

```js
const config = {
  duration: 860,                           // ms
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)', // spring-like, fast-in/float-out
  yOffset: 18,                             // px upward travel on reveal
  blur: 8,                                 // px blur on hidden state
  stagger: 55,                             // ms between sibling items
  minStagger: 14,
  maxCatchUpDelay: 140,
  rowTolerance: 24,
};
// Transition applied: transform (Y + scale) + opacity + filter:blur()
// Reduced-motion: respects prefers-reduced-motion — skips blur/transform
```

---

## Gradient / palette values found

### Hero gradient (verbatim, with P3 override)
```css
/* sRGB fallback */
background: linear-gradient(180deg,
  #070628 0%,
  #09083a 4%,
  #0d0c52 8%,
  #141173 12%,
  #1b1894 16%,
  #2623b8 22%,
  #3a38d6 28%,
  #5552ea 36%,
  #6f6df5 50%,
  #9a99f8 65%,
  #c2c1fb 78%,
  #e3e3fd 88%,
  #f7f7fe 100%
);

/* P3 override (richer saturation on capable displays) */
background: linear-gradient(in oklab 180deg,
  color(display-p3 0.027 0.024 0.157) 0%,
  color(display-p3 0.031 0.027 0.176) 4%,
  color(display-p3 0.038 0.033 0.205) 8%,
  color(display-p3 0.05  0.045 0.22)  12%,
  color(display-p3 0.065 0.058 0.27)  16%,
  color(display-p3 0.09  0.082 0.36)  22%,
  color(display-p3 0.13  0.12  0.5)   28%,
  color(display-p3 0.19  0.18  0.64)  36%,
  color(display-p3 0.318 0.31  0.933) 50%,
  color(display-p3 0.55  0.55  0.96)  65%,
  color(display-p3 0.75  0.75  0.98)  78%,
  color(display-p3 0.9   0.9   0.99)  88%,
  color(display-p3 0.969 0.969 0.996) 100%
);
```

### Grain overlay (inline SVG, verbatim)
```css
.home-hero__inner-container::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 160px 160px;
  opacity: 0.028;
  mix-blend-mode: soft-light;
}
```

### Brand color tokens
```css
--_brand-colors---midnight-purple--100: #070628;   /* near-black bg */
--_brand-colors---clarasight-purple--100: #514fee; /* brand purple, CTAs */
--_brand-colors---off-white--100: #f7f7ff;          /* off-white text on dark */

/* Full purple scale (alpha steps) */
--_brand-colors---clarasight-purple--5:  #514fee0d;
--_brand-colors---clarasight-purple--10: #514fee1a;
--_brand-colors---clarasight-purple--20: #514fee33;
--_brand-colors---clarasight-purple--40: #514fee66;
--_brand-colors---clarasight-purple--60: #514fee99;
--_brand-colors---clarasight-purple--80: #514feecc;

/* Midnight purple scale */
--_brand-colors---midnight-purple--20: #07062833;
--_brand-colors---midnight-purple--60: #07062899;
```

### Section gradients
```css
/* Hero section bottom fade-in from void */
background-image: linear-gradient(#f7f7ff, #f3f2ff 35%, #ecebff 65%, #e6e4ff);

/* Card surface overlays */
background-image: linear-gradient(#514fee00, #514fee26); /* purple glow fade */
background-image: linear-gradient(#07061a00, #07061a);   /* dark section bottom mask */

/* Marquee edge masks */
-webkit-mask: linear-gradient(#0000 0%, #000 20% 30%, #0000 40%, #000 50% 80%, #0000 100%);
```

---

## How to rebuild in Next.js + R3F

- **Dot-matrix hero**: copy the two ShaderMaterial GLSL blocks verbatim into `useRef`-backed R3F `<shaderMaterial>` components; drive `uVideo` from a `<VideoTexture>` sourced from a muted/autoplay/loop `<video>` element rendered off-screen; use `useFrame` for the ping-pong `WebGLRenderTarget` swap. The CONFIG object maps directly to shader uniforms.
- **Globe**: `<mesh>` with `<sphereGeometry args={[1, 256, 256]}>` + `<meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} depthWrite={false}>`; animate `ref.current.rotation.y` in `useFrame`; load world-map PNG as texture (supply your own or use a similar dot-map).
- **Rive section**: use `@rive-app/react-canvas` npm package; pass `scrollProgress` input via a `useRef` wired to a scroll listener; wrap in a sticky container. The `.riv` file itself is their proprietary asset — rebuild your own state machine in Rive with a `0-1` float input.
- **Hero gradient**: copy the `linear-gradient` block into a CSS class; add the P3 override with `@supports (color: color(display-p3 0 0 0))` — Next.js global CSS supports this natively.
- **Grain overlay**: paste the `::before` pseudo-element with the inline SVG data-URI as-is. Static, zero-cost, very effective.
- **Scroll reveal**: either re-implement the custom IntersectionObserver config (duration `860ms`, ease `cubic-bezier(0.16, 1, 0.3, 1)`, yOffset `18px`, blur `8px`) or use Framer Motion `whileInView` with matching easing — the spring feel is the stealable signature, not the implementation.
