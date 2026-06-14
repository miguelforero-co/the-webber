---
project: Portfolio-2026
direction: "The System — one canvas, three modes, single window"
approved: go (Miguel 2026-06-13: "go, avance mi hermano, me avisa" — waived Checkpoint 2, reviews the COMPLETE result; quality via studio agents)
---

## Stance
Miguel's portfolio is a coherent **interactive system**, never a hero page. ONE living canvas that switches between three **modes** — Design / Builder / Personal — via immersive editorial transitions; inside a mode you discover work through motion (hover/scroll), and any project or app opens into a **single modern OS-style window at a time** (three.js + GSAP). The iconic element is the **mode-canvas itself**: a living color field that re-tints and re-forms per mode and per project, so the medium proves "this person designs AND builds." Discovery stays effortless (he is an experience designer): clear labels, redundant inputs, one consistent interaction grammar everywhere. NO split text-left/visual-right hero, anywhere — banned.

## Palette
Role family (base + lights + darks + accents + gradients). Color is the SIGNAL of the system: a quiet warm-paper chrome lets each mode/project glow in its own authored hue (Phantom re-tint mechanic). Non-amber, non-cobalt-navy.

| Role | Hex | Source |
|---|---|---|
| canvas base (system chrome) | `#F0EBE1` | Cappen warm authored neutral + Creative-Nights cream (bench R2 analysis) |
| ink (type) | `#16130F` | Creative-Nights / Cappen near-black |
| paper-light | `#F8F5EE` | tint of base |
| engine-dark (window/canvas depth) | `#141119` | authored deep (plum-leaning, not navy, not pure black) |
| **Design mode signal** | `#2D5BFF` electric blue | Creative-Nights electric blue (bench R2) |
| **Builder mode signal** | `#E0457B` magenta | plum/magenta family (opt-3, Miguel did not reject) |
| **Personal mode signal** | `#F2603F` coral | Creative-Nights coral (red-orange; NOT amber/gold — distinct hue, deliberate per anti-amber rule) |
| per-project accent | varies | each Design project carries its own hue (Arnaud/Phantom lineage) |

**Dominance:** base/ink carry 90% (chrome, type, frame). The mode signal floods only on transitions, hovers, and the active window's edge — color as event, never wallpaper. Gradients are mode-signal→engine-dark, glossy/material-bound (never flat fills).

## Typography
Protagonist + workhorse + mono, all free (Fontshare/Google), none banned, none reused across studio projects (anti-convergence — see check below). In-browser type animation is a motion signature (Miguel §3).
- **Display (protagonist):** **Boska** (Fontshare) — high-contrast flared serif with real character; carries name, mode titles, big editorial moments. Source: Fontshare current-editorial usage; verify against Typewolf at critique.
- **Workhorse (UI/body):** **Supreme** (Fontshare) — clean modern grotesque, neutral but not Helvetica/Inter. Pairing rationale: serif-display-for-authorship × grotesque-for-structure (Norm/Mercury contrast principle).
- **Mono (data/telemetry only, ≤5% viewport):** **Spline Sans Mono** (Google) — the "I build" signal, confined to coordinates/labels/system-chrome (Linear's mono-confinement law).
- **Scale (base-8):** 96/64/40/28/20/16/13 with line-heights 1.0/1.05/1.1/1.3/1.5; mode titles at display scale, body at 16-20.

## Grid & spacing
Full-bleed canvas (no centered 1200px column — this is a system, not a document). Content floats on the canvas in framed windows/panels positioned by design, not a rigid grid. Spacing base-8 (8/16/24/40/64/96). Rhythm is spatial/stateful, not vertical-section stacking — compression in the chrome, breath in the canvas.

## Motion language (protagonist — Rule #1)
Personality: **alive but composed** — ambient always-breathing detail (Miguel §6), springy editorial easing on intent, never uniform fade-up. Stolen easings (named per value in motion.md). Core moves:
- **Mode transition:** immersive — the canvas re-forms and re-tints between modes (GSAP timeline; Codrops Sticky-Grid blueprint).
- **Hover (discover):** project reveals a looping preview that tracks the cursor with spring lag + page re-tints to project hue (Phantom / Gusta).
- **Open window (single):** clicked item travels & grows into the one window via GSAP **Flip** (shared-element); siblings fade; close reverses (Dennis Snellenberg / Codrops Flip).
- **Cursor:** a living token that morphs to context (label/arrow) and can carry a physics sticker/gif cluster (Abeto) — generated imagery as motion.
- **NEVER:** whole-screen-scrolls-with-everything award style; uniform fade-up; hover scale(1.05). Reduced-motion variant mandatory.

## Imagery & illustration (tiers — a menu, declared)
- **T1 SVG/icon system:** hand-written geometric UI icons + a generated-then-traced wordmark treatment of "MF/Miguel Forero" (the M-monogram evolves; gpt-image-2 → trace, never raw hand-SVG).
- **T2 generated imagery as living resource:** gpt-image-2 stills used as project plates, looping preview frames, sticker/gif motion elements on the cursor, mode ambient textures. style.json in the illustration phase.
- **T3 project case imagery:** mock NDA-safe plates per design case + real Dribbble shots as authentic stand-ins; Builder apps get real product-UI frames (Dock etc.).
Photography/illustration treatment is a token: editorial, color-graded to the mode signal.

## Anti-list (what this must NOT look like)
1. A split hero (text left / element right) — BANNED, the literal landmine.
2. A retro OS / Windows-XP pastiche (modern windowing only).
3. A 3D explorable game-world (Bruno-Simon lineage) — out.
4. Amber/gold "Claude" accent or cobalt-on-navy "vibecode" palette.
5. Inter / Helvetica / Space Grotesk anywhere.
6. A dev-SaaS dashboard / blueprint / terminal aesthetic.
7. Static, short, lazy layout — there is always something breathing.
8. The single-shader-bolted-onto-a-normal-layout move (the lab mistake).

## Decisions-log check
No unjustified reuse. Hero structure "one-canvas-with-modes + single OS window" is NEW vs all prior rows (photo / illustrated / dashboard / Y2K-boot / type-as-landscape / criterion-field). Display **Boska** and workhorse **Supreme** unused in any prior row. Palette anchors (warm-paper chrome + tri-mode blue/magenta/coral signals) do not reuse any prior anchor; warm-paper base shares a family with taller-vega's #F4F0E8 but plays a different ROLE (system chrome framing live color windows, not a photo ground) and the build is color-as-signal which taller-vega was not — justified. Banned amber + cobalt-navy explicitly avoided (criteria precedent).
