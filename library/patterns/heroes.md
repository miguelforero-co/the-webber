# Hero patterns — cross-reference synthesis

Promoted from analyzed references (retro, 2026-06-11). Each entry: the move, where observed, when it works.

## Full-bleed photo, zero overlay, no fold CTA
Chipperfield, Norm. The building/product photo IS the argument; brand name stays small. Works when imagery is exceptional and the audience is contemplative. Fails for conversion-first products.

## Wordmark as illustration-scale display over imagery
Onyx (Bajern script ~150px over farm video). Brand name becomes the hero graphic. Works for brands with personality to burn; needs a display face with real character.

## Left-aligned max-size headline + arrival negative space
Linear (72px Inter 510, ~200px of dark above). The pause before the type makes it feel placed. Centering it or removing the space = generic dark SaaS.

## Single cinematic photograph as positioning statement
Mercury (desk in mountain meadow). One image does tagline+mood+positioning; avoids product-UI-in-hero entirely. Needs photography budget.

## Product-as-imagery without device chrome
Linear (raw UI, faint border, 4px radius, near-full width). Used in cifra with an HTML-built dashboard — stronger than screenshots because it's crisp at every viewport.

## Fused email-input + CTA as one unit
Mercury. Capture and conversion as a single composed object. B2B/SaaS only.

## Type-as-landscape with masked foreground (proved: cafe-la-pepita)
Brand name at viewport scale layered INSIDE photography: plate → type → same plate re-printed and CSS-masked to its bottom band, so the letters sit BEHIND foreground elements. Three-layer parallax under GSAP pin makes the name feel planted in the terrain. Steal lineage: Madre type-as-landscape + Onyx wordmark-as-illustration + Sey layered parallax. Works when the plate has clear depth layers (sky/ridge/foreground) — brief the plate generation for it. CAUTION (Miguel, checkpoint 3): pin/scrub junctions can jank (stuck moments, layer overlap) — review the scroll choreography FROM CODE, not just captures.

## Miguel's hero law (override, CALIBRATION §5)

> "No soy tan fanático de la típica texto a la izquierda, título grande, y a la derecha imagen/animación. Las que se toman en serio el hero: full height, 3D, gradiente mesh, fondos, fotografía intervenida, fotografía con animación de hover que muestra otras cosas."

→ **UPGRADED TO BAN (criteria post-run, 2026-06-12, CALIBRATION §13):** the text-left/visual-right split hero is no longer a last resort — it is BANNED. Miguel: "Quiero un hero impresionante. **Digno ganador de un premio.** Si tú crees que un hero texto a la izquierda y una imagen pixelada a la derecha se va a ganar un premio, eso te lo identifica mi papá." The bar is award-worthy: full-height shader / animated gradient / 3D / intervened photography, with craft ("le falta amor" kills a technically-present shader). Default exploration order: full-height immersive (photo/3D/shader/mesh) → typographic full-bleed → product-immersive. Hero motion technique is STOLEN AS CODE from reference sites (read their JS/GLSL), never reconstructed from a screenshot. Research lead: YouTube "how to build a $10,000 website" breakdowns for construction techniques.

## Anti-pattern (ratified)
Centered headline + badge + two buttons + screenshot below = the canonical AI hero. Never.
