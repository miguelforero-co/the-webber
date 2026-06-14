# Motion Stack Research — The Studio (June 2026)

> Scope: state of the art for web motion in 2026, shader/gradient-mesh heroes, easing-theft procedure,
> and micro-interaction component sources. Calibrated to Miguel's taste: one subtle thing moving,
> loops preferred, micro-icons, shaders, scroll animations, easings stolen verbatim from live sites.

---

## 1. Routing Table: Motion Need → Tool → Stack

| Motion need | Tool / approach | Stack fit | Notes |
|---|---|---|---|
| Hover state, focus ring, button press | **CSS only** (`transition`, `@keyframes`) | Any | GPU-composited, zero JS cost. Default first. |
| Mount/unmount fade, presence animation | **Motion** (`motion/react`, `AnimatePresence`) | React / Next.js | Only option that correctly handles exit animations in RSC-compatible way via `LazyMotion`. |
| Layout shift, drag, gesture with inertia | **Motion** (`useMotionValue`, `useDragControls`) | React | Built-in physics feel, no extra lib. |
| Scroll-driven opacity/transform (simple) | **CSS `@scroll-timeline` / View Timeline API** | Any — Chrome 115+, Safari 17.4+, Firefox 144+ | ~87% global desktop support mid-2026. Zero JS, runs on compositor. For entrance fades, progress bars, parallax without pinning. |
| Scroll-driven with pinning, scrub, snap | **GSAP + ScrollTrigger** | Any (use `useGSAP` hook in React) | CSS cannot pin. GSAP is the only reliable option. Lenis recommended as scroll driver. |
| Complex multi-element sequenced timeline | **GSAP** (`gsap.timeline()`) | Any | Labels, overlap syntax, `from`/`to`/`fromTo`, runtime seek. Nothing else matches. |
| SVG path morphing, draw-on | **GSAP** (MorphSVG, DrawSVG plugins — now free) | Any | Free as of April 2025 post-Webflow acquisition. |
| Animated micro-icon (hover/click state machine) | **Rive** (`@rive-app/react-canvas`) | React / vanilla | Binary format 10-15x smaller than Lottie, GPU rendering, built-in state machine. For complex interactive icons. |
| Animated micro-icon (simple loop, CSS is overkill) | **CSS-animated inline SVG** | Any | Zero deps. Best for nav icons, spinners, toggles. |
| Shader / gradient-mesh hero | **shadergradient** (`@shadergradient/react`) or **OGL** with custom GLSL | React + R3F / Vanilla | See §2 below. |
| Full 3D interactive scene hero | **React Three Fiber + drei** (`@react-three/fiber`, `@react-three/drei`) | React / Next.js | Dynamic import + Suspense required; 2-8 MB payload. |
| No-code 3D hero embed | **Spline** (`@splinetool/react-spline`) | React | Lazy-load only, self-host assets, 1-2 embeds max per page, 17+ s CPU on desktop without optimization. See §3. |
| Smooth scroll driver (GSAP sync) | **Lenis** (`lenis`, `lenis/react`) | Any | Use `autoRaf: false` + `gsap.ticker` integration. 1-2 ms/frame overhead. `@studio-freight/lenis` is deprecated. |
| View transitions (page/route morphing) | **CSS View Transitions API** | Any — baseline 2024 | Replaces FLIP library patterns. Handles shared-element transitions natively. |

### Quick decision tree

```
Start here for every animation:
│
├─ Single element, no JS state? → CSS
│   └─ Scroll-linked but no pinning? → CSS View Timeline
│
├─ React component with enter/exit? → Motion (AnimatePresence)
│   └─ Gesture / drag needed? → Motion
│
├─ Scroll with pinning, scrub, or snap? → GSAP ScrollTrigger
│   └─ Also want smooth scroll? → + Lenis
│
├─ Multi-element timeline, SVG morph, path draw? → GSAP
│
├─ WebGL hero gradient? → shadergradient (quick) or OGL (custom)
│
└─ 3D scene? → R3F (dynamic import) or Spline (lazy-load, budget 1/page)
```

---

## 2. Shader / Gradient-Mesh Libraries for Heroes

### 2a. shadergradient (`@shadergradient/react`)

- Runs on React Three Fiber + three.js + three-stdlib.
- Wrap in `<ShaderGradientCanvas>`, pass props or a URL from `shadergradient.co/customize`.
- Install: `npm i @shadergradient/react @react-three/fiber three three-stdlib camera-controls && npm i -D @types/three`
- Version 2.4.x (last updated March 2026). Actively maintained.
- Verdict: fastest path to Stripe-quality moving gradients in React. Always dynamic-import the canvas to avoid SSR issues.

```tsx
// Next.js App Router — lazy import pattern
const ShaderGradientCanvas = dynamic(
  () => import('@shadergradient/react').then(m => m.ShaderGradientCanvas),
  { ssr: false }
);
```

### 2b. OGL (Minimal WebGL)

- Install: `npm i ogl` — core 8 KB + math 6 KB + extras 15 KB = 29 KB total; tree-shakes further.
- Zero dependencies, ES modules only, no framework required.
- Write GLSL vertex/fragment shaders directly via `Program` class. Best choice when you want a custom
  noise-based gradient shader without pulling in three.js (>580 KB).
- No built-in gradient presets — you author the shader. Good for creative-coded heroes where uniqueness matters.
- Reference repo for noise gradient patterns: [dage/shader-gradients](https://github.com/dage/shader-gradients)

### 2c. React Three Fiber patterns (gradient via ShaderMaterial)

- Use a `<mesh>` + `<shaderMaterial>` with a custom `fragmentShader` using `mix()` and `smoothstep()`.
- Animate `uTime` uniform via `useFrame` for the loop.
- Performance checklist: `frameloop="demand"` when scene is idle; `dpr={[1, 2]}` cap; dynamic import
  + Suspense at page level; lazy-load textures via `useLoader`.

### 2d. Stripe-gradient derivatives (canvas / vanilla)

- The original Stripe gradient is a WebGL fragment shader on a `<canvas>` — not a three.js scene.
- Community rewrites exist as pure TypeScript with a React wrapper:
  [oaluna gist](https://gist.github.com/oaluna/3cc459a57259583464ee305f6153ba46) and
  [jordienr gist](https://gist.github.com/jordienr/64bcf75f8b08641f205bd6a1a0d4ce1d).
- Lightest option: copy the class directly, ~6 KB, no three.js dependency.

---

## 3. Spline Embed Best Practices

Spline is production-ready only with strict performance discipline.

| Risk | Mitigation |
|---|---|
| 2-8 MB runtime JS blocks FCP | Export as JS module, never as `<script>` tag; load only on pages that use it |
| 17+ s CPU execution on desktop | Reduce polygons via Spline's Performance panel before export; target <500 objects |
| CLS (layout shift as canvas loads) | Wrap `<canvas>` in a container with explicit `width`/`height` — CLS 0.24 → 0 |
| Third-party DNS overhead | Self-host `runtime.js` and `.splinecode` on your CDN |
| Multiple embeds killing frame budget | Max 2 per page; prefer `<spline-viewer>` tag over iFrame for lazy-load support |
| LCP measurement confusion | Canvas is excluded from LCP metric — use Visually Complete (Lighthouse) instead |

```html
<!-- Preferred: module import pattern (lazy, no render-blocking) -->
<script type="module">
  import { Application } from './runtime.js';
  const app = new Application(canvas);
  app.load('./scene.splinecode');
</script>
```

**Budget**: simple Spline scene on a landing hero adds ~2-4 s to TTI on 3G. Acceptable only if it is *the* hero
and is loaded deferred below-fold or behind Intersection Observer.

---

## 4. How to Steal Easings Verbatim

### 4a. Chrome DevTools — Animation Inspector + Styles pane

1. Open DevTools → More tools → **Animations** (or `Cmd+Shift+P` → "Show Animations").
2. Trigger the animation (hover, click, or page-load replay). It appears in the Overview pane.
3. Click the group → Details view. This shows timing and duration.
4. For the **easing curve itself**, go to **Elements → Styles** pane, find the
   `transition` or `animation` property, click the squiggle icon → opens the **Cubic Bezier Editor**
   with the visual curve and the exact `cubic-bezier(x1, y1, x2, y2)` values.
5. Slow playback to 10% with the speed buttons to read staggered curves accurately.

### 4b. Motion DevTools extension

Install [Motion DevTools](https://chromewebstore.google.com/detail/motion-devtools/mnbliiaiiflhmnndmoidhddombbmgcdk)
(Chrome extension by Matt Perry, the Motion author).

- Press record, interact. **CSS transitions and Motion One animations** are plotted on a timeline.
- Edit easing in-place, copy the output value. Works for both `cubic-bezier` and spring configs.
- Best tool for stealing from sites that use Motion/Framer Motion.

### 4c. Playwright — computed style extraction (headless)

Use this to batch-extract transitions from a live site without DevTools.

```ts
// scripts/extract-motion.ts  (Node >= 18, requires @playwright/test)
import { chromium } from 'playwright';

const TARGET = process.argv[2] ?? 'https://target-site.com';
const SELECTOR = process.argv[3] ?? 'button, a, [class*="card"]';

async function extractMotion() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(TARGET, { waitUntil: 'networkidle' });

  const motionData = await page.evaluate((sel) => {
    const results: Record<string, Record<string, string>> = {};
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      const cs = window.getComputedStyle(el);
      const key = el.tagName + (el.className ? '.' + el.className.trim().split(/\s+/)[0] : '');
      results[key] = {
        transitionDuration:    cs.transitionDuration,
        transitionTimingFunction: cs.transitionTimingFunction,
        transitionDelay:       cs.transitionDelay,
        transitionProperty:    cs.transitionProperty,
        animationDuration:     cs.animationDuration,
        animationTimingFunction: cs.animationTimingFunction,
      };
    });
    return results;
  }, SELECTOR);

  // Also intercept GSAP bundle to find registered CustomEase configs
  const gsapEasings: string[] = [];
  page.on('response', async (res) => {
    if (res.url().includes('gsap') && res.headers()['content-type']?.includes('javascript')) {
      const body = await res.text().catch(() => '');
      // CustomEase paths are SVG strings: e.g. "M0,0 C0.25,0.1,0.25,1,1,1"
      const svgPaths = body.match(/"M[\d.,\s]+C[\d.,\s]+"/g) ?? [];
      // Registered ease names: gsap.registerEase("myEase", ...)
      const named = body.match(/registerEase\(["']([^"']+)["']/g) ?? [];
      gsapEasings.push(...svgPaths, ...named);
    }
  });

  await page.reload({ waitUntil: 'networkidle' });

  console.log('=== Computed CSS transitions ===');
  console.log(JSON.stringify(motionData, null, 2));
  console.log('\n=== GSAP CustomEase strings found ===');
  console.log(gsapEasings.join('\n'));

  await browser.close();
}

extractMotion();
```

**Usage:**
```bash
npx ts-node scripts/extract-motion.ts https://linear.app "button, .nav-item"
```

### 4d. Reading GSAP configs from source maps

If the target ships a `.js.map`, fetch `gsap.min.js.map` (or `EasePack.min.js.map`) from the CDN URL
in the network panel, then search for `createConfig` and `registerEase` in the decoded source. For
CustomEase, the SVG path string *is* the easing spec — paste it directly into GSAP's
`CustomEase.create("stolen", "M0,0 C...")`.

### 4e. Translating to GSAP / Motion syntax

```ts
// CSS cubic-bezier value stolen from DevTools:
// cubic-bezier(0.22, 0.61, 0.36, 1)

// → GSAP
gsap.to(el, { duration: 0.45, ease: "0.22, 0.61, 0.36, 1" });

// → Motion
animate(el, { opacity: 1 }, { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] });

// → CSS
transition: opacity 450ms cubic-bezier(0.22, 0.61, 0.36, 1);
```

---

## 5. Micro-Interaction Component Sources — One-Line Verdicts

| Source | Verdict | Watch out for |
|---|---|---|
| **React Bits** (`reactbits.dev`) | Best-in-class for text effects (BlurText, GradientText, SplitText). CSS-first, RSC-compatible, no mandatory Framer Motion. #2 JS Rising Stars 2025. **Use this.** | Documentation still catching up; 110 components vs 200+ elsewhere. |
| **Motion Primitives** (`motion-primitives.com`) | Clean, shadcn-compatible, built on Motion + Tailwind. Subtle enough for Miguel's taste. Good for in-view triggers, text scrambles, docks. MIT core; Pro tier for some templates. **Use selectively.** | Requires Motion + Tailwind. Some advanced components paywalled. |
| **Magic UI** (`magicui.design`) | Middle ground between react-bits and Aceternity. 150+ components, shadcn-patterned. Good for portfolio/indie SaaS micro-interactions. **Use as secondary source.** | Heavier Framer Motion dependency; some effects too overt for understated taste. |
| **Aceternity UI** (`ui.aceternity.com`) | Maximum visual impact (spotlight, glowing beams, 3D card flip). Recognizable enough that Product Hunt page-scanning reveals the same 5 effects on dozens of AI startups in 2025-2026. **Avoid lifted directly** — custom-write if you want the effect. | High slop risk: hardcodes Tailwind colors (`bg-black`, `from-zinc-900`), not design-system-aware. RSC-incompatible. 200+ components but aesthetic homogenization is real. |
| **21st.dev** | Component aggregation hub, not a library. Houses Motion Primitives, Animate UI, and 426 community components. Good for inspiration trawl. Use it to find patterns, then build from the primitive. **Use as reference only.** | Quality variance is high across community submissions. |
| **animations.dev** (Emil Kowalski) | Course + interactive demos on animation theory for Framer Motion / Motion. Best resource for internalizing *why* an easing feels right. **Bookmark for learning, not for copying.** | Paid course; demos are not copy-paste components. |

---

## 6. Install List by Stack

### React / Next.js App Router (full motion stack)

```bash
# Core animation
npm i motion                          # Motion (formerly Framer Motion) — MIT, 18 KB

# Scroll + smooth scroll
npm i gsap lenis                      # GSAP (free, Webflow-owned) + Lenis smooth scroll

# WebGL hero gradient
npm i @shadergradient/react @react-three/fiber three three-stdlib camera-controls
npm i -D @types/three

# Interactive icons (when CSS SVG isn't enough)
npm i @rive-app/react-canvas

# OGL (alternative to three.js for custom shaders)
npm i ogl

# Motion theft tooling
npm i -D playwright @playwright/test ts-node
```

### Vanilla JS / Astro / non-React

```bash
npm i gsap lenis ogl
# motion/dom works without React:
npm i motion
```

### Lightweight (no WebGL, portfolio/blog)

```bash
npm i motion gsap lenis
# Use CSS View Timeline for scroll, CSS SVG for icons
```

---

## 7. Key Numbers to Remember

| Metric | Value |
|---|---|
| Motion `animate()` mini | 2.6 KB |
| Motion `animate()` full | 18 KB |
| GSAP core | 23.5 KB |
| GSAP + ScrollTrigger | ~30 KB |
| OGL total (tree-shaken) | 8-29 KB |
| Lenis overhead | 1-2 ms/frame |
| Spline typical payload | 2-8 MB JS + assets |
| Spline CPU time (unoptimized) | 17+ s desktop |
| CSS View Timeline global support | ~87% desktop, ~71% mobile (May 2026) |
| GSAP `pinning` in CSS native | Not possible (use GSAP) |
| Rive vs Lottie file size | Rive is 10-15x smaller |

---

## 8. Licensing Notes (2026)

- **GSAP**: Free for all website/app commercial use since April 2025. Prohibited use: building tools that
  compete with Webflow's visual animation builder. Does not affect Miguel's project work.
- **Motion**: MIT, irrevocable. No restrictions.
- **Lenis**: MIT. `@studio-freight/lenis` deprecated; use `lenis` + `lenis/react` imports.
- **shadergradient**: MIT.
- **OGL**: MIT.

---

## Sources

- [GSAP vs Motion — motion.dev](https://motion.dev/system/gsap-vs-motion)
- [Web Animation in 2026: GSAP, Framer Motion, CSS — codercops.com](https://www.codercops.com/blog/web-animation-gsap-framer-motion-css-2026)
- [CSS vs GSAP 2026 — artofstyleframe.com](https://artofstyleframe.com/blog/web-animation-css-vs-gsap-2026/)
- [GSAP vs Motion Guide 2026 — satishkumar.xyz](https://satishkumar.xyz/blogs/gsap-vs-motion-guide-2026)
- [react-bits vs Aceternity vs Magic UI 2026 — pkgpulse.com](https://www.pkgpulse.com/blog/react-bits-animated-components-2026)
- [Optimize Spline for Core Web Vitals — webdesign.tutsplus.com](https://webdesign.tutsplus.com/how-to-optimize-spline-3d-scenes-for-speed-and-core-web-vitals--cms-108749a)
- [Spline Animation Scroll Performance Best Practices — zoer.ai](https://zoer.ai/posts/zoer/spline-animation-scroll-performance-best-practices)
- [Chrome DevTools Animations Panel — developer.chrome.com](https://developer.chrome.com/system/devtools/css/animations)
- [Motion DevTools extension — Chrome Web Store](https://chromewebstore.google.com/detail/motion-devtools/mnbliiaiiflhmnndmoidhddombbmgcdk)
- [shadergradient/react — npm](https://www.npmjs.com/package/@shadergradient/react)
- [OGL Minimal WebGL — github.com/oframe/ogl](https://github.com/oframe/ogl)
- [dage/shader-gradients — GitHub](https://github.com/dage/shader-gradients)
- [Stripe Mesh Gradient WebGL gist — jordienr](https://gist.github.com/jordienr/64bcf75f8b08641f205bd6a1a0d4ce1d)
- [Lenis smooth scroll + GSAP — devdreaming.com](https://devdreaming.com/blogs/nextjs-smooth-scrolling-with-lenis-gsap)
- [Lenis GitHub — darkroomengineering](https://github.com/darkroomengineering/lenis)
- [Rive vs Lottie 2026 — unicornicons.com](https://unicornicons.com/learn/rive-vs-lottie)
- [SVG vs Lottie for UI Icons — iamvector.com](https://iamvector.com/blog/svg-vs-lottie-animation)
- [Motion Primitives — motion-primitives.com](https://motion-primitives.com/)
- [Scroll-Driven Animations Replace GSAP — Medium](https://medium.com/@alexdev82/scroll-driven-animations-replace-gsap-scrolltrigger-with-pure-css-b7d054ae3d02)
- [Scroll Animation Tools 2026 — cssauthor.com](https://cssauthor.com/scroll-animation-tools/)
- [GSAP Webflow acquisition — gsap.com](https://gsap.com/blog/webflow-GSAP/)
- [React Three Fiber Performance — r3f.docs.pmnd.rs](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- [Shaders with React Three Fiber — blog.maximeheckel.com](https://blog.maximeheckel.com/posts/the-study-of-shaders-with-react-three-fiber/)
