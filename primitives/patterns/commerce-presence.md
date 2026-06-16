# Commerce presence — a store must LOOK like a store

From Miguel's checkpoint feedback (LAW-grade):
> "Me faltó un call to action durante todo el proceso a comprar, me faltaron la lista de los productos. Esto sigue siendo un e-commerce... Solo tengo un pequeño textico que me dice configurar el café, pero no parece un botón. Esto es una tienda. Tiene que verse como una tienda."

## The rule

A narrative-led commerce site does NOT get to hide its store affordances behind editorial restraint. Both registers coexist:

1. **Persistent purchase path**: a buy CTA reachable from EVERY scroll position — sticky mini-bar, persistent nav CTA, or per-chapter buy links. One narrative CTA near the fold is not enough.
2. **CTAs look like buttons**: filled, sized, obviously pressable. A tracked caption with an underline reads as a footnote, not a call to action. (La Pepita's "Configurar el café" text-link failed this; the gold filled button passed.)
3. **Product list visible**: even a single-flagship store shows its purchasable units as a SHOP unit (the size/grind matrix as cards or a clear list) — visitors need to see "what can I buy" without entering a configurator.
4. **Nav carries commerce**: cart with live count + a direct shop link, always.

## Tension with editorial restraint

Devoción resolves it: editorial chapters AND unambiguous Shopify-grade commerce layers coexist; "add to cart" stays on the PDP but BUY entry points repeat down the page. Brightland: product 60% of hero + trust strip. Steal the coexistence, not just the editorial half.

## Checklist for builders (section-builder + senior)

- [ ] Can I buy (or reach buying) from every viewport of the page?
- [ ] Does every commerce CTA pass the "looks pressable" squint test?
- [ ] Is the purchasable lineup visible as a list/grid somewhere on the home?
- [ ] Does the nav show cart + shop at all times?

## Functional-flow verification (critique step — a store must WORK, not just look like one)
The evaluator and critic both noted that **stills cannot prove commerce works** — a store that screenshots like a store can still have a dead cart. For any project with a cart/PDP, the critique runs a headless interaction pass (Playwright) BEFORE the gate, asserting the real flow:
- open a product (PDP/drawer) → the size/variant picker requires a choice (add without a size does NOT add);
- add-to-cart increments the persistent bag count and the subtotal is correct;
- the cart/checkout CTA enables when the bag is non-empty;
- a SOLD-OUT unit is genuinely inert (not clickable, no add);
- zero console errors through the flow.
Run from the harness dir so `playwright` resolves (`node <script>.mjs` with the dev/file URL). A commerce build that passes the slop/craft pass but fails this flow is NOT done — the failure is a blocking finding, same as a missing artifact. (Companion: high-motion projects (animation ≥4/5) should also run `scripts/motion-capture.ts` so the brief's weighted motion is reviewed on frames, not assumed from stills.)
