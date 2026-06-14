# semaloop.com — code theft (2026-06-12)

## Stack identified

| Layer | Library / Version |
|---|---|
| Framework | Next.js (App Router, Turbopack) |
| Animation | **Framer Motion** (whileInView, AnimatePresence, motion components) |
| Fonts | **PP Mori** Regular + Semibold (self-hosted WOFF) + **Geist Mono** (variable WOFF2) |
| Hero visual | **Autoplay video** — `.webm` primary, `.mp4` fallback, poster `.webp` |
| WebGL / shaders | **None** — zero hits for THREE, gl_FragColor, GLSL, Unicorn Studio, Spline |
| "Rive" hits | False positives — all matches were `getDerivedStateFromError` (React internals) |
| Logo marquee | CSS `@keyframes marquee` — pure CSS, no JS |

## Hero composition (DOM)

```
<main class="mx-auto flex max-w-[1200px] flex-col gap-10 py-10 md:gap-16 md:py-16">
  <section class="flex flex-col gap-8">
    <nav>                              /* logo + Blog / Careers pill buttons */
    <h1 class="text-h1 font-semibold text-content-primary text-balance lg:text-pretty">
    <form>                             /* email CTA inline — rounded-full pill, brand-primary submit */
    <div class="relative w-full">
      /* social proof logos — inline-flex marquee strip, CSS-animated */
    <section class="relative overflow-hidden rounded-lg aspect-[4/3] md:aspect-auto">
      <div class="pointer-events-none absolute inset-0 z-10 md:hidden"
           style="background:radial-gradient(circle at 100% 100%,rgba(0,0,0,.05) 0%,transparent 10%)">
        /* mobile vignette bottom-right corner */
      <video class="h-full w-full object-cover [object-position:calc(50%+30px)_50%]
                    md:object-contain md:object-center"
             autoPlay loop muted playsInline preload="auto"
             poster="/hero/poster.webp">
        <source src="/hero/semaloop-hero-video-v3.webm" type="video/webm" />
        <source src="/hero/semaloop-hero-video-v3-compressed.mp4" type="video/mp4" />
      </video>
    </section>
  </section>
```

Key layout decision: hero video is **not full-bleed**. It lives inside a `max-w-[1200px]` container alongside the copy. Mobile: `aspect-[4/3]`, desktop: natural height. Object-position shifts right by 30px (`calc(50%+30px)`) on mobile to frame the subject.

## Stolen motion code (Framer Motion + CSS keyframes)

### Framer Motion easing constants

```js
// oN — the primary ease used for most UI transitions
const ease = [0.32, 0.72, 0, 1]   // fast-in, snap to rest (custom cubic-bezier)

// Other easings found in bundle:
// [0.4, 0, 0.1, 1]   — standard material-style ease
// [0.25, 0.1, 0.35, 1] — gentle ease-in-out
// "easeOut"           — Framer named ease
// "ease"              — CSS default
```

### Framer Motion animation params (verbatim from bundle)

```js
// Nav border reveal on scroll
animate={{ height: isScrolled ? 64 : 10, borderColor: isScrolled ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)" }}
transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}

// Generic opacity fade
animate={{ opacity: +!!isVisible }}
transition={{ duration: 0.3 }}

// Page section / card enter (inferred from whileInView usage)
initial={{ opacity: 0, y: 20 }}   // y values found: 1,2,3,5,13,100,110
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}

// Slide in from side (x-axis variants)
initial={{ x: -100 }}  // or x: -20, x: -90
animate={{ x: 0 }}
transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}

// whileInView scroll trigger — triggers once, "some" threshold
viewport={{ once: true, amount: "some" }}
```

### CSS keyframes (verbatim from 0bka0jc2oxfx9.css)

```css
/* Floating UI agent indicator — two-axis movement */
@keyframes agent-float-move {
  0%,  15% { transform: translate(0) }
  33%, 48% { transform: translate(12px) }
  67%, 82% { transform: translate(12px, -12px) }
  to       { transform: translate(0) }
}
.animate-agent-float-move { animation: 6.6s ease-in-out infinite agent-float-move; }

/* Subtle vertical bob for idle state */
@keyframes agent-float-idle {
  0%, to  { transform: translateY(0) }
  50%     { transform: translateY(-2px) }
}
.animate-agent-float-idle { animation: 2.5s ease-in-out infinite agent-float-idle; }

/* Fade in utility */
@keyframes fade-in {
  0%  { opacity: 0 }
  to  { opacity: 1 }
}
.animate-fade-in { animation: 0.3s ease-out both fade-in; }

/* Scale + fade pop */
@keyframes pop-in {
  0%  { opacity: 0; transform: scale(0.75) }
  to  { opacity: 1; transform: scale(1) }
}
.animate-pop-in { animation: 0.35s ease-out 0.15s both pop-in; }

/* Logo marquee strip — runs left infinitely */
@keyframes marquee {
  0%  { transform: translate(0) }
  to  { transform: translate(-33.333%) }  /* strip is 3× content width */
}
.animate-marquee { animation: 25s linear infinite marquee; }

/* Cursor blink */
@keyframes cursor-blink {
  0%,  49.99% { opacity: 1 }
  50%, to     { opacity: 0 }
}
.animate-cursor-blink { animation: 1s steps(2, jump-none) infinite cursor-blink; }
```

## Gradient/palette values found

Full design token set extracted from CSS:

```js
// Brand
--brand-primary:       #28775c   /* dark teal-green — CTA, links */
--brand-secondary:     #ff52a2   /* hot pink — accent */

// Content (text)
--content-primary:     #1a1a1a   /* near-black body text */
--content-secondary:   #1a1a1a66 /* 40% opacity — de-emphasized */
--content-invert:      #ffffff   /* text on dark */
--content-invert-sec:  #ffffff80 /* 50% white */

// Surfaces (backgrounds)
--surface-primary:     #f3f3f0   /* warm off-white — main bg */
--surface-secondary:   #e6e5e0   /* slightly darker warm grey */
--surface-tertiary:    #b3c1b9   /* muted sage — mid tone */

// Border
--border:              #1a1a1a1a /* 10% black — hairline */

// Palette note: NO dark mode. All sections use off-white variations.
// Hero overlay (mobile only): radial-gradient(circle at 100% 100%, rgba(0,0,0,.05) 0%, transparent 10%)
```

## How to rebuild in Next.js + R3F

1. **No WebGL needed** — semaloop is 100% CSS + Framer Motion. The "motion" feel comes from tight cubic-bezier easings, not physics or canvas.
2. **Video hero**: use `<video autoPlay loop muted playsInline>` with `object-cover` and an explicit `poster`. Serve `.webm` first, `.mp4` fallback. The `[object-position:calc(50%+30px)]` offset trick keeps subject framing across breakpoints — steal it verbatim.
3. **Marquee logos**: three copies of the logo strip side-by-side in DOM, run `@keyframes marquee` at `translate(-33.333%)` so loop is seamless. 25s linear. No JS required.
4. **Floating indicator badge**: `agent-float-move` (6.6s) + `agent-float-idle` (2.5s) running simultaneously on the same element — the X/Y offsets (12px each) are small enough to feel "natural breathing" without looking cheap.
5. **Framer Motion enters**: every section uses `whileInView={{ opacity:1, y:0 }}` with `initial={{ opacity:0, y:20 }}`, `viewport={{ once:true }}`. Primary ease throughout: `[0.32, 0.72, 0, 1]` at `duration:0.6`. Nav border transition uses same ease at `duration:0.3`.
