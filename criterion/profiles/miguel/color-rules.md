# Color & imagery language — Miguel's rules (LAW, CALIBRATION §3)

## Palette structure

Always built as: **base colors + lights + darks + accents + gradients** — a full token family, not just "dominant + accent".

## No banned combos — context is the law

> "La realidad es que todo puede funcionar en el contexto correcto. Por eso es tan importante la referenciación."

Color comes from references, never invented: "de un sitio me copio el color, de otro la tipo." No purple-ban dogma beyond slop-tells; the question is always "what does the winning reference set do".

## Photography language follows direction

> "Si es un lenguaje minimalista, la fotografía puede ser con un falso blur o falso niebla; si es algo muy colorido, se traduce eso también en la fotografía."

The photographic treatment is a TOKEN of the direction, specified in direction.md like a color.

## The photo-style extraction workflow (his core technique)

> "Cuando encuentres un sitio en Godly que es muy buen diseño, saca screenshots de las fotografías, pásalas a un modelo para que devuelva un JSON de estructura de cómo está armada, y a partir de eso construye. Robar, siempre robar, con un twist."

Operational: bench/illustration phases screenshot the imagery of winning references → multimodal extraction → structure JSON (light, angle, treatment, grade) → our generation prompts derive from it with a deliberate twist. Applies to photography AND illustration systems (§7: "le tomo screenshot a la ilustración, se la paso al LLM que me dé el prompt de cómo se armó, le modifico dos cosas y esa es la base").
