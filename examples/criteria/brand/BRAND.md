---
project: criteria
date: 2026-06-12
phase: brand
status: core identity LOCKED (Miguel-approved across rounds 1-7)
direction: C — light editorial precision + dark engine rooms
---

# Criteria — Brand

## Thesis
**Criteria = IA con criterio.** Services operated by AI agents built from the judgment of real industry operators — not raw LLM output. The "IA" lives literally inside the name (Criter‑**IA**). The brand's job is to *prove* criterion through restraint and craft, not claim it (the site is the proof — see brief audience insight).

## Logo / wordmark — LOCKED
- **Lockup:** `[•] criteria` — the bracket isotype + the wordmark, as one piece.
- **Wordmark:** custom geometric-rounded lowercase letterforms with character (distinctive square 'i' dots, a precise cut on the 't', a tailed 'a'). Originated via the Dribbble-informed gpt-image-2 loop (round-6 "B"), then the bracket added via image-to-image (nano-banana-2/edit) preserving the exact letterforms (round-7, treatment 3).
- **Canonical asset:** `projects/criteria/brand/assets/criteria-lockup-canonical.png`.
- **PENDING (build-time):** vector trace to clean SVG (install potrace/vtracer at build; reduce nodes, snap, single fill). The wordmark is CUSTOM — it is not a licensable face, so production uses the traced vector, not a font.

## Isotype — LOCKED (Miguel approved)
- A pair of **square brackets enclosing one small solid square node** centered between them: `[•]`.
- Meaning: the bracket = the criterion/standard that *contains*; the node = the agent operating **inside** it. Certified = node filled.
- Reuse: the node/bracket "cell" is the seed that multiplies into the agent lattice inside the dark engine-room sections (the generative motion derives from the isotype, not the reverse).
- Reads at 16px / favicon. Works on light, on solid, and on engine-black.

## Color — LOCKED (neutral base + ONE iridescent accent)
Mostly-neutral discipline (taito/orchid/monopo): the brand base is warm-neutral. **One accent: "Criteria Iridescent"** — a soft pastel metallic-with-color sheen (lavender→icy-blue→cobalt→magenta→peach), `linear-gradient(110deg,#B9A8EC,#8FB6F7,#5B86F0,#EC9BC6,#F4C49E)` — used MINIMALLY (<3% of any viewport) and ONLY bound to glossy material (CTAs, icons, points, certified node, ≤1 field highlight). Never a flat fill/background, never on type. Agents are differentiated by the **logo's brackets** (`criteria[LEGAL]`), not by colour. Full spec + binding critic-slop rule in direction.md. Passed critic-slop (SHOW).

| Token | Hex | Role |
|---|---|---|
| Linen | `#F2F1EC` | dominant warm-light ground |
| Ink | `#161310` | text / headlines (warm near-black) |
| Warm grey | `#5C564C` | body / workhorse |
| Engine black | `#0C0E16` | dark engine-room ground (authkit blue-black) |
| Engine surface | `#13161F` | dark surfaces |
| On-dark | `#E9ECF2` | text on engine-black |
| Hairline | `#DBD8CF` | dividers (no bordered cards) |

- "Criterion-met / certified" signal = a **filled node / tonal device**, NOT a hue.
- Engine-room glows (if any) = cool-white `rgba(186,207,247,x)` — NEVER purple (authkit law).
- BANNED for this brand: amber/rust (Claude-default), cobalt-on-navy (vibecode), purple glow.

## Type direction (finalize in direction.md)
- The **wordmark** is custom (above). The **site running type** is a separate decision, grounded in references — NOT a generic stand-in grotesque (slop-tell).
- Working intent: a precise grotesque held at near-constant weight, size-only hierarchy, sentence-case section intros (augen PP Neue Montreal / taito Suisse Intl lineage) + a **mono confined to the data/notation/`IA` role** (linear's Berkeley Mono confinement). Locked in direction.md with real faces.

## Notation system (brand language)
Agents are catalogued like certified specimens (augen's `A¹` notation): `criteria^LEGAL`, `criteria^FISCAL`, `criteria^DATA`, `criteria^DISEÑO`. Superscript = the series; the agent reads as a model, not a promise. Certified agents carry the filled-node signal.

## Imagery / illustration system (illustration phase)
- **Shared language across the set** (Miguel: orchid blog / arcade UI-bento / runlayer per-section illos) — one style.json governs the whole site's imagery; per-section variety is allowed but the language is one.
- The **agent-representation system** replaces packaging as the brand-application surface: each industry agent gets a consistent visual identity in the engine-room language.
- Heavy use of **generation** (Miguel's directive): wordmark applications via i2i on the canonical mark; agent/engine imagery generated per the locked style.

## Rounds log (how we got here)
1–2: slop (built before bench) — rejected. 3: grounded board, isotype liked / wordmark + amber rejected. 4–5: gpt-image-2 wordmarks too generic ("startup sans"). 6: Dribbble-informed character batch → "B" typography chosen. 7: i2i added bracket to B, treatment **3 locked**. Color: no chromatic accent (engine carries color).
