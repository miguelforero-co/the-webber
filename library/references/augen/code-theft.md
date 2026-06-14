# augen.pro — code theft (2026-06-12)

## Stack identified

| Layer | Library / Version |
|---|---|
| Framework | Nuxt 3 (Vue 3, SSR) |
| CMS | Storyblok (assets served via a.storyblok.com CDN) |
| Scroll | **Lenis** (smooth-scroll, inlined in entry bundle) |
| Animation | **GSAP** (ScrollTrigger + core, inlined in entry bundle) |
| Fonts | PP Neue Montreal — weights 300 (Light) + 350 (Book), self-hosted WOFF2/WOFF at `/fonts/` |
| WebGL / shaders | **None** — zero hits for gl_FragColor, THREE, createShader, Unicorn Studio, Rive, Spline |
| Hero visual | Full-width static image (PNG via Storyblok), no canvas/video |

No shader code found. Hero is a photo served through Storyblok CDN at multiple responsive breakpoints.

## Hero composition (DOM)

```
<section class="home-hero">          /* background:#fdfdfd; overflow:hidden; position:relative */
  ::before                           /* linear-gradient(0deg,#fdfdfe,rgba(253,253,254,0)); 
                                        bottom overlay; height:22% mobile / 55% desktop;
                                        opacity:.78; z-index:1 — bottom-edge fade to white */
  <div class="home-hero-container">  /* min-height:100svh; starts opacity:0, visibility:hidden
                                        — GSAP autoAlpha reveal on load; z-index:1 */
    <div class="head">               /* desktop-only email link with animated arrow icon */
    <div class="content">            /* grid-column 1/3 desktop; text + CTA */
      <div class="content-inner">    /* centred mobile, left-aligned desktop */
        <svg class="logo">           /* inline SVG wordmark */
        <h1>                         /* heading copy */
        <p>                          /* subhead */
        <a class="link">             /* pill CTA */
    <div class="media">              /* right column, grid cols 3/end desktop */
      <img data-nuxt-pic>            /* Storyblok responsive image, 768–3200px srcset */
    <div class="scroll-indicator">   /* "Scroll" label + animated line */
  </section>
```

Hero image: `https://a.storyblok.com/f/274239/1456x816/aba6425720/homepage-hero.png`
(served as WebP at 768 / 900 / 1000 / 1100 / 1300 / 1536 / 1600 / 1800 / 2000 / 2200 / 2600 / 3200 px wide)

## Stolen motion code (GSAP + Lenis)

### Lenis instantiation (from entry bundle)

```js
// Extracted Lenis defaults found in bundle
new Lenis({
  lerp: 0.1,           // smoothing factor
  wheelMultiplier: 1,
  touchMultiplier: 2,
  smoothWheel: true,   // enabled
  // syncTouch: false (default — separate lerp for mobile)
  // syncTouchLerp: uses syncTouchLerp option when touch
})
```

### GSAP hero entrance (reconstructed from bundle)

The hero container starts with `opacity:0; visibility:hidden` (autoAlpha:0) and gets revealed
on mount. Duration values found: `0.5` and `0.8` seconds.

```js
// Hero entrance — autoAlpha reveal
gsap.to(".home-hero-container", {
  autoAlpha: 1,       // sets both opacity and visibility atomically
  duration: 0.8,
  ease: "none",       // linear — matches "ease: i.ease || 'none'" in bundle
})

// ScrollTrigger.create is called for section animations
// Scroll-based: scrub implied (gsap.to with trigger + scrub pattern)
ScrollTrigger.create({
  trigger: element,
  start: "top bottom",
  // scrub: true (inferred from pattern in bundle)
})
```

### Page transition (Nuxt router)

```css
/* Route change: blur-out / blur-in */
.page-enter-active,
.page-leave-active {
  filter: blur(0);
  transition: opacity 0.6s, visibility 0.6s, filter 0.5s;
}
.page-enter-from,
.page-leave-to {
  filter: blur(6px);
  opacity: 0;
  visibility: hidden;
}
```

## Gradient/palette values found

```js
// CSS custom properties from entry.Chk8IHzY.css
--color-black:        #000000
--color-offBlack:     #0f1012   /* near-black, primary dark bg */
--color-greyDark:     #1d1e20
--color-greyLight:    #efefef
--color-greyLighter:  #f8f8f8
--color-offWhite:     #f2f2f4   /* warm off-white */
--color-white:        #ffffff
--color-blue:         #0071e3   /* accent / CTA */
--color-green:        #00b982
--color-orange:       #ff5102
--color-yellow:       #fca311
--font-base:          "PP Neue Montreal"
```

Hero background: `#fdfdfd` (near-white).
Bottom-edge gradient: `linear-gradient(0deg, #fdfdfe, rgba(253,253,254,0))` — white bottom-fade.

Section backgrounds cycle: `#fdfdfd` hero → `#efefef` grey-light → `#0f1012` off-black → `#f2f2f4` off-white → `#0f1012` off-black → `#0071e3` blue.

## How to rebuild in Next.js + R3F

1. **Skip R3F entirely** — augen uses no WebGL. The hero is a plain `<img>` at full viewport height with a CSS bottom-fade overlay (`::before` with `linear-gradient`).
2. **Lenis**: `npm install lenis` — initialize in a `useEffect` with the exact params above (lerp:0.1, wheelMultiplier:1, touchMultiplier:2). Wire to `gsap.ticker` for GSAP ScrollTrigger compatibility.
3. **GSAP hero entrance**: set hero wrapper to `visibility:hidden; opacity:0` via inline style, then `gsap.to` with `autoAlpha:1, duration:0.8` on mount (after fonts load). This prevents FOUC.
4. **Page transitions**: wrap pages in a `<motion.div>` (Framer) or use Next.js `<Transition>` with the blur CSS values extracted above (`filter:blur(6px) → blur(0)`, 0.5–0.6s).
5. **Type**: PP Neue Montreal Book (350) is the workhorse weight — buy from Pangram Pangram or use a licensed CDN. The light weight (300) is used for display-scale text only.
