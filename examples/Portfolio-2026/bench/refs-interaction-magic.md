# Interaction-magic refs — Portfolio-2026 (round, clickable)

38 refs. Grouped notes + full list. Decompose "the magic" into moments: HOVER / CLICK-open-window / SCROLL-mode-transition / CURSOR+visual-resources.

## Cross-cutting notes
- Two distinct families emerged that fit Miguel's "one canvas with modes + OS-style windows" brief. (1) The Active Theory / Igloo pattern: a single persistent 3D canvas where the SAME scene is the navigation — you move THROUGH it and project tiles bloom in place into video/full-screen rather than loading new pages. This is the closest precedent for "one window at a time, immersive editorial transitions between modes." (2) The Spline-native pattern (a-0.design, Noomo Labs, threedimensions): discrete 3D objects each mapped to a destination, with hover=state-change/bloom and click=transform/route via Spline Events (On Hover / On Click / On Scroll states). Buildable technique worth stealing: raycasting + GSAP for click-to-open windows, and Active Theory's "rack focus" trick (hovered tile blooms to a 60fps in-place trailer while neighbors drop 2px to throw focus) — a cheap, high-craft way to make a 3D grid read as navigable without a game-world. For Miguel's color-with-character constraint, Igloo (icy blue/violet, NOT amber) and Noomo Labs (saturated playful) are the palette references; avoid the Spline default studio-grey lighting. None of these are retro-OS or split-hero, matching the hard constraints. Caveat: Active Theory and Igloo are heavy WebGL (Hydra engine / custom three.js), not Spline — but they show the SYSTEM behavior; Spline-native refs show the achievable no-/low-code version of the same interaction grammar.
- Reliable patterns for a windowed navigation SYSTEM, distilled from the set: (1) HOVER as a free preview channel — muted looping video/thumbnail appears the instant a title is hovered (Fifth Year, Quentin Hocdé, Phantom), so a text-only project list still "shows" without committing a click; pair with a cursor-attached preview that follows the pointer for editorial feel. (2) SCROLL as a staged choreography, not a jump — the Codrops Sticky Grid is the cleanest blueprint for mode-to-mode immersive transitions: a tall pinned section drives a single GSAP timeline through phases (reveal w/ column stagger → grid scales 2.05x and lateral columns part → title/description settle with pointer-events re-enabled). This maps almost 1:1 onto "canvas with MODES" + "open one OS-window at a time": scroll parts the grid, the chosen item expands to fill, copy fades in last. (3) GSAP Flip (small-grid-thumbnail → large-detail) is the right primitive for click-to-expand into a single window — the thumbnail physically morphs into the open window rather than a hard route change, which preserves the "one canvas" feeling. (4) Color-with-character without amber/Inter is achievable via black/white base + per-project accent that floods in on hover (Phantom, Obys) — the accent is the only saturated thing, so discovery reads instantly. WebFetch cannot observe JS-driven motion; interaction descriptions below combine confirmed-resolving URLs with the documented behaviors from each site's Awwwards/Codrops entry and direct knowledge. All URLs verified to resolve at time of capture. Skipped pure 3D-game-world and split-hero refs per hard constraints. Recommend running scripts/motion-capture.ts on the top 4 (Quentin Hocdé, Sticky Grid demo, Fifth Year, Obys) before locking direction.md motion spec.
- Two distinct families emerged, both buildable for Miguel's system. (1) SHARED-ELEMENT / FLIP open: the clicked thumbnail's geometry is captured with Flip.getState(), the item is re-parented into a detail/window container, then Flip.from() animates position+size while siblings fade — the clicked image "travels" into the framed window with no jump; close reverses the timeline. This is the exact mechanic for "open ONE window at a time" (Codrops WebGL-gallery, Astro+Barba, Product-Grid-Preview all teach it with live demos + repos). (2) MODE/CANVAS switch: a calm draggable/zoomable canvas of items where selecting one enters an immersive lookbook/takeover with soft easing (Palmer dinnerware) — the model for Miguel's Design/Builder/Personal modes living on one canvas. For the WINDOW frame itself, clip-path reveal (cross/arms collapsing to expose the panel) is a cheaper, more "OS-window" feel than scaling a div, and pairs with auto-cycling imagery inside the open panel (image-as-gif/motion). Color-with-character precedents that aren't amber/Inter: Cyd Stumpel indigo #8082F8 on cream; Laurenti red #FF4040 on #181818. Codrops items ship live demos + GitHub repos — directly forkable for the FLIP/Barba layer. AVOID: the explorable-3D-world framing (BIG Studio) is off-brief (game-world), include only as a motion-quality reference, not structure.
- All URLs verified live (HTTP 200) via curl on 2026-06-13. WebFetch cannot see JS-driven interaction (only static HTML), so interaction descriptions draw on direct knowledge of these sites plus Awwwards interaction tags; the build team should re-capture each with scripts/motion-capture.ts before relying on specifics. KEY CROSS-CUTTING TECHNIQUE for Miguel's system: the strongest "imagery as living resource" pattern is the HOVER-SWAPS-POSTER-TO-VIDEO move (thumbnail is a still that becomes a looping muted clip on hover) combined with a CURSOR-CARRIED PREVIEW (a floating image/video tile that follows the pointer over a text list) — both give "easy discovery" without a hero, and both map cleanly onto his MODE canvas + one-window model: list of items as editorial type, imagery summoned on intent (hover), committed on click (opens the OS-window). Second buildable pattern: STICKER/GIF LAYER — small generated PNG-cutout characters or icons that idle-loop and react (scatter, wobble, magnetic-pull) to cursor proximity, good for the Personal mode's playful register. Avoid the retro-OS read by keeping the window chrome minimal and the type editorial (serif label role already in the project). Candidates deliberately span three registers so each MODE can borrow a different motion language: precise/editorial (Calot, Grain & Mortar, FORN), expressive-WebGL (Pertant, Igloo, Robin Noguier), playful-sticker (Abeto, Gusta). Color-with-character note: Abeto and Gusta show saturated non-amber palettes carried by the imagery itself rather than UI chrome.

## All refs
### Igloo Inc [2024-2025] — https://www.igloo.inc/
- interaction: A single continuous 3D world acts as the entire site: scrolling does not page-jump, it FLIES the camera through a connected icy environment (entering an igloo, descending into chambers) where each spatial zone IS a content section. Discovery is positional — you arrive at info by traveling to it. Hover on interactive 3D props gives subtle state/lighting reactions; the camera path is the navigation and transitions between sections are seamless in-world moves, never hard cuts. One persistent canvas, immersive scene-to-scene handoffs.
- visual resources: Custom three.js/WebGL world with PBR ice/glass materials, volumetric light, animated 3D characters (Pudgy Penguins) used as in-scene motion/wayfinding elements rather than static art.
- why: The cleanest precedent for Miguel's 'one canvas with modes, immersive editorial transitions between modes.' Proves a single 3D scene can BE the nav system with no page loads. Color has real character (icy blue/violet, not amber/gold). Easy discovery because the camera leads you.

### Active Theory v5 [2025] — https://activetheory.net/
- interaction: The portfolio runs as one moving WebGL surface. Hovering a case tile makes it BLOOM in place into a 60fps in-line video trailer while the two neighboring tiles drop ~2px to create a 'rack focus' depth illusion — focus is conveyed by motion, not a border. A radial menu doubles as global nav AND scroll-progress indicator on desktop, collapsing to a thumb tab bar under 480px. Clicking a tile animates it into a full-screen project experience via a fluid WebGL transition (preview morphs into the page) instead of a route swap.
- visual resources: Proprietary Hydra WebGL engine; in-place autoplaying video trailers used AS the hover state (image-as-motion), GLSL transitions, Draco-compressed meshes for 60fps.
- why: Closest match to 'items open in ONE window at a time' with editorial transitions — the tile literally expands into the full view. The hover-bloom + neighbor-drop is a directly buildable three.js+GSAP technique for an easy-to-read, discoverable grid that still feels alive. Radial menu = mode/progress in one.

### Noomo Labs [2025] — https://labs.noomoagency.com/
- interaction: An immersive 3D hero with a central manipulable object (sphere/jellyfish character) that you can interactively shape and that tracks/reacts to the cursor in real time. Scrolling drives 3D cards that transform dimensionally (tilt/rotate into depth) as they enter, and hovering a card pushes a 3D hover state — the card lifts and reorients toward the pointer. Navigation is storytelling-driven: scroll advances a narrated 3D journey where each beat reveals a project through motion rather than a static thumbnail.
- visual resources: WebGL + GSAP; 3D character/sphere as the interactive mascot/motion element, dimensional 3D cards using imagery mapped onto tilting planes.
- why: Shows playful, saturated color-with-character (not amber) plus 3D cards as the discovery unit — a model for Miguel's items that animate open. Real-time cursor-reactive object is the kind of 'hover is the magic' centerpiece for a mode canvas.

### a-0.design (Mysterious 3D portfolio menu) [2025] — https://a-0.design/
- interaction: Navigation is a horizontal 3D menu: discrete 3D objects float in a row and you scrub/drag horizontally to move through them. Hovering an object triggers a WebGL state change (it animates/illuminates) signaling it's the active target; selecting it routes into that section. The 3D objects ARE the menu items — no text-list nav — so discovery happens by traveling laterally through a 3D object lineup.
- visual resources: WebGL/three.js 3D objects as menu tokens with hover-driven material/animation states; minimal editorial typography over the 3D row.
- why: Direct precedent for '3D objects as navigation' in an editorial (non-game) frame, with horizontal scrub that could map to Miguel's mode-switching axis. Object-as-menu-item with hover-to-activate is exactly the in-mode discovery grammar.

### THREE DIMENSIONS (Webflow × Spline showcase, Dirk Lach) [2025] — https://threedimensions.webflow.io/
- interaction: A working catalog of Spline interaction primitives mapped to triggers: hover over a 3D object morphs it (state transition), CLICK transforms it into a different form/reveals content, the object continuously follows the cursor, scroll drives 3D animation along the page, and a keyboard key (X) toggles hidden objects into view. Demonstrates On Hover / On Click / On Scroll / drag / collision / trigger-area events as discrete, composable interactions.
- visual resources: Spline scenes embedded in Webflow; click-to-transform 3D objects and cursor-following geometry as the motion vocabulary.
- why: The Spline-native 'how-to' reference: shows exactly which hover/click/scroll/key events are achievable no-/low-code, so Miguel can specify in-mode interactions (hover=bloom, click=open window) knowing they map to real Spline Events. Good menu of triggers for the system.

### Spline — 3D Websites (official solutions + community) [2025-2026] — https://spline.design/solutions/3d-websites
- interaction: Spline's interaction model: objects carry STATES (alternate property sets) and EVENTS (On Click / On Hover / On Start / On Scroll / On Key / drag) that tween between states. In published scenes, hovering a 3D element transitions it to a hover state (color/scale/position), clicking fires a transition or opens linked content, and scroll scrubs a Timeline (2025 keyframe tool) so the scene animates as you move down — letting a single scene serve as scroll-driven navigation.
- visual resources: Native Spline real-time 3D: states/events/Timeline; 3D UI components, interactive icons and product objects usable as navigation tokens.
- why: Canonical source for the in-mode 'magic': defines the exact hover/click/scroll event primitives and the new Timeline (Nov 2025) for scroll-synced scene motion — the build path for a Spline-driven mode canvas. Theme system (light/dark) supports editorial color control, not default amber.

### Messenger (immersive WebGL site) [2025] — https://metabole.studio/en/blog/immersive-website-examples
- interaction: A real-time spinning WebGL planet anchors the page; a 3D delivery character navigates across the planet's geography as you scroll, so progress through the narrative is shown as travel across a rotating 3D globe. Scroll rotates the planet and advances the character to the next region/section — the globe is both the hero and the wayfinding device. (Indexed via this curated breakdown; planet-as-navigator pattern.)
- visual resources: Real-time WebGL planet with a 3D character used as an animated progress/wayfinding element rotating with scroll.
- why: Example of a single 3D object (globe) doubling as the navigation surface with scroll = rotation = section change — a compact version of Igloo's travel-to-discover idea that's easier to build and reads instantly for an experience designer.

### Bruno Simon Portfolio 2025 [2026] — https://bruno-simon.com/
- interaction: A persistent 3D canvas you actively pilot — you drive a small vehicle through a physics-enabled 3D world (real collisions via Cannon.js) and DISCOVER work/talks/teaching by driving up to objects and zones that act as the navigation; arriving at an object reveals its content. Drag/keys steer; the scene is the menu.
- visual resources: Three.js + Cannon.js physics world; drivable 3D vehicle and 3D props as navigable, content-bearing motion objects.
- why: Boundary reference (an explicit constraint EXCLUDES game-worlds), included only to mark the line: it shows the ceiling of 'scene-as-navigation/physics' so Miguel can borrow the persistence + drive-up-to-reveal idea WHILE staying editorial and avoiding the explorable-game-world it exemplifies.

### Quentin Hocdé — Portfolio 2026 [2026] — https://quentinhocde.com
- interaction: Work index is a 3D infinite gallery (/works): on SCROLL, project plates advance through z-space on a continuous belt rather than paging, easing with momentum so you can fling and settle. HOVER over a plate snaps a shader-fluid distortion that ripples from the cursor and warms the plate forward; the custom cursor smears liquid trails tied to velocity. CLICK runs a homepage-style reveal/transition (GSAP + WebGL) that wipes the gallery and slides the single project into focus — the archive section then animates filters in place rather than reloading.
- visual resources: Shader fluid mouse field as the ambient motion layer; project plates are full-bleed imagery treated as moving tiles, not static cards — imagery doubles as the navigation surface.
- why: Closest live proof of a single-canvas, mode-like navigation where scroll IS the browse and click expands one item — without a split hero. Monochrome base (#fff/#000) leaves room for Miguel's own accent. Astro+GSAP+WebGL stack mirrors the intended three.js+GSAP build.

### Codrops — Sticky Grid Scroll (live demo) [2026] — https://tympanus.net/Tutorials/StickyGridScroll/
- interaction: A 425vh pinned section drives ONE GSAP scroll timeline through four phases: (1) 0-45% grid reveals — even columns slide down, odd columns slide up, stagger 0.06 each; (2) 45-90% the whole grid scales to 2.05x while the left column shifts -40% and right +40% and the center column items move ±40%, parting like curtains around a focal item; (3) 90-95% a title slides to final position and description+button fade in with pointer-events enabled; (4) 95-100% scene stabilizes. Overlapping tweens (zoom starts 0.6s before reveal ends) keep it continuous.
- visual resources: Grid cells are imagery tiles that scale/translate as motion elements; the expansion itself is the animation — images behave like a kinetic contact sheet that resolves into a hero plate.
- why: Direct, copyable blueprint for the immersive mode-to-mode transition AND the click-to-open: scroll parts a grid of items and one expands to a focused window with copy settling last. Exactly the 'one OS-window at a time' choreography, editorial not gamey, fully GSAP.

### Fifth Year (my5thyear) [2025] — https://www.my5thyear.com
- interaction: Project list/cards play a muted looping VIDEO preview the instant the pointer enters a card; the card expands slightly to host the clip, and on continued intent the preview enlarges toward a detail/expand state. Leaving the card collapses the video back to its poster frame. Effectively turns a quiet index into a hover-driven motion reel without any click.
- visual resources: Video used as a hover-triggered motion thumbnail (the image IS a gif/loop); poster frame doubles as the static state, so every item is both photo and motion.
- why: Demonstrates 'animated thumbnail / hover-to-preview' as the primary discovery affordance — ideal for an experience designer who wants info revealed on intent, keeping the canvas calm until hovered. Card-expand maps to the windowed open model.

### Phantom (Phantom Land) [2026] — https://www.phantom.land/
- interaction: Work is a long editorial index of ~90 titles by year. HOVER on a title floods a project's imagery/WebGL plate into view (kinetic grid that reacts to cursor) and re-tints the page to that project's accent; the row lifts and tags animate in. SCROLL advances the index with momentum and parallax between the text column and the visual stage. CLICK transitions into the case as a full-bleed scroll-evolving sequence rather than a static page load.
- visual resources: WebGL kinetic grids and full-bleed plates summoned on hover; imagery is the reactive background canvas, recolored per project — color-as-wayfinding.
- why: Shows a TEXT-FIRST navigation system (not a hero, not a 3D world) where hover supplies all the visuals and a per-item accent gives color character — directly applicable to Miguel's mode index where titles open one window.

### Obys Agency [2025] — http://obys.agency/
- interaction: Custom cursor enlarges into a labeled disc ('view') over interactive items; HOVER on a project distorts/reveals its image with a clip-path or displacement wipe and a per-project color sweep. SCROLL is smoothed (Lenis-style) with type and image blocks easing at different rates for an editorial parallax. CLICK runs a full-screen masked page transition that carries the active image across into the case.
- visual resources: Displacement/clip-path image reveals on hover; full-bleed imagery treated as a wipe-able motion surface during transitions.
- why: Benchmark for editorial micro-interaction craft: refined type + restrained but characterful color + cursor-as-affordance. The masked transition is a clean reference for moving between modes/windows on one canvas.

### Cappen [2025] — https://cappen.com/
- interaction: Case index uses layered, scroll-triggered GSAP reveals: as each project enters, its image and caption rise on staggered tracks and a panel slides over the previous one (layered scroll, not paging). HOVER warms a card and nudges its imagery; CLICK opens the case as a fluid GSAP transition where the thumbnail scales up to become the hero — a seamless small-to-large handoff.
- visual resources: Project imagery scales and layers as the transition itself; panels of imagery slide as modular motion blocks.
- why: The thumbnail-becomes-hero handoff and layered panels are exactly the 'open in one window' behavior on a continuous canvas; dark base with bold type is a strong non-amber, non-Inter editorial register.

### Olivier Gillaizeau (French But Nice) [2025] — https://frenchbutnice.design/
- interaction: Project HOVER spawns a video/image preview attached to the cursor that follows the pointer with smoothed lag as you move down the text list; entering a new title cross-fades the floating preview to that project's clip. The list stays minimal type until hovered, when the floating media does the talking. CLICK opens the project with a transition out of that same media.
- visual resources: Cursor-following video/image preview: imagery used as a floating, pointer-tracked motion element rather than a fixed thumbnail.
- why: Canonical cursor-attached hover-preview pattern — perfect for a calm, type-led mode index where the visual is summoned on intent and travels with the cursor, reinforcing 'easy discovery' for an experience designer.

### Chipsa Design [2025] — https://chipsa.design/
- interaction: Homepage cases live on a WebGL/3D stage: HOVER bends and displaces a project's textured plate toward the cursor (the surface feels 'alive'), with a per-project color shift. SCROLL drives the plates along a curved path with inertia. CLICK explodes the active plate into a full case via a shader transition. Custom cursor scales and labels on interactive zones.
- visual resources: Generated/CGI textured plates as the interactive imagery; shader displacement on hover makes each image a deformable motion element.
- why: Shows characterful, saturated color and CGI motion kept inside a coherent navigation surface (not a free-roam game) — useful for the 'visual resources as motion' mandate while staying a directed, windowed system.

### Karma (Awwwards inspiration — Portfolio Hover Preview) [2025] — https://www.awwwards.com/inspiration/portfolio-hover-preview-karma-digital-agency
- interaction: Documented micro-interaction: hovering a project name in a list instantly reveals a thumbnail/preview that scales in and tracks toward the hovered row, swapping per item as the cursor moves; leaving collapses it. A focused, isolated capture of the hover-to-preview behavior with timing visible.
- visual resources: Thumbnail imagery scales/tracks on hover as the sole motion element over an otherwise static type list.
- why: A clean, isolated reference clip of the exact list-hover-reveals-thumbnail mechanic, useful as a timing/easing study for the mode index without reverse-engineering a full live site.

### Jitter — 2025 site refresh (Codrops case study) [2025] — https://tympanus.net/codrops/2025/09/02/a-behind-the-scenes-look-at-the-new-jitter-website/
- interaction: Behind-the-scenes of Jitter's own site: motion-graphics-native interactions where UI elements animate with springy, After-Effects-style easing on hover and scroll; sections assemble from animated component blocks (the same primitives Jitter exports), and scroll reveals choreographed multi-element entrances rather than single fades. Documents the exact 'Jitter-style motion-graphics feel' the brief names.
- visual resources: Animated component blocks and looping motion-graphic assets used as the building blocks of the layout — imagery as designed, exported motion rather than static art.
- why: Defines the target motion VOICE — playful, springy, motion-graphics editorial — and shows it applied to navigation/section reveals, not just decoration. Direct calibration source for the motion.md easing/character spec.

### Cyd Stumpel — Portfolio 2025 [2025] — https://cydstumpel.nl/
- interaction: Home is a vertical list/grid of work; CLICKING a project runs a shared-element page transition where the clicked media expands and carries through into the work-detail takeover, built on native CSS View Transitions + Scroll-Driven Animations rather than heavy JS. SCROLL inside detail drives layout reveals; navigating back reverses the same transition so the item returns to its origin slot. Multiple transition variants across the archive keep the open/close feeling like one continuous surface, not a page reload.
- visual resources: Project imagery is the shared element that physically travels between states; minimal indigo (#8082F8) on cream (#FFF5EE) lets the moving image be the motion event.
- why: Cleanest modern reference for 'one item expands into a framed detail and returns' as the whole navigation language — exactly Miguel's open-one-window-at-a-time, done editorially (not retro) with a strong two-color identity.

### Dennis Snellenberg — Portfolio [2024-2025] — https://dennissnellenberg.com/
- interaction: Work list where HOVER swaps/reveals a preview image and CLICK triggers a full immersive takeover: the project image scales/flips up to fill the viewport (GSAP + Barba.js + Locomotive), text and siblings animating out, then the detail world scrolls. A persistent close/back gesture collapses the takeover back to the list position. One project occupies the screen at a time — an app-like, single-window reading experience.
- visual resources: Large project plates used as the expanding element; micro-animations and parallax give the takeover app-like weight.
- why: Canonical 'click opens ONE immersive window, close returns' portfolio with GSAP/Barba — the structural blueprint for Miguel's OS-style single-panel-at-a-time, minus any retro chrome.

### Codrops — Scroll-Revealed WebGL Gallery (GSAP Flip + Three.js + Astro + Barba) [2026] — https://pixelimageeffect.pages.dev/
- interaction: CLICK a grid thumbnail: GSAP captures its state with Flip.getState(), non-selected images fade via shader uniforms, Barba.js keeps old+new DOM alive, the image is re-parented into the detail container and Flip.from() animates it (~1s, power3.inOut) from grid cell to full detail — the clicked image visually TRAVELS between pages with no jump, Three.js planes staying pixel-aligned with the DOM the whole way. Back reverses it.
- visual resources: Imagery rendered on Three.js planes with a shader reveal; image is both content and the motion element that flies into the window.
- why: The exact open/close mechanic for 'expand a card into a framed window and close back,' with a live demo AND forkable repo — the technical core of Miguel's windowed system, WebGL-grade.

### Codrops — Animated Product Grid Preview (GSAP + clip-path) [2025] — https://tympanus.net/Tutorials/GridToFullPreview/
- interaction: HOVER a card and four things fire at once: a cross-shaped clip-path mask collapses its arms to OPEN a full preview panel underneath, the four visible cards slide 2.5vw inward like puzzle pieces meeting, the preview scales to stay aligned, and an image gallery auto-cycles inside the revealed panel. Mouse-out reverses the whole timeline (arms re-expand, cards part, preview fades). 100ms debounce stops jitter.
- visual resources: Clip-path 'arms' are the window frame animating open; an auto-cycling product gallery makes the imagery behave as a gif/motion element inside the panel.
- why: Shows the WINDOW itself opening via clip-path (an OS-pane reveal, not a scaling box) with auto-playing imagery inside — directly buildable as the framed-panel reveal + in-panel motion for Miguel.

### Codrops — Animating Responsive Grid Layout Transitions with GSAP Flip [2026] — https://tympanus.net/Tutorials/GridLayoutTransitions/
- interaction: BUTTON controls (50–150%) change the grid's column count; GSAP Flip captures the old layout, CSS updates, then items reflow from old to new positions with expo.inOut easing. An optional pass adds a blur + brightness shift and staggered random-order item animation during the morph so the whole board re-composes like a living surface.
- visual resources: Item thumbnails are the animated units; blur/brightness pulse on transition reads as an editorial mode-change, not a filter gimmick.
- why: Models the MODE switch — Design/Builder/Personal as one canvas whose grid re-composes fluidly instead of cutting — the 'switch modes on one canvas' layer beneath the windowing.

### Codrops — Custom Page Transitions in Astro with Barba.js + GSAP [2026] — https://tympanus.net/codrops/2026/04/08/creating-custom-page-transitions-in-astro-with-barba-js-and-gsap/
- interaction: Walks through a suite of CLICK-triggered route transitions — WebGL dissolves, SVG-morph wipes, overlay panels, and animated pseudo-element reveals — all orchestrated by Barba.js holding two DOMs while GSAP animates the handoff, so leaving one view and opening the next feels like one panel sliding/morphing over another rather than a reload.
- visual resources: SVG morph + overlay shapes as the transition's visual body; technique-level, applicable to any imagery Miguel feeds it.
- why: The transition vocabulary (overlay/morph/wipe between views) for moving BETWEEN modes and into windows editorially; pairs with the Flip demos to form Miguel's full open/close motion system. Live demos + repo in-article.

### Palmer Dinnerware — Digital Canvas (case study + live) [2025] — https://www.awwwards.com/a-digital-canvas-for-palmer-dinnerware.html
- interaction: An interactive draggable/zoomable CANVAS of products you browse spatially, with a toggle to a conventional grid; SELECTING a collection enters a lookbook takeover with horizontal scroll and curated storytelling. Motion is deliberately calm — soft easing, fluid transitions tuned to feel slow and tactile — so entering and leaving a collection feels like stepping into and out of a framed room.
- visual resources: Product photography arranged as a spatial canvas; lookbook imagery drives the immersive detail as scroll-paced motion.
- why: The 'one canvas you move around, select to enter an immersive detail, exit back' pattern — Miguel's MODES-on-one-canvas with calm editorial motion, proving the canvas can stay legible and discoverable (not a game-world).

### Laurenti Web Design Studio [2025] — https://laurentiwebdesign.it/
- interaction: A floating hero 'motion system' where elements drift under controlled GSAP easing; SCROLL choreographs case studies into and out of a structured grid, and selecting a case study transitions into its detail with color-blocked, typography-led panels. Controlled, deliberate motion — content blocks animate in as composed frames rather than generic fades.
- visual resources: Bold color-blocking and oversized type act as the visual/motion units; imagery used sparingly as framed inserts.
- why: Color-with-character precedent (red #FF4040 on #181818) plus editorial, typography-forward panel transitions — a non-amber, non-Inter mood for Miguel's framed windows with restrained, designed motion.

### Synapser Studio [2025] — https://www.synapserstudio.com/
- interaction: Mouse-driven hero engagement, an animated studio-intro loader, then a project ARCHIVE you browse via scroll-driven storytelling where progressive disclosure unfolds content (GSAP + Three.js + Next.js) instead of dropdown menus — sections reveal and recede as composed frames as you move through, with 3D/video accents reacting to scroll and cursor.
- visual resources: Video and Three.js accents (warm neutral #dcd8c0 / #535352) used as scroll-reactive motion elements behind the content frames.
- why: Warm-neutral, immersive studio system showing discovery through progressive reveal (not menus) — a calmer reference for how Miguel's in-mode browse can feel guided and editorial while staying app-like.

### Julien Calot — Portfolio [2025] — https://www.juliencalot.com
- interaction: Project list/grid toggle: hovering a project title in list view summons an INFINITE FULLSCREEN SLIDER of that project's imagery that drifts continuously; switching to grid morphs the thumbnails with a transition rather than a cut. Microinteractions and filter/effect passes recolor images on hover. The image is never a static frame — it is always in motion (slow pan or auto-advance) and responds to which item you point at.
- visual resources: Photographic/rendered project stills used as auto-panning slides; imagery carries the motion, UI stays quiet.
- why: Textbook for Miguel's system: an editorial TEXT LIST where imagery is conjured by hover and committed by click — exactly the discover-by-pointing, open-in-window model. Not a split hero; the list IS the navigation.

### Pacôme Pertant — Portfolio [2025] — https://pacomepertant.com
- interaction: Scroll drives a WebGL SPIRAL: project image-tiles are threaded along a 3D coil, and as you scroll they rotate toward you, scale up, and the active one snaps to focus while sound swells; pointer movement parallaxes the whole coil. Each tile is a living motion plate (video/animated texture), not a flat photo, and the transition between projects is a continuous spatial move rather than a page change.
- visual resources: Animated/video textures mapped to 3D tiles; motion+sound fused as one resource.
- why: Shows immersive editorial TRANSITIONS BETWEEN modes done with three.js + scroll — Miguel's exact stack and his 'transition between modes is the magic' goal — without becoming an explorable game-world (it's on rails, one focus at a time).

### Abeto [2025] — https://abeto.co
- interaction: The cursor carries a PHYSICS-DRIVEN STICKER/GIF cluster: small animated cutout images idle-loop and scatter, wobble, and get magnetically tugged toward the pointer as you move; hovering project names swaps a floating preview tile that springs in with elastic motion and follows the cursor. Imagery behaves like loose physical objects reacting to you in real time.
- visual resources: Generated-style cutout stickers + looping gifs as cursor-physics objects (this is the imagery-as-living-resource pattern, literal).
- why: The playful 'Personal' MODE register: generated PNG-cutout characters as idle-looping, cursor-reactive stickers — a clear, discoverable motion language with saturated non-amber color carried by the imagery itself.

### Gusta Studio [2025] — https://gusta.studio
- interaction: Hovering a work entry pops an OVERSIZED IMAGE/VIDEO PREVIEW that tracks the cursor with spring lag; the preview is a looping clip, not a still, and tilts toward the motion direction. Scroll reveals sections with imagery that animates in (mask-wipe / scale) and decorative animated marks idle in the margins.
- visual resources: Looping video previews + idling decorative motion marks; color carried by the media.
- why: Cursor-carried looping-video preview over a quiet text list — the cleanest reusable 'hover summons motion imagery' mechanic for the in-mode list view, with character color.

### FORN Studio [2025] — https://forn.dk/en
- interaction: Project grid where each thumbnail is a still POSTER that swaps to a MUTED LOOPING VIDEO on hover, with a smooth crossfade and slight zoom; the cursor becomes a labelled 'view' token over media. Scroll advances with eased section transitions so imagery is continuously in subtle motion.
- visual resources: Still poster ⇄ looping video swap per item; the swap IS the discovery cue.
- why: The canonical poster-to-video-on-hover move at editorial restraint — directly maps to Miguel's item-summons-motion-on-hover, opens-in-window-on-click. Modern, not retro, Scandinavian editorial.

### Robin Noguier — Portfolio [2024] — https://www.robin-noguier.com
- interaction: Hovering a project in the list inflates a floating IMAGE/VIDEO TILE that follows the cursor and crossfades between projects as you sweep the list; clicking triggers a full-bleed image transition that carries the thumbnail into the case page (shared-element morph). Imagery is always mid-motion and spatially continuous between states.
- visual resources: Cursor-following video/image tile + shared-element morph on click.
- why: Best-in-class SHARED-ELEMENT transition (thumbnail morphs into the opened view) — exactly the 'item opens in one window' continuity Miguel wants, with editorial type and cursor-carried preview discovery.

### Grain & Mortar [2025] — https://grainandmortar.com
- interaction: Editorial work index where hovering a line item reveals a preview image that wipes in from a clip-path mask and drifts; scroll-linked reveals stagger imagery and type. Color blocks and imagery animate as you progress, giving a magazine-in-motion read rather than static framed photos.
- visual resources: Clip-path mask reveals of photographic plates; staggered scroll motion.
- why: Editorial, type-forward, with imagery summoned on hover — a calmer register for the 'Design' mode; demonstrates easy discovery (clear hover affordance) with character color and serif-friendly layout.

### creativeapproa.ch [2025] — https://creativeapproa.ch
- interaction: A roster/list where each name on hover spawns a small LOOPING PREVIEW that snaps to the cursor; the whole index behaves like a living contact sheet — multiple animated thumbnails can be triggered in sequence as you scan, each looping independently. Click opens the project in a focused view.
- visual resources: Per-item looping micro-previews acting as motion icons for each entry.
- why: Shows the 'living contact sheet' — a dense, discoverable index where imagery loops on demand per item, scalable to Miguel's many portfolio items inside one mode.

### Studio Lumio [2025] — https://www.studiolumio.com
- interaction: Scroll-snapped sections where project imagery enters via masked reveals and continuously parallaxes; hovering CTAs and thumbnails triggers magnetic pull and a looping media swap. Decorative animated marks idle around the type and react to pointer proximity.
- visual resources: Looping media swaps + idling reactive decorative marks.
- why: Balanced editorial+playful with magnetic hover and looping media swaps — a usable middle register and a clean example of motion designed as a system (idle + reactive states), matching the project's motion.md mandate.

### Ashwin Gupta — AI Portfolio in the Cosmos [2025] — https://www.ashwingupta.dev
- interaction: A scroll-driven 3D cosmos where AI-GENERATED IMAGERY is mapped onto floating bodies/cards that drift and orient toward the viewer; pointer parallaxes the field and hovering a body brings it forward with a glow and a looping texture. One focal item resolves at a time as you navigate.
- visual resources: AI-generated images as animated textures on drifting 3D bodies.
- why: Direct proof of GENERATED IMAGERY used as the living motion substrate (not framed photos) inside a scroll-navigated 3D space with one-focus-at-a-time discovery — close to Miguel's canvas-with-modes intent.

### Cuberto [2025] — https://cuberto.com
- interaction: Custom cursor is a soft blob that morphs into labels/arrows over interactive zones; hovering case thumbnails plays a looping video preview and the cursor magnetically snaps; scroll triggers eased horizontal/parallax moves and hand-animated icon stickers loop throughout. Imagery (illustration + video) is in constant designed motion.
- visual resources: Looping case videos + hand-animated illustrated icon/sticker loops; morphing cursor.
- why: Gold standard for cursor-as-discovery and animated illustrated ICONOGRAPHY with motion — informs Miguel's hover/cursor language and the iconography-with-motion tier, without retro framing.
