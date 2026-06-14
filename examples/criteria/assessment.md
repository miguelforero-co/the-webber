---
project: criteria
date: 2026-06-12
phase: assessment
verdict: from-scratch
stack: next.js
---

# Criteria — Assessment

## Salvage inventory

Blank slate confirmed in brief (§4). Each item verified against "only the name exists":

| Item | State | Verdict |
|---|---|---|
| Copy | None. Tagline/value-prop to be written by The Studio from the brief. | **produce** |
| Photography / imagery | None. Dark-lab + generative direction → imagery will be generated (hero piece, agent-representation system), not stock. | **produce** |
| Logo & brand manual | None. Only the wordstring "Criteria." Nothing to token-extract. | **produce (brand phase)** |
| Current site | None. No structure, SEO equity, or components to inherit. | **n/a** |
| Domain / analytics | Not provided; assume greenfield. Flag to Miguel before launch. | **open** |

**Overall: from scratch.** Nothing survives because nothing exists — which is the ideal condition for a flagship: zero legacy compromises.

## Stack decision → Next.js

**Choice: Next.js (App Router) + Tailwind + Motion + React Three Fiber/Three.js for the hero.**

The brief pushes three requirements that, *together*, land above Astro's comfort zone. (1) **Motion as protagonist** — a living generative/3D hero (R3F/Three.js, possibly Spline) plus a fine site-wide motion system; this is a React-ecosystem job (Motion/Framer, R3F, drei). (2) **Bilingual ES/EN** with a switcher and copy-length parity across a multipage tree — first-class i18n routing and shared layout state. (3) **Investor-grade hybrid architecture** — a cinematic long-scroll home plus deep per-industry sub-pages sharing components, navigation, and the motion system. Astro could statically host the marketing pages, but the protagonist hero + app-like motion choreography spanning pages is exactly the "heavy interactivity / React ecosystem (Motion, R3F)" row in the decision table. Per "as simple as possible, as hero as needed" and the one-level-up rule, Next.js is the correct single step up — not two (no need for a backend/DB; content stays static/curated via local content, MDX or typed data files). Static export stays available where pages don't need server rendering, preserving speed; the hero loads lazily/conditionally with a reduced-motion fallback to protect the performance budget.

**Rejected:** plain HTML/JS (can't carry the motion system or i18n cleanly); Astro (viable for the pages, but fights the React-native protagonist hero — upgrading mid-build costs more than starting here).

## Open gaps (content to produce)

- **Copy** — full bilingual ES/EN: hero thesis, per-industry agent descriptions, "how we build agents with criterion," demo CTA, about. *Written in build from the brief.*
- **Brand system** — wordmark (Criter‑**IA**), icon system, palette, typography → **brand phase (required, pre-direction).**
- **Hero generative piece** — concept + execution embodying "agents with criterion." → flagged for direction (concept) + build (implementation).
- **Agent-representation system** — consistent visual identity per industry agent (replaces packaging as the brand-application surface). → **flags the illustration phase.**
- **Imagery** — any supporting plates/textures for the dark-lab world. → illustration phase.
- **Domain / analytics** — confirm with Miguel before launch.

→ Proceed to **bench** (freshness sweep first, then references for dark-lab anti-convergence + the hero-piece concept).
