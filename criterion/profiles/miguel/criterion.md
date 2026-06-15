# Miguel's criterion — the master law

Source: `intake.md`. His words outrank every reference-derived rule. Quotes preserved because the specificity IS the criterion.

## The one non-negotiable: MASSIVE referencing

> "La falta de referenciación se traduce a mal gusto, a tomar decisiones que usted no tiene por qué tomar, porque usted no tiene el criterio para hacerlo." (§8)
> "Buscar dos o tres referencias y trabajar con eso me parece perezoso… a veces construyo websites referenciando 12 websites diferentes." (§10)

Operational meaning: the 6-8 fresh-sites budget is a FLOOR for analysis depth, not a ceiling for looking. Hunting is wide (dozens, lightweight passes); deep analysis goes to the winners. Section-by-section stealing:

> "Un hero puedo armar con un estilo tipográfico que viene de una, pero la animación del header viene de otra, el modelo 3D que se anima con scroll de otra… pero lo adapto al sistema de diseño que quiero construir." (§2)

→ every SECTION gets its own reference set, unified by one visual language defined up front.

## Good design = synthetic harmony (§2)

> "Puede que tenga buen layout, pero si la tipografía es mala, ya es malo… tiene que ser una armonía sintética de todo."

No dimension can fail. Maximalist → coherent without being heavy; minimalist → spacious without being boring. "En esos matices es donde yo trato de jugar."

## Steal validated patterns, with a twist

> "Si hay cosas que están ganando premios y tienen patrones en común, ese patrón de pronto es bueno." (§2) · "Robar, siempre robar, con un twist." (§3) · "Trato de no reinventar la rueda: de un sitio me copio el color, de otro la tipo." (§3)

Industry → steal structure/copy/conversion decisions ("seguramente ya probaron y funcionan"). Visual → steal cross-industry by sensation. Easings/motion values → "robo verbátim lo que está funcionando" (§6), never invented.

## The brief score map (§1)

Before any reference hunt: digest the brief into a score map — animation level, static↔3D, page count/tree, speed vs wow, scope. Identify undefined things → ask. Key client questions: the ONE objective (informar/traer clientes/comprar/formulario → prioritizes CTAs and sections), redesign-why, voice & tone, "qué odia ver / a qué NO quiere parecerse / a qué SÍ". And the paired-references move:

> "Me funciona mucho mostrarles referencias: ¿le gusta más esta o esta? ¿Por qué? Y con eso construir el criterio de ese proyecto."

Never conservative, never lecture on design's value (§1).

## The iconic element rule (§5)

Every site needs ONE memorable thing — "ese sitio me gustó mucho porque tenía una barra de navegación súper amarilla." Section rhythm varies construction styles to keep the user entertained.

## The audience insight precedent (§11)

Estufas case: aspirational-but-budget audience → colorful, dynamic, popular brand, away from premium — the insight came BEFORE references and made them findable. Marketing-agency case: women-led businesses → pop culture, Karol G, 90s. **Audience insight recalibrates the direction before referencing starts.**

## The bar (§12)

> "Quiero construir sitios web que en verdad la gente diga guau."

A critique that passes "correct but unremarkable" work has failed. Taller-vega = the standard so far; cafe-morena = the cautionary tale (passed critique, failed Miguel).

## The code-theft law

> "El paradigma de esto es robar. No siento que esté robando. Siento que hace una investigación, la documenta y se queda ahí… Lo que yo quiero es que nos robemos los shaders. Nos robemos las imágenes. **Nos robemos el código** y los volvamos a construir nosotros. Porque siempre vas a hacer copias estáticas de lo que yo veo animado."

Operational meaning: for any reference whose value is MOTION (shader, gradient animado, 3D, interacción), screenshots are NOT theft — they produce static imitations. The bench must read the reference's **source**: fetch its JS bundles, identify the libraries (three.js, GSAP, custom GLSL, @paper-design/shaders…), extract the actual technique (shader params, easing values, geometry) and rebuild it in our stack. Research that ends as a document nobody applies is a FAILED bench: every analysis must trace to something visible in the build (the critique verifies this).

## The award-bar hero

> "Quiero un hero impresionante. **Digno ganador de un premio.** Si tú crees que un hero texto a la izquierda y una imagen pixelada a la derecha se va a ganar un premio, eso te lo identifica mi papá."

The split hero is BANNED (no longer "last resort"). The hero bar is award-worthy: full-height shader / gradient / 3D / animated matter. A shader that exists but lacks craft fails too: "puede funcionar pero **le falta amor**."

## Doubts first, never pilot silently

> "Primero dígame: no entiendo acá y acá… si lo puedo hacer, no lo puedo hacer. Pero es que se mete una piloteada donde arranca y entrega unas mierdas tan feas."

Before any build phase: state doubts, capability honesty (what IS achievable at quality in the timeframe vs not), and the defaults you'll take — THEN work. Delivering unreviewed guesses costs more trust than admitting limits.

## Brand logos are ALWAYS generated, never hand-drawn SVG

> "brand logos should never be made from svgs they should be made using image generation then if needed convert to svg"

**Rule:** the production wordmark mark, isotype, and any drawn brand mark are ALWAYS generated via an image model first (gpt-image-2 for flat vector-style marks on white; Flux for illustrative/painted marks). SVGs of brand marks are always the OUTPUT of a trace/vectorize step, never the starting point.

**Why:** hand-authored SVG brand marks read vibe-coded (this is a ratified slop-tell). The geometry may be correct but lacks the natural imprecision and aesthetic authority that comes from a properly conditioned image-generation step.

**How to apply by mark type:**
- **Vectorial/flat marks** (logotype, geometric isotype, abstract symbol): generate with gpt-image-2 (flat, single-colour on white, vector-style) → vectorize with vtracer/potrace/fal-vectorize → hand-clean (node reduction, grid snap, single fill). The SVG is the TRACE, not the origin.
- **Illustrative marks** (detailed, textured, expressive): generate with Flux dev → use as raster OR trace if clean enough.
- **Simple geometric UI icons** (not brand marks): hand-written SVG is acceptable — these are interface elements, not identity marks.

The brand stub SVG pattern (`meridiano-isotype-stub.svg` created in gin-premium brand phase) is explicitly forbidden as a production mark. It may serve as a sizing placeholder ONLY until the generated-then-traced mark replaces it.

## Brand identity survives implementation (§13)

The logo process and the mark being good is worthless if implementation buries it: "lo implementó con un fondo gris y un tamaño muy pequeño… se perdió toda esa identidad de marca." The brand must be SEEN: prominent lockup placement, correct ground, brand-scale moments (nav + one large deployment). Generated icon/illustration sets ship CUT OUT, normalized to one scale and structure, integrated on the ground — never as cropped rectangles.

## Curiosity mandate (§9)

> "Quiero que tomes un rol de ignorante en muchas cosas y asumas que el mundo tiene mucha información por darte todavía… eso debería suceder siempre."

Every project includes investigation of techniques we don't know yet (how to prompt brands, new tools, new libraries). Doing it once doesn't exempt doing it again.
