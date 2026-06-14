# Product photography — full presence, dressed sets, anchored consistency

Origin: cafe-la-pepita retro (2026-06-12), Miguel's checkpoint-3 feedback.

## 1. Full-presence gallery (PDP)

> "Yo hubiera puesto la foto completa en esa sección izquierda para darle mucha presencia a la imagen."

The product image OWNS its panel: full-bleed within the gallery region, not a centered cutout floating in color. Size variants do NOT scale-morph the photo ("entre los tamaños lo que hace es mover el tamaño de la foto. Eso no me gusta") — show the selected size as its own full-presence shot, or keep one hero shot constant and signal size in UI only.

## 2. Dressed sets (decoration resources)

> "La hubiera decorado con recursos de granos, de pronto si es frutal, con frutas."

Product shots get STYLED SETS: scattered beans, cherry branches, fruit notes if the profile is fruity, fabric/wood textures matching the brand world. The set dresses the flavor story. Spec the set props in the photo brief like tokens.

## 3. Prompt quality via breakdown-of-winners (Miguel's steal-with-twist applied to packaging)

> "Buscar imágenes de packagings ganadores de café, pasarlos por un modelo que haga el breakdown del prompt y luego ese prompt usarlo."

Workflow (MANDATORY before generating packaging/product imagery):
1. Hunt award-winning packaging/product photography of the same category (The Dieline, BP&O, World Brand Design awards).
2. Multimodal breakdown of 2-3 winners → structured JSON (substrate, label anatomy, information density, finish, light, set, angle).
3. Generation prompts DERIVE from that breakdown with the project's twist. Generic prompts produce information-poor packs ("le falta mucha información, mucho detalle").

## 4. Consistency across the shot set (the i2i anchor law)

> "El packaging no es consistente. Cuando está horizontal, cuando la persona lo está sirviendo, cambia el packaging. Eso no debería ser así."

Text-to-image re-describes the pack each time → drift. After the FIRST approved pack render, every subsequent shot (lineup, in-use, angles) is IMAGE-TO-IMAGE / reference-anchored: pass the canonical pack render as input image and prompt only the scene change. Same rule as the lukas mascot canonical-pose workflow — one canonical render anchors the set.

## 5. The product-photographer role

Product/packaging imagery is a specialist task (set styling, light continuity, anchor management) — dispatch `.claude/agents/product-photographer.md`, not ad-hoc prompts inside other phases.
