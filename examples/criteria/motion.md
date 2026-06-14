# Criteria — Motion spec

Translates direction.md's motion language into concrete choreography. Personality: **precise + instant for UI; ambient + alive for the protagonist.** Restraint is the motion language (linear/augen); the one big move is the criterion field (monopo).

## The criterion field (protagonist)
- **Concept:** points in noise that resolve into an ordered lattice — criterion emerging from many specialized agents. The resolved "cell" is the `[•]` isotype. Lives in the engine-room (dark) sections; a quiet version may seed the hero.
- **Technique (sourced — Miguel's shader law):** GPGPU / instanced points morphing between a NOISE buffer and an ORDERED LATTICE target, pointer attraction resolving order locally. Reference implementations: Codrops "Crafting a Dreamy Particle Effect with Three.js and GPGPU" (2024) · Three.js Journey "Particles Morphing" / "GPGPU Flow Field Particles" · Maxime Heckel "Magical World of Particles with R3F and Shaders". Build in R3F (`@react-three/fiber` + `drei`); first pass may use an instanced-points + custom `shaderMaterial` morph (lighter than full GPGPU) and upgrade if needed.
- **Behavior:** ambient continuous breathing (never run-once); pointer attraction pulls local points to the lattice; a slow resolution wave travels so the field is always alive. Material quality + fine grain overlay (monopo). Color: neutral points; the iridescent sheen appears only on ≤1 highlight / the CTA, never the whole field.
- **Performance:** lazy-load the R3F canvas (dynamic import, below-fold or on first engine section); cap DPR at 2; pause when offscreen (IntersectionObserver); ≤ ~4–6k points desktop, fewer mobile.
- **Reduced-motion:** render the resolved lattice statically (no animation), pointer disabled.

## Scroll reveals
- Entrance: fade + translateY(16px), 450ms, ease-out `cubic-bezier(.2,0,0,1)`, stagger 60ms per element — NOT every element identical timing (avoid the uniform-fade tell). Trigger at ~15% in view, once.
- Section ground transitions (light↔engine): the dark chambers fade their ground in slightly ahead of content for the "arrival" beat.

## UI micro-motion
- Buttons/links: 150–200ms ease-out; the iridescent glossy pill shifts its sheen position subtly on hover (the sheen drifts ~8px), gloss highlight brightens — material, not scale. NO uniform `scale(1.05)`.
- Agent bracket pills: hover = the bracket node fills (criterion-met), 150ms.
- Nav: transparent → faint hairline-bottom on scroll past hero, 200ms.
- Numbers (metrics band): count-up on first view, 900ms ease-out, once.

## Never animates
- The wordmark (static, always). No looping decorative spin. No purple/glow pulse. No background gradient drift. Iridescent stays bound to glossy material (direction.md binding rule).
