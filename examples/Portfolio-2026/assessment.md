---
project: Portfolio-2026
date: 2026-06-13
build: from-scratch
stack: "Next.js (App Router) + React Three Fiber + GSAP, deploy Vercel"
---

# Assessment — Portfolio-2026

## Salvage inventory

| Item | Found | Verdict | Notes |
|---|---|---|---|
| Copy | Mock cases ("Finova", fake stats) + nav labels | **discard** | All placeholder. Real positioning/bio now lives in `about-source.md` (use that). |
| Imagery | Unsplash stock + Spline iframe hero | **discard** | Stock has no rights/relevance. Spline scene is a *candidate source*, not a keeper (bench decides hero). |
| Logo / brand | M-monogram **SVG** (inline, white) in `index.html` nav | **keep (as candidate)** | The only real identity asset. Vector, clean. Keep on hand; direction phase decides keep/evolve/replace. |
| Current site | 302-line `index.html`, 575-line `style.css`, 64-line `script.js` | **discard** | Generic dark portfolio: `#0a0a0a` bg + indigo `#6366f1` accent (an AI-slop tell), Space Grotesk, IntersectionObserver reveal-on-scroll, transparent fixed nav, logo marquee. Flat, catalog-grade — the exact anti-pattern Rule #1 forbids. Nothing structural worth inheriting. |
| Social links | `helper.md`: LinkedIn, Instagram, X, Dribbble | **keep** | Real. Already captured. |
| Domain / analytics | None found in repo | **n/a** | No migration constraints. Vercel now authenticated → clean deploy target. |

**Overall: from scratch.** The existing experiment is a starting *idea* (Spline 3D + marquee + cases), not reusable code. Salvage = M-monogram SVG + real content/links only.

## Stack decision — Next.js (App Router) + React Three Fiber + GSAP

**Justification.** Project Rule #1 makes *bespoke motion the deliverable*, not decoration: live coded 3D (three.js), unique scroll and navigation, an interaction that itself proves "I build." That requirement alone pushes past plain HTML/CSS/JS and past Astro-with-light-islands. Two serious candidates remain: **Vite + vanilla three.js/GSAP** vs **Next.js + React Three Fiber (R3F) + GSAP**.

I'm choosing **Next.js + R3F + GSAP** because the site is not only a 3D hero — it's three content territories that keep growing (curated design cases, a builder's **Lab** that Miguel will extend with real AI projects, a personal layer) plus the signature **modal project view** (open project → window, not new page). That app-like, component-and-routing-heavy shape is where React earns its keep:

- **R3F + drei** give declarative, composable three.js — bespoke shaders still drop into a client component with raw WebGL where native control is needed, so we lose no ceiling.
- **GSAP + ScrollTrigger** handle the unique scroll/timeline motion in either stack; pairs cleanly with R3F via a shared ticker.
- **App Router intercepting/parallel routes** model "open project as a modal overlay, URL still shareable, no full nav" natively — exactly the candidate UI pattern, without hand-rolling history state.
- **Component model** suits the Lab's repeating project cards and the future real-content swap (mock → real) without a rebuild.
- **Vercel** is authenticated this session → first-class deploy, preview URLs per direction.

This is "one level up" from the minimum, justified by motion-as-deliverable + growing app-like content — not two levels (we are not adding a CMS/db; content stays as typed local data/MDX for now). Performance discipline (lazy-load the 3D, reduced-motion variant, code-split the Lab) is a build-phase requirement, tracked in motion.md and critique.

**Libraries to confirm at build:** `three`, `@react-three/fiber`, `@react-three/drei`, `gsap` (+ ScrollTrigger), `lenis` (smooth scroll, pairs with GSAP), `next` + `tailwindcss`. Spline embed available as a fallback 3D source if a bench direction calls for it.

## Open gaps (content to produce)

- **Hero / signature interaction** — does not exist; bench invents it (flags heavy motion + likely illustration/3D asset work).
- **Design case imagery** — ML + studio-site + apps ship as **mock**; need generated/placeholder preview plates + the modal image-scroll columns. Real Dribbble shots exist as authentic stand-ins (`about-source.md`).
- **Lab project cards** — Dock + transcription tool real; 4 placeholder slots need invented names/visuals.
- **Personal/off-hours content** — playlist/reading/hobbies not yet gathered (IG/X scrape deferred).
- **Illustration/3D style** — undefined; flags the **illustration phase** once direction locks a visual language.
- **Identity decision** — keep/evolve/replace M-monogram → direction phase.
- **Copy** — all English copy (hero, case narratives, About from `about-source.md`, Lab descriptions) written in build.

No gate — proceeding to bench.
