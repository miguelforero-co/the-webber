# Source map — where criterion comes from

Verified-as-we-go map for the bench phase. Status: `ok` = fetched successfully · `try` = untested · `blocked` = needs workaround.
**Full verification with working URL patterns: `system/research/sources-verified.md` (2026-06-11) — use its patterns verbatim when hunting.**
Key statuses: OK with patterns → SiteInspire, Lapa Ninja, Landing.love, One Page Love, Minimal Gallery, Httpster, Landing Folio, Awwwards (JS-heavy), Dribbble, Webflow Showcase, 21st.dev. BLOCKED (403, browser/Apify only) → Godly, Land-Book, Mobbin, SaaS Landing Page. DEAD → Nicely Done Club, Page Collective (remove). Call to Idea → JS-only routing, browser-only.
Tool lead: **designlang/design-extract (same repo, 3.2k★)** — MCP server + Claude Code plugin + DTCG/Tailwind/shadcn emitters; evaluate as dembrandt complement (ROADMAP P1).

## Miguel's source list (FIRST — Miguel override, CALIBRATION §2)

Hunt order starts here. "Empiezo leyendo foros de donde están hoy las referencias buenas, porque eso cambia muy seguido" — so this list itself gets refreshed via forum/community checks per project.

| Source | Why (his words / use) |
|---|---|
| Forums/communities (current) | where good refs live NOW — changes constantly; check before each hunt |
| 21st.dev | vibe-code component cloning/prompting |
| shadcn ecosystem | clone-and-build base |
| Dribbble | visual + "startup logo"/isotype hunting (§9) |
| Awwwards | award patterns = validated criterion |
| Framer / Spline / no-code template markets | what sells = what converts |
| Famous designers' own sites | the bar |
| Godly | top curation |
| Mobbin | product UI patterns |
| Landing Love | "showcases websites with cool animations" |
| Land-Book | "one of the best — filter by nearly every category" |
| Built For Mars | "great UI/UX + a UX glossary whose UX feels amazing" |
| Webflow Showcase | cloneable templates included |
| UI Patterns (ui-patterns.com) | UI/UX principles deep-dive |
| Call to Idea | "inspiration FOR EACH COMPONENT — footers, testimonials, forms" → the per-section stealing engine |
| Nicely Done Club | UX + conversion principles |
| Landing Folio | landing-specific, extensive categories |
| SaaS Landing Page | SaaS-specific |
| Lapa Ninja | "top 5" |
| Page Collective | landing-specific favorite |
| One Page Love | single-page, many categories |
| Pinterest / Behance | brand/isotype hunting ("startup logo") (§9) |

## Award/curated galleries (design DNA)

| Source | URL | Status | Notes |
|---|---|---|---|
| Godly | godly.website | try | strongest modern curation |
| SiteInspire | siteinspire.com | ok (fetch) | category URLs need mapping — homepage fetch worked, category id guess failed |
| Minimal Gallery | minimal.gallery | try | |
| Lapa Ninja | lapa.ninja | try | landing-focused, large |
| Landing.love | landing.love | try | motion-heavy |
| Awwwards | awwwards.com | blocked? | Apify actor exists (paid) — ask Miguel |
| Mobbin | mobbin.com | try | app/product UI patterns |
| Httpster | httpster.net | try | |

## Component & interaction libraries (build DNA — review, steal, adapt)

| Source | URL | What for |
|---|---|---|
| 21st.dev | 21st.dev | community React/Tailwind components, prompt-to-component patterns |
| shadcn/ui | ui.shadcn.com | component architecture baseline (React stacks); local skill `vercel:shadcn` exists |
| Aceternity UI | ui.aceternity.com | motion-heavy marketing components (audit for slop before stealing) |
| React Bits | reactbits.dev | animated primitives |
| Uiverse | uiverse.io | CSS micro-interactions (curate hard — much is slop) |
| Magic MCP | (connected: mcp__magic__*) | 21st.dev component builder/inspiration/refiner tools IN-SESSION |

## Motion references

Freshness note (2026-06-11, cafe-la-pepita sweep): CSS scroll-driven animations now ship in ALL major browsers (Firefox 144 enabled mid-2026) — viable for simple scrub effects, zero-JS, compositor-thread. GSAP ScrollTrigger still required for pinning/sequencing/callbacks. Lenis is the 2026 industry standard for smooth momentum scroll. Heritage-spirits sites are poor fetch targets: Macallan = Cloudflare block, Glenfiddich = age-gate, Hennessy = maintenance (2026-06-11).

| Source | What |
|---|---|
| animations.dev (Emil Kowalski) | taste-led motion course/examples |
| Motion (motion.dev) | React/JS animation library + docs |
| Awwwards site-of-the-day breakdowns | how award sites use motion sparingly |
| Linear/Mercury analyses (library) | restraint as motion language |

### Generative / shader references (Miguel's law, 2026-06-12: "cosas tan importantes como un shader, busca SIEMPRE referencias buenas antes de construir a pulso")
NEVER hand-roll a shader / generative hero / complex interaction from memory. Source a good reference implementation first, steal the technique, then adapt. Galleries to mine BEFORE writing any GLSL/WebGL/canvas protagonist:
| Source | What |
|---|---|
| Shadertoy (shadertoy.com) | the GLSL fragment-shader reference library — fluid, noise, raymarch, iridescence |
| Codrops / Tympanus (tympanus.net/codrops) | award-grade WebGL/Three.js tutorials + downloadable demos |
| Three.js examples (threejs.org/examples) | canonical R3F/Three patterns (fluid, points, postprocessing) |
| pmndrs drei + R3F examples (docs.pmnd.rs) | React-native Three helpers (MeshTransmission, shaderMaterial, points) |
| Spline community (spline.design) | no-code 3D scenes, exportable, good for hero protagonists |
| Codepen (search by technique) | isolated canvas/shader effects to read and adapt |
| Awwwards + monopo/augen analyses (library) | how studios deploy a generative protagonist WITH restraint |
Rule: the motion.md spec must cite the reference implementation(s) the protagonist derives from — same as direction.md cites palette/type references.

## Editorial type/color sources (human criterion)

Typewolf · Fonts in Use · Fontshare (ITF curation) · Google Fonts ONLY via an editorial citation, never browsing by popularity.

## Brand/packaging references (for brand-identity phase)

The Dieline (packaging) · BP&O (brand identity reviews) · Brand New (underconsideration.com) · Fonts in Use brand tags.
