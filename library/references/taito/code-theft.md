# taito.ai — code theft (2026-06-12)

Source: https://taito.ai/
Framework: Astro (SSG) + Tailwind CSS v4 + custom motion layer (`@motionone/animate` via `animate-style` module)

---

## Stack identified

| Layer | Tech |
|---|---|
| Framework | Astro (static, `/_astro/` bundles) |
| Styling | Tailwind CSS v4 (Oxide engine, `@layer theme` / `@layer properties`) |
| Animation | Custom vanilla JS using `@motionone/animate` (the `animate-style.xe3blbOw.js` module) — NOT GSAP, NOT framer-motion |
| Easing | Single house cubic-bezier: `[0.23, 1, 0.32, 1]` everywhere (easeOutQuint-ish) + `[0.77, 0, 0.175, 1]` for exit/ease-in |
| Hero visual | DOM-based app-window mockup (HTML+CSS, no canvas, no WebGL) |
| Typeface | `--font-suisse-intl` (Suisse Intl) sans + system mono; heading variant via `font-heading` class |
| Shimmer | Pure CSS animated gradient via custom `.shimmer` utility (see below) |
| Noise/grain | None detected |

---

## Hero composition

- Full-viewport section: `grid` with 3 rows (`minmax(max-content,1fr)` / `minmax(150px,1fr)` / `max-content`), centered, `overflow-hidden`
- Row 1: eyebrow pill (badge) + `<h1 data-hero-title>` + body copy + CTAs — all start `opacity:0 translateY(12px)`, animate in staggered
- Row 2: `data-hero-figure` — an HTML-rendered fake app window (sidebar + main content area), scaled via `scale(calc((100cqw - gap) / 36rem))` (container-query scale trick to fill width regardless of viewport). No canvas, no video — pure DOM mockup with live-cycling "agent" messages
- Row 3: scrolling logo strip (`@keyframes logoSlide`)
- Not full-bleed: constrained to `max-w-[grid-max-width]` with padding; white/cream background (`#fafaf9`)
- Type over matter: text above figure, not overlaid

---

## Stolen animation code (verbatim)

### Hero word-by-word stagger entry

```js
// From /_astro/Hero.astro_astro_type_script_index_0_lang.Cip4zhFN.js
// House easing (used everywhere):
const l = [0.23, 1, 0.32, 1];   // easeOutQuint — stagger-in, fade-ups
const D = [0.77, 0, 0.175, 1];  // easeInOutQuart — track carousel exit

// Word-split stagger
const n = o.textContent ?? "";
o.textContent = "";
n.split(/( +)/).forEach(a => {
  if (/ +/.test(a)) {
    const t = document.createElement("span");
    t.className = "inline";
    t.textContent = a;
    o.appendChild(t);
  } else {
    const t = document.createElement("span");
    t.className = "inline-block overflow-hidden align-bottom";
    const e = document.createElement("span");
    e.className = "inline-block";
    e.style.transform = "translateY(105%)";
    e.style.opacity = "0";
    e.textContent = a;
    t.appendChild(e);
    o.appendChild(t);
    i.push(e);
  }
});
// Then animate each word:
i.forEach((s, r) => {
  c(s, { opacity: [0, 1], transform: ["translateY(105%)", "translateY(0%)"] },
    { duration: 0.45, ease: l, delay: 0.12 + r * 0.05 });
});
// Fade-up elements after words:
a.forEach((s, r) => {
  c(s, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] },
    { duration: 0.5, ease: l, delay: m + r * 0.05 });
});
```

### App window agent-message carousel (scroll-activated)

```js
// Auto-scrolling list of agent messages, pauses on hover
// Easing: [0.23,1,0.32,1] for opacity, [0.77,0,0.175,1] for translateY slide
const M = () => {
  v(1); // mark second item active
  Array.from(s.children).forEach((e, t) => {
    const prev = opacities[t] ?? 0;
    const next = t === 0 ? 0 : opacities[t - 1] ?? 0;
    o.push(g(e, { opacity: [prev, next] }, { duration: 0.55, ease: [0.23,1,0.32,1] }));
  });
  o.push(g(s, { transform: ["translateY(0px)", `translateY(${-itemHeight}px)`] }, {
    duration: 0.55,
    ease: [0.77, 0, 0.175, 1],
    onComplete: () => {
      // rotate DOM: move first child to end, reset transform
      const first = s.firstElementChild;
      first && s.appendChild(first);
      s.style.transform = "translateY(0px)";
      if (!paused) schedule(2800);
    }
  }));
};
// IntersectionObserver gate — starts 1200ms after 25% visible
const observer = new IntersectionObserver(entries => {
  for (const e of entries)
    if (e.isIntersecting && !started) { started = true; schedule(1200); observer.disconnect(); }
}, { threshold: 0.25 });
```

### Typewriter prompt cycling

```js
// 28ms per character, 200ms pre-delay, 350ms exit fade, 1050ms initial wait
const CHAR_DELAY = 28;
const PRE_DELAY = 200;
const EXIT_DURATION = 350;
const INITIAL_WAIT = 1050;

const typeText = (text, onComplete) => {
  el.textContent = "";
  const start = performance.now();
  const tick = (now) => {
    const chars = Math.min(text.length, Math.floor((now - start) / CHAR_DELAY));
    el.textContent = text.slice(0, chars);
    if (chars < text.length) requestAnimationFrame(tick);
    else onComplete();
  };
  requestAnimationFrame(tick);
};
// Hold duration scales with text length: Math.min(2400, 600 + text.length * 18)
```

---

## Shimmer CSS (verbatim — pure CSS, no JS)

```css
/* Variables set on element: --shimmer-speed, --shimmer-angle (15deg), --shimmer-color */
/* This is the Tailwind Catalyst shimmer utility — very stealable */

.shimmer {
  background: linear-gradient(
    calc(90deg + var(--shimmer-angle)),
    var(--_bg) calc(var(--_position) - var(--_spread) * .5),
    color-mix(in oklch, var(--_fg), var(--_bg) 96%) calc(var(--_position) - var(--_spread) * .44),
    color-mix(in oklch, var(--_fg), var(--_bg) 83%) calc(var(--_position) - var(--_spread) * .37),
    color-mix(in oklch, var(--_fg), var(--_bg) 67%) calc(var(--_position) - var(--_spread) * .31),
    color-mix(in oklch, var(--_fg), var(--_bg) 50%) calc(var(--_position) - var(--_spread) * .25),
    color-mix(in oklch, var(--_fg), var(--_bg) 33%) calc(var(--_position) - var(--_spread) * .19),
    color-mix(in oklch, var(--_fg), var(--_bg) 17%) calc(var(--_position) - var(--_spread) * .12),
    color-mix(in oklch, var(--_fg), var(--_bg) 4%)  calc(var(--_position) - var(--_spread) * .06),
    var(--_fg) var(--_position),
    color-mix(in oklch, var(--_fg), var(--_bg) 4%)  calc(var(--_position) + var(--_spread) * .06),
    color-mix(in oklch, var(--_fg), var(--_bg) 17%) calc(var(--_position) + var(--_spread) * .12),
    color-mix(in oklch, var(--_fg), var(--_bg) 33%) calc(var(--_position) + var(--_spread) * .19),
    color-mix(in oklch, var(--_fg), var(--_bg) 50%) calc(var(--_position) + var(--_spread) * .25),
    color-mix(in oklch, var(--_fg), var(--_bg) 67%) calc(var(--_position) + var(--_spread) * .31),
    color-mix(in oklch, var(--_fg), var(--_bg) 83%) calc(var(--_position) + var(--_spread) * .37),
    color-mix(in oklch, var(--_fg), var(--_bg) 96%) calc(var(--_position) + var(--_spread) * .44),
    var(--_bg) calc(var(--_position) + var(--_spread) * .5)
  ) 0 0 / var(--_bg-width) 100% no-repeat;
  animation: 1s linear infinite backwards tw-shimmer;
  animation-duration: calc((var(--_duration) + var(--_repeat-delay)) * 1ms);
}

@keyframes tw-shimmer {
  0% { background-position: 100% 0 }
}
/* Defaults: --shimmer-track-height: 200px; --shimmer-angle: 15deg */
/* Speed var --shimmer-speed defaults to 200; duration auto-computed */
```

---

## Gradient / palette values

```
Background:          #fafaf9  (warm near-white, almost cream)
Surface secondary:   #f2f1f0
Surface tertiary:    #e5e5e3
Text primary (ink):  #0f0e0d  (warm near-black, not pure black)
Text secondary:      #524f49
Text muted:          #6e6a65
Ink hover:           #33312c

Button shimmer:      135deg, #ffffff2e → #0000 50% → #0000000f
Accents (semantic):  green-500 oklch(72.3% .219 149.579) 
                     violet oklch(38% .189 293.745)
                     rose oklch(41% .159 10.272)
```

Color language: warm-neutral base (stone/sand), no pure black, all toned slightly warm. Single-hue accent per feature state.

---

## How to rebuild in Next.js + R3F

1. **Word-stagger entry**: Split `<h1>` text into word spans on mount; animate each with `motion` (framer-motion) `initial={{ y: "105%", opacity: 0 }}` inside an `overflow-hidden` wrapper. Stagger via `transition={{ delay: 0.12 + index * 0.05 }}`. House easing: `cubicBezier(0.23, 1, 0.32, 1)`.

2. **Shimmer text/button utility**: Port the CSS above verbatim as a Tailwind plugin or a CSS module. The technique uses `@keyframes tw-shimmer` + `background-position` animation — zero JS, zero canvas. Apply `color-mix(in oklch, ...)` for the gradient stops exactly as shown.

3. **DOM app-window mockup**: Build the hero "product screenshot" as real JSX/HTML (no image, no canvas). The scale trick for full-bleed: `style={{ transform: 'scale(calc((100cqw - var(--gap)) / 36rem))' }}` inside a `container-type: inline-size` parent. Carousel of messages uses a `useInterval` that rotates DOM children and animates translateY via Framer Motion.

4. **IntersectionObserver gate**: All hero animations start only when 25% of the element is visible — wrap in a `useInView` hook (framer-motion) with `amount: 0.25`, add `once: true`. Initial delay 1200ms for carousel start.

5. **Typewriter**: Pure `requestAnimationFrame` loop at 28ms/char, no library needed. Hold duration formula: `Math.min(2400, 600 + text.length * 18)` ms. Exit by fading the wrapper opacity, then cycle on `setTimeout(350)`.
