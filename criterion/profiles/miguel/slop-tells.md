# AI Slop Tells — Living Blocklist

> Status: **living document**. Every critique pass may propose new tells (flagged `proposed`).
> Miguel ratifies or rejects proposals during the retro phase. Ratified tells are law:
> a single occurrence in a final preview is a critical, blocking issue.

Sources: Miguel's professional criterion; Anthropic frontend-design skill blocklist (verified, see `research/2026-06-11-foundation.md`); ui-ux-pro-max anti-pattern lists (verified).

## Typography tells

- Default AI fonts: **Inter, Roboto, Arial, system-ui as display type** — and **Space Grotesk**, the classic AI-convergence font. Distinctive type is allowed to be popular, but it must come from an analyzed reference, not from model defaults.
- **A single italicized word in the hero headline** ("Design that *flows*").
- **Em dashes scattered through marketing copy** — an LLM writing tell that bleeds into design copy.
- Fake-gradient text on every headline.
- Letter-spacing tightened to -0.04em on everything regardless of typeface.
- **Generic "X Grotesk" stand-in for brand type instead of the actual analyzed-reference face** (proposed — criteria, 2026-06-12, Miguel: "grotesk? ¿qué pasó con las referencias?"). A wordmark/brand set in a convenient free grotesk substitute (Schibsted/Hanken/etc.) when the reference called for a specific face (PP Neue Montreal, Suisse Intl, Aeonik, Roobert) reads as default. Use the real reference face — or, for the mark itself, GENERATE wordmark options with gpt-image-2 and pick — never typeset the brand in a generic stand-in to "show the idea." (Space Grotesk remains hard-banned above.)
- **Hand-drawn SVG brand mark / isotype** (proposed — criteria, 2026-06-12, Miguel: "se ve vibe coded"). Reinforces imagery-tiers Tier-1: brand marks are GENERATED with gpt-image-2 (flat, single-color, per brand-prompting §2) then traced — never hand-authored in SVG, which reads vibe-coded. Only the simplest geometric UI icons may be hand-written.

## Color tells

- **Purple/violet gradients**, especially purple-to-pink on white. The canonical AI look.
- Default **glassmorphism** (blurred translucent cards) without a contextual reason.
- Neon accents on near-black (#0A0A0A) "AI SaaS" look applied to non-AI brands.
- Evenly-distributed timid palettes — no dominant color, no committed accent.
- **Vibecode palette: one saturated cobalt/indigo accent on navy/near-black** (proposed — criteria, 2026-06-12, Miguel: "la paleta es de vibecode"). The default "AI startup" scheme tools reach for. A palette is only allowed if every value traces to an analyzed reference — never a default-feeling cobalt-on-navy.
- **Amber / rust / burnt-orange as the "safe" accent** (proposed — criteria, 2026-06-12, Miguel: "odié el amber, es típico de Claude"). Amber is Anthropic/Claude's own brand color and the model's default reach — it reads as AI-generated. Don't pick it unless an analyzed reference demands it; it is NOT a neutral choice.
- **Famous-brand palette clone — esp. cream + coral (Anthropic/Claude's own identity)** (RATIFIED — dental-kids/BRAVA v1, 2026-06-14, Miguel: "el color base es el coral de Claude"). Reaching for a recognizable brand's palette (Anthropic cream+coral, Spotify green, Stripe purple…) reads as derivative AND as the model painting itself. The coral family (#D97757/#CC785C/#FF6B3D…) as a base/accent is the specific reach to avoid; mechanically flagged by `engine/slop-detector` (`claude-coral-palette`). Every palette value must trace to a FRESH analyzed reference, never a famous brand or a model default.

## Layout tells

- **Three identical feature cards** in a row, each with icon + title + two lines.
- **Generic centered hero**: badge on top, big headline, subhead, two buttons (primary + ghost), product screenshot below. The single most common AI layout.
- **Status/announcement badge above the hero headline** ("✦ Now in beta").
- **All-caps tracked mini-label (eyebrow) above the hero headline** (proposed — criteria, 2026-06-12, Miguel). The shouting uppercase kicker is a default AI-marketing reflex; his analyzed refs (medusa, taito, linear) use sentence-case, left-aligned section intros instead.
- **Split hero: copy hard-left / decorative interaction or visual hard-right** (ratified — criteria post-run, 2026-06-12, Miguel: "yo no quería sitios donde el hero a la izquierda y una imagen a la derecha. Eso fue exactamente lo que hizo… si crees que eso se gana un premio, eso te lo identifica mi papá"). Upgraded from proposed to RATIFIED and from dislike to BAN.
- **Cards with a solid colored border + faint tinted fill** (proposed — criteria, 2026-06-12, Miguel). Reads as template UI; analyzed refs use thin dividers / tab-underlines / quiet surfaces, not glowing bordered boxes.
- Bento grid applied by default to content that has no grid logic.
- Identical 80px section rhythm top to bottom — no compression, no expansion, no overlap.

## Content & iconography tells

- **Emojis used as icons** anywhere in the UI.
- **Sparkle ✨ iconography** to signal "AI features".
- **"Trusted by" logo bars** with invented or generic logos.
- Generic microcopy: "Supercharge your workflow", "Unlock the power of…", "Built for modern teams".
- Lorem ipsum or placeholder copy surviving into a final preview.

## Illustration & imagery tells

- **Generic AI-illustration look**: soft double drop-shadows, default vector-gradient sheen, no committed technique (ratified — Miguel, cafe-morena review). Illustration must come from a named tradition via style.json AND read at brand level.
- **Illustration at plate scale where brand iconography belongs**: a consumer brand needs an icon/graphic SYSTEM (marks, packaging, spot icons), not giant standalone images (ratified — Miguel).
- **No brand world**: physical-product brands shown without packaging/application mockups (ratified — Miguel).

## Laziness tells (ratified — Miguel, CALIBRATION §8/§12)

- **Static, short, lazy layouts**: no scroll animations, no interactions, no detail work. "Siempre debe haber algo en la pantalla medio moviéndose — un detalle."
- **No strong contrast changes** across the scroll — flat rhythm start to finish.
- **No bold choices** — a site where nothing was risked.
- **Sites resembling each other / the same resource recurring** — "el slop es la recurrencia del mismo recurso; significa falta de criterio."
- **Run-once entrance animations as the only motion** — "si entro y se fue, me la perdí." Prefer loops/ambient detail; run-once only for show/hide.
- **Motion that doesn't tell story** — an indicator that bounces for no reason, an image that hovers in place meaninglessly.
- **Character/mascot inconsistency across a set** (faces/proportions drift between poses).
- **Generated art used ONLY as framed photos** — never cut out, never at icon scale, never loose in sections.
- **No iconic element** — nothing anyone would remember the site by.
- **Building before the bench is CLOSED** (RATIFIED — criteria 2026-06-12 + Portfolio-2026 2026-06-13). Any palette/type/layout/wordmark produced before INGESTED analyzed references exist is model-default by definition — slop regardless of polish. **Hunting URLs is not a closed bench** (Portfolio-2026: 3 multi-agent hunts, ~700k tokens, zero ingested refs → slop). Bench is closed only with a FRESH 3-ring hunt + ≥6 `$WORKSPACE/<slug>/bench/refs/<site>/analysis.md` + a per-build-dimension steal map (`doctrine/gates.md` GATE 1) — references are hunted fresh every project, never pulled from a stored corpus. Direction/build BLOCKED until then, even when the client asks to "see something first" — satisfy that by closing the bench fast, never by skipping it.
- **Showing a build to the client without a critic-slop pass** (RATIFIED — Portfolio-2026, 2026-06-13: a ratified uppercase-eyebrow tell shipped straight to Miguel because the pass never ran). "Just the skeleton" / "client is frustrated, show fast" are not exceptions (`doctrine/gates.md` GATE 4).
- **Reacting to client frustration by BUILDING FASTER** (RATIFIED — Portfolio-2026, 2026-06-13). Substituting speed for process when the client is upset deepens the failure every time; the pipeline IS the anti-slop mechanism. Frustration → STOP, return to process (`doctrine/gates.md` GATE 0).

## Implementation & completeness tells (ratified — Miguel, criteria post-run 2026-06-12, CALIBRATION §13)

- **Cropped, contextless generated image pasted into a layout** — "una imagen sin contexto, recortada, pixelada, no juega con el fondo." A generated plate must blend with its ground (matched background, cutout, or full-bleed) or it doesn't ship.
- **Logo implemented invisible**: tiny lockup, wrong ground, no brand-scale moment anywhere — "el logo no se observa en ningún lado, se perdió toda esa identidad de marca." A good mark buried at implementation = brand failure.
- **Dead links in a final preview** — "un footer con nosotros, carreras, contacto, no llevan a nada. Si estábamos armando el sitio, estábamos armando el sitio." Every link resolves to a real page or the link is cut.
- **Missing primary conversion path** — the brief says "book a demo" and there is no demo form. The objective's form/flow is a SECTION, not a button to nowhere.
- **Research documented but not applied** — "hace una investigación, la documenta y se queda ahí." Analyses that don't visibly shape the build are slop-by-omission; static screenshots of animated references produce static imitations (steal the CODE).

## Motion tells

- Every element fading up on scroll with identical timing and easing.
- Hover scale(1.05) applied uniformly to every card and button.

## How to add a tell

1. A critique pass spots a recurring pattern not on this list → adds it under the right category with the flag `(proposed — <project>, <date>)`.
2. During retro, Miguel ratifies (flag removed) or rejects (entry deleted).
3. Ratified entries apply retroactively to all future critiques.
