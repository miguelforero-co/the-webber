# arcade.software — code theft (2026-06-12)

Source: https://www.arcade.software/
Platform: Webflow (data-wf-site="61d72a2cda50bc679e28766b")

---

## Stack identified

| Layer | Technology |
|---|---|
| CMS/build | Webflow |
| Hero background | **UnicornStudio** (`v1.4.34`, loaded via CDN) |
| Scroll animations | **GSAP ScrollTrigger** (`gsap/3.15.0/ScrollTrigger.min.js` via CDN) |
| Fonts | Inter (300–700), Geist Mono (400), Press Start 2P — via Google Fonts WebFont loader |
| Icons | SVG inline (no image model used) |
| Analytics | GTM + GA4 + HubSpot |

No Three.js, no raw WebGL, no Rive, no Lenis. Animation is 100% UnicornStudio + GSAP.

---

## Hero composition

- Full-bleed dark section (`section.is-new-hero.default-hero.fullsize-hero`), background handled by UnicornStudio canvas
- Type sits over the UnicornStudio matter — headline (`h1#h1-first-line`) centered, large, white
- Below h1: URL-to-demo input form (CTA is the form itself, not a button)
- The UnicornStudio embed div lives **behind** the hero content stack as a `section-bg hero new-home-2026` sibling below the content wrapper
- UnicornStudio DPI: 1.5, scale: 1, production mode: true
- No video, no canvas managed by their own code — entirely delegated to UnicornStudio runtime

---

## Stolen: UnicornStudio embed pattern

```html
<!-- Step 1: init snippet in <head> or end of <body> -->
<script>
!function(){
  if(!window.UnicornStudio){
    window.UnicornStudio={isInitialized:!1};
    var i=document.createElement("script");
    i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.34/dist/unicornStudio.umd.js";
    i.onload=function(){
      window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)
    };
    (document.head||document.body).appendChild(i)
  }
}();
</script>

<!-- Step 2: embed target div, pointing at exported .json.txt from UnicornStudio -->
<div
  data-us-dpi="1.5"
  data-us-project-src="https://your-cdn.com/your-scene.json.txt"
  data-us-scale="1"
  data-us-production="true"
  class="gradient-inside"
></div>
```

Arcade's actual scene JSON:
`https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6925e7e67fbf03fdf0bd48bf_aleks.json.txt`

---

## GSAP scroll animation easing values

From the schunk bundle — Webflow's standard tram library + GSAP:

```js
// GSAP ease strings in use (from bundle)
"ease-out-expo"   // cubic-bezier(0.190, 1, 0.220, 1)  — fast-in, floats to stop
"ease-out-quint"  // cubic-bezier(0.230, 1, 0.320, 1)  — slightly softer expo
"ease-out-back"   // cubic-bezier(0.175, 0.885, 0.320, 1.275) — slight overshoot
"ease-in-out-cubic" // cubic-bezier(0.645, 0.045, 0.355, 1)

// ScrollTrigger loaded from:
// https://cdn.prod.website-files.com/gsap/3.15.0/ScrollTrigger.min.js
```

---

## Gradient / palette values found

```css
/* CSS custom properties from :root */
--arcade-dark: #111827;        /* near-black, site background */
--primary-700: #182fa5;
--primary-600: #2142e7;        /* brand blue, CTA */
--primary-500: #4460ed;
--neutral-50: #f9fafb;
--white: #ffffff;
--gold: #fdbc15;
--red: #e53125;
--green: #3aaf57;

/* Hero gradient (inline in hero section CSS) */
background-image: linear-gradient(#3c50f899, #3c50f899),
  url(https://cdn.prod.website-files.com/.../grid-large-blue.svg);

/* Card fade overlays */
background-image: linear-gradient(#eee0 20%, #eeeeee80 30% 70%, #eee0);

/* General fade-to-white utility */
background-image: linear-gradient(#fff0, #fff);

/* Hero gradient wrapper classes (no computed values exposed in CSS — delegated to UnicornStudio scene) */
/* .home-hero_gradient-background, .home-hero_gradients-wrapper */
```

---

## How to rebuild in Next.js + R3F

- **UnicornStudio embed**: paste the init snippet into a `<Script strategy="afterInteractive">` in Next.js `_document` or layout; render the `data-us-project-src` div inside the hero section. Export the scene from unicorn.studio as JSON. No R3F needed for this layer.
- **Scroll animations**: load GSAP + ScrollTrigger via npm (`gsap` package); initialize ScrollTrigger in a `useEffect` with a `useRef` on the section. Arcade uses only standard ScrollTrigger (no MotionPath, no SplitText).
- **Font loading**: swap WebFont.load for Next.js `next/font/google` with `Inter` and `Geist_Mono` — same weights (300/400/500/600/700 for Inter, 400 for Geist Mono).
- **Color tokens**: define the CSS vars above in `globals.css` `:root` — `--arcade-dark: #111827`, `--primary-600: #2142e7` are the two load-bearing brand values.
- **Hero structure**: full-bleed section with `position: relative; isolation: isolate;` — UnicornStudio canvas as `position: absolute; inset: 0; z-index: 0`, text content at `z-index: 1`. No video texture; UnicornStudio owns the motion.
