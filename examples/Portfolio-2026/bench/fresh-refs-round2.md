# Fresh refs ROUND 2 — color editorial-motion + navigator family (2025-2026)

39 unique, 5-agent sweep. Direction locked: editorial-motion, COLOR with character, easy UX. Motion described not stills.

## Phantom orb teardown (the resource Miguel loved)
- How Phantom's orb works technically (confirmed via Codrops 'Invisible Forces', Jun 2025, tympanus.net/codrops/2025/06/30/): it's not a literal sphere — Phantom.land builds an interactive GRID + a 3D face/particle system driven by 'invisible forces' (pointer-velocity fields and spring physics) in WebGL; projects live on a draggable field that the cursor pushes/pulls, with particles re-forming into shapes. The FAMILY pattern to design for Miguel = one WebGL element where pointer velocity + spring physics drive a deformable field/object that maps to discrete projects (drag to browse, release to settle, hover to preview). The verified live cousins of this idea, in descending fit: Corentin Bernadou (one 3D geometry holds all project previews — closest, and color-forward orange/white/black), Justine Soulié (velocity-reactive illustrated scenes as the interface), Arnaud Rocca (fluid-sim drag field), Roman Jean-Elie (morphing portal plane, but dark). EXCLUSIONS honored: did not return bruno-simon, henry-heffernan, poolsuite, dustinbrett, weisdevice, pauljaguin, itomdev (it appeared as 'Sketching the Impossible' / Tomasz Szmajda — dropped per instructions), igloo.inc, cydstumpel (appeared repeatedly as SOTD #8082F8 lavender/#FFF5EE — dropped), stabondar. Also dropped as OFF-BRIEF: Pacôme Pertant and Dorian Lods (both near-pure black/white, not color-forward); Stefan Vitasović (raw minimal). CAVEAT on live-color verification: WebFetch returns DOM text, not rendered pixels, so several exact hex values come from Awwwards/CSSDA metadata and Codrops author quotes rather than from my own pixel read — palettes are reliable in direction but should be screenshot-verified (scripts/capture.ts) before any direction.md value is locked, per the harness 'critics see pixels' rule. All 9 URLs resolved during the sweep.
- Phantom's orb (the idea Miguel loved): on their 'Free Spirits Center' project it's a 'responsive orb visualiser' — a WebGL sphere whose surface/gradient reacts to user input and audio frequency (same tech family as their sound-reactive Loop gradient: React-Three-Fiber for the WebGL, GSAP for choreography). It is a FOCAL reactive object, not a navigable world — you interact with it in place; navigation itself is handled by a separate sticky RADIAL menu that doubles as a scroll-progress rail. That separation is the key lesson: the expressive object and the wayfinding are decoupled, which is exactly how to keep an orb-navigator from becoming a gimmick or an OS-metaphor. For an original take: make one signature WebGL object (orb/blob/material form) that reacts to cursor + scroll and acts as the hero, while keeping discovery on a clear, conventional rail.

COLOR reality check for the brief: most top studios' FLAGSHIP homepages are deliberately near-monochrome (Phantom #202020, Hello Monday black/grey/white, Locomotive off-white+single amber) and push authored color INTO project pages. The genuinely color-forward-in-the-frame references are Obys (modernist bold color blocks), Cuberto (bright multi-accent on white), Unseen 2025 Wrapped (amber #E4B504 + black two-color system), and Lando Norris (acid lime + charcoal). For Miguel's 'authored palette with real character in the frame itself', anchor on Obys/Cuberto/Unseen rather than the monochrome flagships.

Excluded as out-of-scope per brief (3D explorable worlds / playable): paodao.fr 'Where Worlds Take Shape' (forest-green #1F3D2B + orange #F2A65A — gorgeous palette but it's a playable world), Bruno Simon (already known + drivable world). Hello Monday's awarded entry is 2019 and monochrome — dropped on freshness+color. Immersive Garden / Resn were not freshly verifiable with 2025-26 color-specific data in this pass and are omitted rather than cited stale. Several homepages (Active Theory, Chipsa, Hello Monday, Cuberto) are JS-rendered and not statically readable for exact hex — palette notes there are from documented/known studio character and should be confirmed live before locking into direction.md.
- HOW PHANTOM'S ORB ACTUALLY WORKS (from the Codrops case study, Jun 2025): The site is two linked WebGL systems built with React Three Fiber wrapping a vanilla three.js class, animated entirely by GSAP. (1) The interactive GRID: a three.js primitive in an R3F Canvas with a custom GLSL post-processing pass doing lens distortion + vignette ('shiftedUv *= (0.88 + distortion * dot(shiftedUv))'). Mouse drives an ambient offset (grid moves opposite the cursor via pointer-UV); dragging animates camera Z (GSAP custom ease) for a zoom, and accumulated drag velocity produces lerp-attenuated inertial sliding after release. (2) The 3D FACE-PARTICLE orb: NOT a 3D model and NOT mesh distortion — it's a particle system. Each face = ~78,400 particles (280x280 grid) generated in a vertex shader from just TWO 256x256 WebP textures, a color map + a depth map (each face <30KB total). Depth map (0=far/background, 1=nose tip) pushes particles in Z; brighter color areas scale particles larger (density-driven point size); curl noise gives continuous ambient drift. Source assets came from RealityScan (Unreal, iPhone) photogrammetry, reduced to the 2-image color+depth pair. Transitions are GSAP timelines animating shader uniforms (a transition value, Z, scale) with extra noise 'disturbance' at the midpoint, plus a view-space depth-of-field that modulates opacity and point size. KEY TAKEAWAY for our original: the orb is a GPU particle field reading color+depth textures — so we get authored COLOR essentially free by swapping the colormap (cf. UntilLabs' LUT-swap approach), and the navigation feel is just pointer-offset + drag-inertia, which stays easy and legible. The family splits into branches we can pick from: PARTICLE-field (Phantom, UntilLabs), MESH-distortion deforming orb (Codrops twisted spheres, audio-visualizer icosahedron), GOOEY metaball blob (Codrops droplets), GLASS-refraction lens (Dorian Lods, Vortex glass sphere), and LIVING-tile (Justine Soulié). Recommend particle-field or mesh-distortion as the base since both make COLOR a first-class authored uniform/texture. Reusable production option: ElevenLabs UI Orb (installable React/Three.js, gradient color props) — fastest way to a palette-driven, state-reactive object, and it doubles as the AI-presence for Miguel's AI-builder positioning. Note: I avoided re-returning the excluded set (bruno-simon, henry-heffernan, etc.) though several surfaced repeatedly in results.
- Phantom's orb mechanic (from refs.gallery + UI/UX showcase analysis): it's NOT a literal floating orb — it's a custom WebGL build (no off-the-shelf nav lib) where the homepage is an ink-black void speckled with low-poly shards that track the cursor like magnetic filings, plus a 'sticky radial menu' that doubles as progress rail and global nav and collapses to a thumb tab bar on ≤480px. Project thumbnails are square masks that morph into edge-to-edge video on hover. Tech: WebGL with fluid shader displacement for ripples, a morphing ghost cursor, Draco mesh compression, IntersectionObserver lazy-load, prefers-reduced-motion support. Type: Monument Grotesk headers. Palette: ink-black + pulsating neons. The 'navigate-projects-through-an-object' family this fits = a single persistent WebGL element that recolors/morphs and serves as both nav and progress — the reusable idea to design an original version of is 'one shape that is simultaneously the brand object, the project index, and the progress indicator.' GENERAL FINDING: most cutting-edge interactive-object portfolios in 2025-26 are dark/void grounds (Resn, Active Theory, Lusion, Phantom). The COLOR-forward + interactive-object combination is rarer — Creative Nights, Chipsa, Samsy and Cyd Stumpel (excluded) are the colorful exceptions. Two strong recent Codrops technique articles (Feb + Apr 2026) give buildable recipes for the page-transition + scroll-reveal craft on any ground. JS-heavy sites (Active Theory, Samsy, Chipsa, Cuberto) don't expose color/motion to text fetch — colors below for those are from curated-source descriptions + their known live treatments, recommend a live capture pass before locking.
- Phantom's orb (phantom.land), technically: a single persistent WebGL object (shader-driven sphere/vessel) that acts as the site's project index — it morphs/reacts to pointer and scroll, and selecting a region of the object routes you into a project, so one interactive object IS the navigation. The reusable PATTERN is 'one persistent reactive object = the project index,' decoupled from any explorable 3D world. The closest EASY, gimmick-free relatives I verified, in descending fidelity: (1) Corentin Bernadou — one WebGL geometry holds all project previews; (2) Daiki Fujita — per-project key-object rendered as a pointer-reactive particle cloud (best technique to study for building an ORIGINAL orb); (3) Eduard Bodak — circular ring of project cards (flat/accessible 2D cousin). To build Miguel's own: take Fujita's particle-object-per-project interaction OR Bernadou's single-geometry-index, keep Bodak's accessibility discipline (reduced-motion + touch fallback), and supply the authored palette all three intentionally withhold. IMPORTANT HONESTY NOTE for the caller: the genuinely COLOR-FORWARD verified picks are Jhosue Mesias (most), Corentin Bernadou (orange signature), Arnaud Rocca (per-project accents), and Gianluca Gradogna (image-led). The others (Bodak, Fujita, Vitasović, Milkin) are neutral/near-mono and are included for their NAVIGATION or MOTION mechanism, flagged as such — they answer the 'orb family / editorial-motion' half of the brief, not the color half. Several sites are JS-gated (loaders blocked raw fetch): Gradogna, Bodak, Jhosue were cross-confirmed via Codrops case studies + Awwwards/FWA/CSSDA listings. Strong sources to mine further: Codrops case-study tag (tympanus.net/codrops/tag/case-study) is the single richest vein for 2025-2026 designer portfolios with documented color/motion/nav internals. Excluded per constraints: Samsy/SMSY (neon cyberpunk explorable WebGPU world = 3D world, out), Joseph Santamaria (dark, no-navbar, tesseract gimmick), Roman Jean-Elie (void/dark, portal-morph nav = gimmicky), itomdev (already known + on exclude list), Olha Lazarieva & Diego Liv (verified neutral B/W minimal, fail the color brief), HeyEFI (B/W terminal gimmick).

## References
### Corentin Bernadou — Portfolio 2026 [2026] — https://corentinbernadou.com/
- palette: Deliberately limited Swiss-style palette: bright orange (warm signal-orange) + white + black. Bold and editorial, NOT dark-mode — the orange does all the talking against white.
- motion: A single overarching 3D geometry on the homepage holds previews of EVERY project at once; it rotates/parallaxes with depth while the flat 2D editorial layout stays legible around it. Navigation mask smoothly resizes/repositions to the hovered link; clicking a central cross draws animated grid guides around the title.
- signature component: The central WebGL 'project-aggregator geometry' — one 3D object that frames all work previews and is the browse surface. Plus a hover 'navigation mask' that morphs to each link's bounds, and an optional Figma-style ruler/grid toggle.
- why: Closest clean cousin of Phantom's orb done with TASTE and easy UX: one authored 3D object IS the project navigator, but layout stays Swiss-legible and discovery is obvious. Orange/white/black is a real authored palette with character, not minimal grayscale. Ideal anchor for a product-designer + AI-builder who needs the wow-object without an OS-metaphor or explorable world.

### Justine Soulié — Portfolio (dev: Patrick Heng) [2026] — https://justinesoulie.fr
- palette: Fully colorful hand-illustrated world — saturated storybook colors across each project poster (warm reds, blues, greens per illustrated scene). Color is authored per illustration, not a single brand hue.
- motion: Illustrations ARE the interface: each project poster is a live WebGL scene that reacts to drag SPEED and scroll VELOCITY — you hover, pull, release and the scene does something unexpected and physical. Case studies use horizontal navigation that preserves visual rhythm.
- signature component: Velocity-reactive illustrated posters (OGL + custom shaders): drag/scroll physics drive each scene's reaction — a warmer, hand-drawn relative of Phantom's draggable orb where the OBJECT is an illustration with personality.
- why: Proves the Phantom 'interactive object to browse work' idea can be CHARMING and color-forward instead of techy-dark. Drag-velocity feedback is refined micro-motion, not a gimmick. Strong reference for giving Miguel's navigator warmth + authored color while keeping each project one click away.

### Arnaud Rocca — Portfolio 2026 [2026] — https://arnaudrocca.fr/
- palette: Neutral base (off-white/near-black) with a DIFFERENT accent color per project, so each case study carries its own authored hue/mood. Color is editorial-by-project rather than one global palette.
- motion: A WebGL fluid simulation is the browse surface: mouse movement ripples and distorts the project imagery beneath, and you DRAG across the fluid to move between projects (also scroll / arrow / bullet). Instagram-stories-style auto-advancing slider. Smart character-preserving text transitions.
- signature component: The fluid-sim drag navigator — a continuous liquid field you push through to reveal/switch projects. Phantom-family (an interactive WebGL element to browse work) but flat and fast, no 3D world.
- why: Shows an interactive-object navigator that stays EASY (multiple redundant inputs: drag, scroll, arrows, bullets) — exactly the experience-designer concern. Per-project accent color is a clean model for authored color without committing the whole site to one loud palette.

### Marie Antoine (krispykrush) — UX Portfolio [2025] — https://krispykrush.com/
- palette: 'Candy' brutalist palette — pastel-to-vivid gradients melting through the grid (sweet greens/pinks/violets) over bright grounds. Genuinely color-forward and playful, the opposite of dark-minimal.
- motion: Brutalist grid that 'melts into gradients' with crackling micro-interactions on hover/scroll; data-driven case studies animate in. Motion is abundant-but-small, in service of a friendly, legible UX (projects / skills / contact stay clearly signposted).
- signature component: Gradient-melt hover micro-interactions on a brutalist grid (no heavy WebGL object) — the standout is the palette+motion personality, not a single navigator object.
- why: Best pure-COLOR reference of the set and an actual product/UX designer's site: proves bold authored color + playful micro-motion can stay professional and easy to navigate. Good palette-character anchor even though it lacks the orb (pair it with Corentin/Justine for the object idea).

### Adrien Laurent — Portfolio (Awwwards SOTD) [2025] — https://adrienlaurent.fr
- palette: Warm terracotta/orange (#DF6C4F) on near-black (#000) — a confident two-tone authored palette. Reads as color-forward warm editorial, not generic dark.
- motion: Split visuals rotate through the screen on a 'wheel' as you scroll — projects cycle past like a turning carousel of paired image halves, with GSAP page transitions that hold visual continuity between work and case study.
- signature component: The scroll-driven rotating 'wheel' of split visuals — an interactive object-like browse metaphor (work spins past) that is structured and never disorienting.
- why: A warm, single-accent take on motion-as-navigation from a working interactive designer. The wheel is a tasteful, legible alternative to the orb — continuous motion that still maps 1:1 to discrete projects. Terracotta-on-dark is an authored palette worth sampling for warmth.

### Roman Jean-Elie — Portfolio '25 (Awwwards SOTD) [2025] — https://www.romanjeanelie.com/
- palette: Largely dark/cinematic ground but used expressively (film-grade), with a 3D character and morphing portal as the color/motion focal points rather than a bright palette. Borderline on the color brief — include for the navigator idea, not the palette.
- motion: A single WebGL 'portal' plane morphs across the whole site — between sections it transforms into geometric shapes and into giant letterforms ('WHO' on About, 'MEET ME' on Contact). A 3D character dances through navigation; project titles stretch with velocity; hash-based routing syncs animations.
- signature component: The shape-shifting portal plane — one WebGL element that IS the transition/navigation spine between Home/Work/About/Contact. Direct Phantom-family thinking (one morphing object carries the whole journey).
- why: Strongest example of 'one interactive object threads the entire site' done with restraint and clear routing. Caveat for Miguel: it leans dark, so borrow the morph-as-navigation mechanic but swap in his authored color palette rather than copying the mood.

### Michele Du — Portfolio (CSS Design Awards) [2025] — https://micheledu.com/
- palette: Colorful, data-dashboard aesthetic (bright accent-driven UI panels) — tagged 'colorful' by CSSDA; vibrant and animated rather than dark. Terminal-style 'just explore' entry framing.
- motion: Dashboard-style portfolio: animated data panels, interactive systems and visual-storytelling modules that update/animate as you explore. Motion supports a 'system you operate' feel, kept legible via dashboard structure.
- signature component: Animated dashboard modules as the browse surface (data-driven UX storytelling) — a product-designer-native navigation metaphor rather than a WebGL object.
- why: Rare PRODUCT/UX-designer portfolio that is both colorful and clearly navigable, framing work as an operable system — resonant for a product designer + AI builder. Use it as the 'color + clarity + data-storytelling' reference; pair with an object-navigator for the Phantom flavor.

### Cappen — Studio Portfolio [2025] — https://cappen.com/
- palette: Refined warm authored palette supporting bold layer animation (curated brand color, not grayscale) — color used as an ambient editorial layer behind the work.
- motion: Smooth scroll-driven layer animation and modular section transitions that 'turn the portfolio into an ambient experience' — abundant but soft motion, navigation stays a clear scroll/section model.
- signature component: Layered ambient scroll transitions (modular system) — the signature is the calm choreography, not a single object.
- why: Reference for ambient, refined editorial-motion with authored color that never tips into gimmick — useful as a restraint/pacing benchmark so Miguel's color + motion read as senior, not loud.

### Lando Norris (by OFF+BRAND) [2026] — https://landonorris.com/
- palette: Acid lime / neon green (~#C6F500-ish) as the single hero accent against deep charcoal/near-black neutrals and clean off-white sections. High-contrast, one bold authored color doing all the work — a great template for 'color with character without going rainbow'.
- motion: Cinematic scroll sequences where content animates in on a reading rhythm; a 3D helmet that rotates/tracks as you scroll, plus base->hover state swaps across a helmet gallery. Motion serves storytelling, navigation stays a simple top bar.
- signature component: Scroll-tracked rotating 3D helmet (object that turns as you read) — the easy-UX cousin of an orb navigator: a single hero 3D object animating to reading position rather than a free-explore world.
- why: Awwwards Site of the Year 2026. Proves a single saturated accent + dark neutrals reads as confident 'color', and that a hero 3D object can drive interest while keeping nav dead-simple. Direct model for an original signature object that isn't a gimmicky explorable world.

### Phantom.land (Phantom Studios flagship) [2025] — https://www.phantom.land/
- palette: Flagship shell is restrained near-monochrome (~#202020 + white) — but the COLOR lives inside project pages: Miami-inspired 'blues, teals, mellow pinks and oranges', rich red accents, sound-reactive WebGL gradients. So the home is a quiet frame and color is authored per-case.
- motion: Sticky radial menu that doubles as a progress rail and global nav (collapses to a thumb tab bar on mobile); React-Three-Fiber WebGL bridged to DOM with GSAP (SplitText/CustomEase/ScrollTrigger); kinetic interactive grid and 3D face-particle system.
- signature component: The radial/progress-rail nav AND the in-project 'responsive orb visualiser' (Free Spirits Center) — the literal source of the orb idea Miguel loved. Orb = a WebGL sphere reacting to input/audio, focal and navigable but never a 3D world.
- why: The reference family Miguel anchored on. Shows the orb done as a focal reactive object with EASY nav (radial rail), not a gimmick. Note for us: their home keeps color restrained and pushes it into work — a usable pattern, but Miguel wants color in the frame itself.

### Unseen Studio — 2025 Wrapped [2025] — https://2025.unseen.co/
- palette: Two-color authored system: gold/amber #E4B504 on near-black #010101. Single warm signal color with real character — editorial and confident, not minimal-grey, not full dark-mode-default.
- motion: ASCII liquid-simulation effect, a precise loading sequence, and a scrolling timeline — technical motion-design aesthetic where animation is the content. Reads as editorial 'year in review', navigation is linear scroll (very easy).
- signature component: ASCII/liquid sim hero effect as a recurring textural motion motif; scrolling timeline as the spine. A reusable 'one expressive shader effect + clean editorial type' recipe.
- why: Awwwards SOTD (Mar 2026). Best proof in the set that a TWO-color authored palette (amber+black) feels rich and editorial. Motion-forward, abundant micro-detail, but nav is just scroll — exactly the 'refined micro-motion, no gimmick' brief.

### Obys Agency [2026] — https://obys.agency/
- palette: Modernist editorial color — Obys is known for bold flat color fields and saturated accent blocks (their Awwwards 'color combinations' writeups are a reference unto themselves). Current ©2026 site uses strong type + color-blocked sections, switchable Vertical/Horizontal/Grid views.
- motion: Grid as a designed instrument: layout-mode toggles (vertical/horizontal/grid) re-flow projects with motion; typographic hover states; a famous 'crazy mode' that amps the grid. Discovery stays clear because it's literally view-switching, not exploration.
- signature component: Re-orderable layout-mode switcher (one project list, three motion-driven arrangements) — an easy, legible alternative to an orb for browsing work while still feeling kinetic.
- why: Studio of the Year pedigree, deeply COLOR-and-type editorial, motion everywhere but UX stays grid-clear. Strong anchor for the 'authored palette with character + editorial layout + refined motion' direction without any 3D-world risk.

### Cuberto [2026] — https://cuberto.com/
- palette: Bright, friendly, multi-accent palette — saturated brand colors per case (vivid blues, greens, corals, yellows) on clean white editorial grounds. Optimistic, productized color rather than dark/moody.
- motion: Signature magnetic custom cursor (their open-source Mouse Follower lib) with gooey/blob morphing, fluid hover reveals, and smooth case-to-case page transitions. Abundant micro-motion, but the page is a normal scroll/click site — extremely easy UX.
- signature component: Magnetic gooey cursor + blob hover-reveal (the Mouse Follower component) — a reusable, low-risk way to add 'living' micro-motion to every element without a WebGL world.
- why: Gold standard for refined abundant micro-motion on a bright, COLORFUL editorial product site with trivially easy navigation. Exactly Miguel's lane (product designer who wants polish, not gimmick). The cursor/blob system is liftable as an original signature interaction.

### Locomotive [2026] — https://locomotive.ca/en
- palette: Editorial off-white/black base with a warm orange/amber accent (©2026 refresh). Restrained-but-warm — a single hospitable accent over generous white space, very 'design agency editorial'.
- motion: Smooth inertia scroll (they author Locomotive Scroll), a featured-work carousel that animates between projects, and an expandable nested menu. Motion is buttery and continuous; navigation is conventional and clear.
- signature component: Animated featured-work carousel + expandable nested menu — clean, reusable patterns for project discovery with motion but zero learning curve.
- why: Benchmark for the 'easy UX + refined continuous motion + editorial' baseline. Less color-bold than Obys/Cuberto, but a reliable craft reference for smooth scroll and transition feel that a color-forward site can sit on top of.

### Chipsa [2025] — https://chipsa.design/
- palette: Emotionally-driven, tactile palette — warm earthy neutrals (stone, fabric, sand textures) with saturated color accents per project; CGI-rich so color comes from rendered materials. Warm and inviting rather than cold-dark.
- motion: Elaborate scroll-linked animation and CGI/WebGL hero objects you 'want to touch again and again'; interactive 3D exhibition maps. Heavy motion but framed as touchable objects, not a navigable game-world.
- signature component: Touchable WebGL hero objects / interactive 3D map — the orb-family idea expressed as tactile rendered objects that respond to cursor, used as focal pieces.
- why: A peer pushing the 'interactive object you want to touch' idea with WARM color and rich materials — adjacent to Phantom's orb but more editorial/tactile. Good fuel for designing an original signature object with material character rather than a sterile sphere.

### Active Theory [2026] — https://www.activetheory.net/
- palette: Historically darker/cinematic, but recent work introduces saturated neon and gradient accents; treat as a MOTION/engine reference more than a color one. Verify live before citing palette — homepage is JS-rendered and was not readable as static color.
- motion: Homepage behaves like a real-time engine: cursor/scroll/drag-controlled, elements light up and respond on hover to teach interaction implicitly; project previews animate into full-screen with fluid WebGL transitions.
- signature component: Engine-style hover-teaches-itself interaction model + preview-to-fullscreen WebGL transition. Powerful but skews toward the immersive end — use selectively so it doesn't tip into gimmick/OS-metaphor.
- why: The craft ceiling for interactive WebGL transitions and 'the site teaches you how to use it' motion. Included as the high-bar motion peer; for Miguel, borrow the transition polish and restraint, not the full engine immersion (which is out of scope).

### Luca Volino — Portfolio 2025 [2025] — https://lucavolino.com/
- palette: Clean editorial light palette with elegant restrained accents (minimal-product aesthetic). Lean toward soft authored neutrals; confirm accent on live site — leans more refined than loud, a counterpoint to the bold-color picks.
- motion: GSAP + Barba.js page transitions with a crafted preloader; WebGL imagery treatments. Smooth single-flow navigation, very legible — motion is the connective tissue between pages, not a barrier.
- signature component: Barba.js seamless page-transition system + preloader — the reusable 'whole site feels like one continuous motion surface' pattern, easy UX.
- why: An individual product-designer-scale portfolio (closest to Miguel's actual context) that nails editorial transitions on a 2025 build. Good calibration for how much motion one person can ship tastefully; pair its transition craft with a bolder palette from Obys/Cuberto.

### Samsy (Samsy Ninja) — Gen-02 Portfolio [2025] — https://samsy.ninja/
- palette: Color-forward WebGL gradients and saturated accent lighting over dark grounds; creative-technologist palette with neon/iridescent highlights. More expressive than minimal, color from real-time light.
- motion: Custom WebGL with Vue + GSAP; interactive rooms/scenes you move through with smooth camera motion. Note: edges toward a navigable 3D space — cite for the WebGL object/light craft, not the room-exploration nav (which is the part Miguel ruled out).
- signature component: Real-time WebGL light/gradient object as the visual signature. The lighting/material treatment is liftable even if the room-navigation metaphor is not.
- why: Awwwards SOTD + Developer Award (Oct 2025). Strong fresh peer for color-rich real-time WebGL signature objects. Use as a shader/lighting reference for an original orb-family element while explicitly avoiding its explorable-rooms structure.

### Dorian Lods — Portfolio 2025 (glass refraction) [2025] — https://www.dorianlods.fr/
- palette: Glassy refractive treatment that bends whatever color sits behind it; the refraction lens can be driven over a colorful ground — color comes through the glass rather than from a flat fill
- motion: A WebGL glass/refraction element distorts and magnifies content on hover/move (GLSL + GPGPU, Vue) — a glassy lens you sweep across the work to reveal/warp it; feels tactile and physical
- signature component: Reusable refraction-lens hover layer (glass orb/blob you move over thumbnails)
- why: Shows the 'interactive object as a lens over your work' variant — keeps navigation a normal grid underneath (very easy UX) while the object adds the signature motion. Awwwards Honorable Mention + FWA

### UntilLabs — living particle sphere homepage [2025] — https://www.untillabs.com/
- palette: Color comes from a swappable LUT (lookup-table) texture mapped onto 60k particles — designers literally swap one LUT to re-author the whole palette; reconstructed from a real photo so hues are organic, not flat
- motion: 60,000 particles fill a spherical volume and drift via fractal Brownian motion — a continuously breathing orb reconstructed 'from a photo broken into data'; GPU-driven, soft antialiased points
- signature component: LUT-swappable particle sphere — the cleanest model for an AUTHORED-COLOR orb (change palette = change one texture)
- why: Directly answers 'how do we make Phantom's orb COLOR-forward': the LUT approach is a palette-first orb. Calm ambient motion, no gimmick. Codrops write-up (Dec 2025) documents the build

### Codrops — Interactive Droplet-like Metaballs (Three.js + GLSL) [2025] — https://tympanus.net/Tutorials/InteractiveBubbleMetaballs
- palette: Demo ships dark purples/grays with an iridescent post-process sheen — BUT it's a raymarch shader, so the color ramp is a one-line swap to an authored palette; iridescence already reads as multi-hue
- motion: Gooey metaballs positioned along the mouse trail stretch, elongate and smooth-merge as you move — an elastic blob that follows and reforms around the cursor (smoothMin blending + surface noise)
- signature component: Cursor-trailing gooey-blob shape — a draggable/poolable navigator object; tag each blob = a project
- why: The 'gooey shape navigator' branch of the family, with source on GitHub (koji014/interactive-droplets). Elastic, friendly motion; easy to make each metaball a clickable work item. Recolor to our palette

### Codrops — Procedural Vortex inside a Glass Sphere (TSL/WebGPU) [2025] — https://tympanus.net/Tutorials/VortexGlassSphere
- palette: Glowing emissive core (warm center) spiraling to cooler edges over a starfield env-map; physical-glass material — emission color is an authored uniform, easy to push to a branded hue
- motion: A real glass sphere with an infinite inward-spiraling vortex of instanced particles inside it (FBM noise) — hypnotic continuous swirl; reads as a self-contained 'object with a world inside'
- signature component: Glass sphere with a living interior — a candidate hero object that hints depth without being an explorable 3D world
- why: Shows how to give an orb genuine COLOR character (emissive vortex) and physical glass realism while keeping it a single, legible object. Modern TSL/WebGPU stack; recolor the emission to the locked palette

### Codrops — 3D Audio Visualizer reactive orb (Three.js + GSAP) [2025] — https://codepen.io/filipz/live/yyyRgry
- palette: Glowing orange-to-white gradient sphere (reddish-orange base, white fresnel edge) on dark ground — a genuinely warm, authored gradient, Midjourney-referenced
- motion: Icosahedron wireframe orb whose vertices distort with simplex noise; independent sine 'breathing' plus a fresnel edge-glow that pulses. Draggable with GSAP Inertia — fling it and it spins with momentum
- signature component: Distorting wireframe-orb you can fling (GSAP Draggable + InertiaPlugin) — a drop-in interactive mesh object
- why: Demonstrates the mesh-distortion (vs particle) branch of the orb family with a warm gradient and physical fling/inertia — exactly the 'refined tactile micro-motion' feel. Raycast + draggable already wired for navigation

### ElevenLabs UI — Orb component (open-source, shadcn/Three.js) [2025] — https://ui.elevenlabs.io/docs/components/orb
- palette: Customizable gradient color PAIRS as props (docs show e.g. #CADCFC / #A0B9D1) — palette is first-class and editable; built to be themed to any brand hues
- motion: A soft WebGL orb that reacts to audio/agent state — gently morphs, pulses and shifts color with input; calm, legible, never frenetic
- signature component: Production, installable React orb (`@elevenlabs/agents-cli ... add orb`) with gradient props and state-driven motion
- why: Perfect for Miguel's AI-builder side: a real, reusable, palette-driven orb that visualizes state. Easiest path to an authored-color interactive object; pairs naturally with an AI-agent presence on the site

### Codrops — Twisted Colorful Spheres / Blobs (Three.js) [2024] — https://tympanus.net/codrops/2021/01/26/twisted-colorful-spheres-with-three-js/
- palette: Explicitly COLORFUL: vertex displacement drives a multi-hue gradient across the deformed sphere — color is derived from the distortion itself, vivid candy gradients
- motion: A sphere deformed by a top-to-bottom sine twist + noise, slowly churning into organic blob forms; the same distortion field colors it, so motion and color are one effect
- signature component: The canonical 'twisted color blob' — foundational recipe for an authored-palette deforming orb (GitHub: codrops/WebGLBlobs)
- why: Older but exceptional and directly on-brief: the cleanest open recipe for a COLOR-forward deforming orb. Use as the technical base, modernize the interaction (drag/scroll to browse), apply the locked palette

### OHZI Interactive — studio portfolio [2025] — https://ohzi.io
- palette: Authored brand color with full-page WebGL color distortions (not black/white) — saturated, glitchy color fields reacting under the cursor
- motion: Cursor becomes an exploration tool: moving it triggers real-time WebGL distortions and reveals hidden depth/particle layers across the page — you 'wipe' the surface to discover work
- signature component: Cursor-as-reveal distortion field over the whole canvas
- why: A whole-page take on the interactive-object idea (the object is the cursor's force field). Awwwards SOTD + Developer Award; good evidence that force/displacement navigation stays easy and legible at studio scale

### Codrops — Phantom.land case study (technical reference) [2025] — https://tympanus.net/codrops/2025/06/30/invisible-forces-the-making-of-phantom-lands-interactive-grid-and-3d-face-particle-system/
- palette: n/a (build write-up) — covers how color enters via per-particle colormap textures and density-based particle scaling
- motion: Documents the exact interaction model: ambient cursor offset, GSAP drag-zoom, inertial slide, curl-noise face morphs, lens-distortion + vignette post FX
- signature component: The full source-of-truth for building a particle-field orb/grid navigator
- why: Essential build doc for designing our ORIGINAL orb — gives the precise React-Three-Fiber + GLSL + GSAP recipe so we can author a color-forward variant instead of cloning Phantom

### Creative Nights — Studio / Portfolio [2025] — https://creative-nights.com/
- palette: Genuinely colorful authored palette (not B/W, not dark-only): warm cream/paper base with vivid accent blocks — electric blue, coral/red and saturated greens used as full-bleed color fields behind work, editorial poster energy.
- motion: WebGL portfolio navigation where a pointer-driven mask reveal follows the cursor (mouse-pointer mask uncovers imagery/another layer under the hovered region), reactive cursor microinteractions, and smooth scroll-driven transitions between project blocks. The reveal IS the browse mechanic — discovery stays clear.
- signature component: Cursor-mask hover reveal as the navigation primitive — a reusable 'spotlight under the pointer' that exposes the next layer without leaving the page.
- why: Rare proof that an interactive WebGL portfolio nav can be COLOR-forward and editorial rather than dark/void. The cursor-mask reveal is refined abundant micro-motion, easy to read, no OS-metaphor — directly transplantable to a color-forward product-designer site.

### Lusion — Creative Studio [2025] — https://lusion.co/
- palette: Mostly deep/dark ground BUT with luminous saturated color — fluid neon-and-iridescent particle fields, glowing gradient blobs (magenta/cyan/violet) as the living color. Color comes from emissive WebGL, not flat fills.
- motion: A fluid, cursor-reactive WebGL particle/field object responds to pointer movement and drag; WebGL-powered page transitions and particle reveals carry you between sections. The reactive field is a persistent ambient object you 'play' with as you browse.
- signature component: Cursor-reactive fluid particle field — a persistent ambient WebGL object (the closest mass-known cousin to Phantom's orb) used as backdrop + interaction nexus.
- why: Gold-standard reference for an ambient interactive WebGL object that reacts to cursor without becoming a navigable world. Use as the technical/feel benchmark for an original 'one shape' navigator; note it's dark-leaning, so adapt its emissive color logic onto a lighter authored ground.

### Resn — Creative Agency [2025] — https://resn.co.nz/
- palette: CAVEAT — chrome is near-black/monochrome (so NOT a color exemplar); color shows only inside individual portfolio animations. Included strictly for its navigator MECHANIC, not its palette.
- motion: A single revolving black crystalline 'drop' sits at the center of the homepage and is THE portfolio navigator: you click/manipulate the object to enter different animated project sequences — the object is simultaneously brand mascot, index and entry portal. Browser-resize easter eggs add play.
- signature component: Object-as-portfolio-hub: one persistent rotating 3D shape you click to launch each project — the most literal 'navigate-projects-through-an-object' precedent besides Phantom.
- why: Pure reference for the ORB-FAMILY mechanic Miguel loved (one clickable shape = the whole index), to design an original COLOR version of. Steal the mechanic, invert the palette: a luminous authored-color object on a light editorial ground instead of a black drop on void.

### Codrops — Scroll-Revealed WebGL Gallery (GSAP · Three.js · Astro · Barba.js) [2026] — https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/
- palette: Technique demo (palette is yours to author) — the shader reveal is color-agnostic and works beautifully on a saturated ground; the recipe is about motion, you bring the authored palette.
- motion: Multi-page gallery where images reveal via a WebGL shader as you scroll, then animate into a full-size detail view on click, with seamless Barba.js page transitions. Three.js planes are kept in sync with the DOM so WebGL imagery matches HTML layout exactly — abundant micro-motion that never breaks navigation clarity.
- signature component: DOM-synced WebGL plane + Barba page transition — the buildable backbone for refined hover-reveal + seamless project-detail transitions on a color ground.
- why: Freshest (Feb 2026) production-ready recipe for the exact 'subtle abundant micro-motion + seamless transitions' craft Miguel wants, with the DOM-sync trick that keeps UX legible. Direct build reference, not just inspiration.

### Codrops — Custom Page Transitions in Astro with Barba.js & GSAP [2026] — https://tympanus.net/codrops/2026/04/08/creating-custom-page-transitions-in-astro-with-barba-js-and-gsap/
- palette: Technique demo — palette-agnostic; demonstrates overlay/SVG-morph/pseudo-element transitions that read best when an authored color drives the overlay.
- motion: A small page-transition system exploring four flavors — WebGL transition, SVG path morphing, overlay-based wipes, and animated pseudo-elements — all wired through Barba.js + GSAP in Astro. Editorial PJAX-style transitions without full reloads.
- signature component: A modular menu of swappable page-transition effects (overlay wipe / SVG morph / WebGL / pseudo-element) — pick the one that carries the color story between pages.
- why: The most current (Apr 2026) reference for authored, color-driven page transitions done the easy, accessible way (no heavyweight framework lock-in). Pairs with the gallery recipe to cover the whole transition layer of an editorial-motion color site.

### Codrops — Roman Jean-Elie 'Letting the Creative Process Shape a WebGL Portfolio' (case study) [2025] — https://tympanus.net/codrops/2025/11/27/letting-the-creative-process-shape-a-webgl-portfolio/
- palette: Case-study writeup of the romanjeanelie.com palette/approach above — warm bone canvas, ink type, brand-color project plates; documents the design thinking behind the restrained-but-warm color choice.
- motion: First-hand breakdown of the portal navigator, velocity stretch shader, fold transition and MorphSVG letters — the 'why' and 'how' behind the bounded-object navigation, including reduced-motion and performance reasoning.
- signature component: Documented build of the traveling 'portal' object navigator — a rare written blueprint for the orb-family mechanic done as calm editorial UX.
- why: Pairs with ref #1 as the buildable documentation: it's the closest thing to a recipe for an original, legible, color-framed object-navigator in the Phantom family. Read it before designing Miguel's version of the shape.

### Jhosue Mesias [2025] — https://www.jhosuemesias.com/
- palette: Playful, bold color personality (Awwwards 8.00). Leans on vibrant brand-aligned color fields and decorative scratch/polaroid overlays rather than a single muted accent — the most expressively colorful of the verified set, though some case studies adopt each project's own palette.
- motion: Drag-based horizontal navigation through 'Selected Work' image blocks; signature scroll transitions where an image overlays then blends into the background, and clip-path scroll reveals that wipe sections in. Tactile, hand-made feel from scratch overlays.
- signature component: The 'drag' work-browser plus decorative scratch overlay layer — a reusable tactile editorial-motion device that adds personality without breaking clarity (large clickable image blocks remain obvious).
- why: A real UI/UX designer (Awwwards Young Jury) whose site is COLOR-forward and playful yet navigates through plain large image blocks — personality without a gimmick. Strong evidence that color + drag-motion can stay easy.

### Eduard Bodak [2025] — https://www.eduardbodak.com/
- palette: Honest flag: more NEUTRAL than color-forward — light backgrounds, clean type, green as a soft personal accent, gradient overlays (#fff0→#000000b8). Included for its navigation idea, not its palette; would need recoloring to match Miguel's color brief.
- motion: Three GSAP set-pieces: 3D flip-cards that 'escape' and rotate on the Y-axis as you scroll then flip back in a sticky section; a card that tilts to your mouse X; and a CIRCULAR ring of project cards that rotates gently on scroll. Disables on touch, honors prefers-reduced-motion.
- signature component: The circular ring of project cards — a radial, rot-on-scroll project index. A flat, accessible, 2D-DOM relative of the orb: an interactive arranged-object navigator that's impossible to get lost in.
- why: Best EASY-NAV interactive-object pattern of the set: the circular card carousel gives the 'browse work through an object' feeling Miguel liked about Phantom, but built accessibly (reduced-motion, touch fallbacks) with zero world-exploration. Pair its nav idea with a real color palette.

### Daiki Fujita (da-san333) [2025] — https://da-san333.com/
- palette: Deliberately restrained: 'only two colors,' built from points and planes. Honest flag — this is the opposite of color-forward (near-mono). Included purely for the project-navigation MECHANISM, which is the strongest orb-family idea here.
- motion: Each project's key object is rendered as an interactive PARTICLE cloud you push around with the cursor (count/size/color/position all GUI-tunable); mosaic pixel-reveal gradually resolves project imagery; scrolling warps the particle space dimensionally. Playful idle states (eyes follow cursor, elements 'fall asleep').
- signature component: Per-project key-object-as-particle-cloud — literally an interactive object you manipulate to represent/enter each project. This is the technical heart of the Phantom-orb family: one tactile object per project, reactive to pointer.
- why: The clearest 'interactive object you browse projects through' mechanism I verified, and the one to study for building an ORIGINAL orb. Borrow the particle-object-per-project interaction; supply the authored color palette it intentionally withholds.

### Gianluca Gradogna [2025] — https://gianlucagradogna.com/
- palette: Multidisciplinary designer/photographer — palette is driven by full-bleed photographic and design imagery rather than a fixed brand hue, so color is rich and image-led. (JS-gated site; confirmed via Codrops case study + Awwwards/FWA SOTD.)
- motion: Infinite-scroll homepage that interleaves design work and photography into one continuous flow; typography-led motion logic where transitions support the type structure (built by dev Gabriel Norman). Editorial, rhythm-driven rather than 3D-spectacle.
- signature component: The unified infinite-scroll feed that mixes two bodies of work (design + photo) into one editorial stream — a reusable 'one continuous canvas' browse model.
- why: Pure editorial-motion done at award level (Awwwards SOTD, Dev Award, FWA, Portfolio Honors) with image-rich color and dead-simple infinite-scroll navigation — proof that a multidisciplinary maker can stay easy and still feel premium. No gimmick, no 3D world.

### Stefan Vitasović [2025] — https://stefanvitasovic.dev/
- palette: Honest flag: minimal / Swiss-print neutral (raw, unpolished, lots of empty space) — NOT color-forward. Included for its WebGL video-grid motion craft and clean scroll model, which would carry color well if recolored.
- motion: WebGL shader displaces video-thumbnail vertices along X with a noise pattern when loading/switching projects, unified by an LED+grain overlay across every clip. Splash→work via a custom infinite-scroll controller; scroll back up returns to the splash. Three.js + Framer Motion + Next.js.
- signature component: The noise-displaced WebGL video grid with a shared LED/grain overlay — a reusable motion treatment that makes a plain thumbnail grid feel alive while keeping click-targets totally conventional.
- why: Lead Creative Developer at 14islands — top-tier motion craft on an EASY scroll-grid (no gimmick). Reference for how to make an editorial project grid kinetic via shaders; bring the color, keep the motion discipline.

### Two Portfolios case study — Olha Lazarieva × Max Milkin (motion-path craft reference) [2025] — https://maxmilkin.com/
- palette: Honest flag: controlled near-mono (dark text #10120f on clean grounds). NOT a color pick — included strictly as a motion-craft reference for letter/path choreography that would translate to a colorful build.
- motion: MotionPathPlugin choreography: a loader where letters slide along circular arcs while rings rotate ('breathing'), and an 'Assembling Paragraph' where scattered letters travel curved paths into aligned body text. Motion that reinforces meaning, not decoration.
- signature component: Text-on-motion-path assembly — a reusable editorial device where type physically composes itself; pairs beautifully with a color reveal.
- why: Cleanest example of EASY navigation + meaningful editorial motion (letters that mean something as they move). Study the motion-path technique for Miguel's headlines; it's gimmick-free and would sing in color.
