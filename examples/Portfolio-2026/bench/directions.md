# Direction state — Portfolio-2026 (evolving through bench)

## DECISION LOG (Miguel, live through references)
- **R1 brief instinct:** "strong metaphor (OS / world)" — then REVOKED by Miguel after seeing real refs.
- **OS metaphor → OUT.** Reason: the fresh OS refs were all RETRO; he doesn't want a retro OS. As an EXPERIENCE designer he prioritizes easy UX, discovery, clear navigation — no gimmick, nothing complex.
- **3D explorable worlds → OUT.** Reason: "that's an animator's / modeler's thing, not my role."
- **EDITORIAL-MOTION → IN (locked).** He loves abundant SUBTLE animations. Loved Phantom's interactive ORB used to navigate projects ("quiero la misma orbe") — wants that FAMILY of editorial interactive resource, not the literal clone.
- **Mood/ground → COLOR WITH CHARACTER (locked).** Authored palette with real color, NOT black/white minimal, NOT dark-only. More personality, accepted more risk.
- **Signature interactive resource (hero object navigator vs all-over micro-motion vs both) → TBD after bench round 2.**

## ANTI-CONVERGENCE NOTE
Phantom's orb is famous and attributed — cloning it 1:1 is a slop tell. We hunt the navigator-object FAMILY (orb/sphere/blob/shape/WebGL nav) and design an ORIGINAL Forero version. Log final choice in library/decisions-log.md before lock.

## CONSTRAINTS CARRIED
- Project Rule #1: motion is the protagonist & the proof; nothing flat; not dev-SaaS/blueprint/vibecode.
- "Artist with technical know-how." Easy navigation/discovery (experience-designer bar).
- Three territories: curated design work · AI Lab (Dock + transcription + ~4 placeholders) · personal. Contact.
- Candidate (validate): project opens as a window/modal — small text left, image-scroll right.
- Stack: Next.js + R3F + GSAP + Lenis, Vercel.

## PHANTOM ORB — solved (buildable, makeable-ours)
Not a literal orb. R3F + vanilla three.js + GSAP: project thumbnails on a draggable FIELD with custom GLSL lens-distortion+vignette, driven by pointer-velocity "invisible forces"; color via per-particle colormap textures. Pattern = "one persistent reactive WebGL object/field = the project index." Codrops case study Jun 2025 documents it. Buildable recipes found: UntilLabs LUT-particle-sphere, ElevenLabs open-source Orb (gradient props), Codrops metaballs / vortex-glass-sphere / twisted-color-blob / audio-reactive-orb, Dorian Lods refraction lens.

## THREE COLOR EDITORIAL-MOTION DIRECTIONS (Checkpoint 1)

### A — "SIGNAL" · warm Swiss color + one aggregator object
ONE central WebGL geometry holds ALL project previews and is the browse surface; Swiss-legible editorial layout stays around it; nav-mask morphs to hovered links; GSAP transitions. Authored single signal hue (warm orange/terracotta) + off-white + ink, mono seasoning for the builder signal. Most "designer with taste + a wow-object, still effortless."
- DNA: corentinbernadou.com (2026, the anchor) · adrienlaurent.fr (terracotta wheel) · 2025.unseen.co (gold/amber on near-black) · obys.agency (flat color fields).
- Risk: lowest. Easy UX, one bold hue.

### B — "SPECTRUM" · multi-accent playful + per-project hue + tactile micro-motion
A genuinely multi-color system: EACH project carries its own authored hue/mood; cream/paper base; gooey magnetic cursor + velocity-reactive hover reveals everywhere; navigator = a drag-through field of colorful project posters. Warmest, most personality, "artist" forward.
- DNA: justinesoulie.fr (2026, illustrated velocity posters) · cuberto.com (2026, gooey cursor, multi-accent) · krispykrush.com (candy brutalist, real UX designer) · arnaudrocca.fr (fluid drag, per-project accent) · creative-nights.com (cream + electric blue/coral).
- Risk: most color coordination to stay coherent.

### C — "AURA" · authored-color living orb as hero + project index
A single PERSISTENT reactive WebGL object — a living orb/vessel whose COLOR is authored (owned LUT/gradient) — is the hero AND the project index; regions/states route into work. Deep authored-color ground (not black), orb palette glowing. Closest to the "same orb" energy but ORIGINAL + on-thesis (can react to his AI projects' live data). Redundant inputs keep nav obvious.
- DNA: untillabs.com (LUT particle sphere = authored color) · ui.elevenlabs.io/docs/components/orb (open-source, gradient props) · phantom.land (the source mechanic) · landonorris.com (acid-lime hero object) · Codrops vortex-glass-sphere / metaballs.
- Risk: must stay obviously navigable (not a puzzle); orb originality vs Phantom attribution.

### Cross-cutting buildable craft (any direction)
Cuberto magnetic gooey cursor · Codrops scroll-revealed WebGL gallery (2026, Astro/GSAP/three) · Barba/GSAP page transitions (2026) · DOM-synced WebGL planes for the project modal (text left / image-scroll right).
