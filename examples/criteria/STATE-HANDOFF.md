# Criteria — RESUME HERE (handoff 2026-06-12, paused on usage limit)

## Where we are
Flagship project. **Brand + Direction LOCKED & approved. Build STARTED (scaffold only).**

### Done & approved (don't redo)
- `brief.md` ✅ approved · `assessment.md` ✅ (stack = **Next.js**) · `bench-directions.md` ✅ (Miguel picked **Direction C** — light editorial precision + dark engine rooms).
- 8 references analyzed in `library/references/` (augen, authkit, monopo, arcade, medusa, taito, orchid, runlayer) + linear. Library index regenerated.
- **BRAND.md LOCKED:** logo = `[•] criteria` lockup (custom geometric-rounded wordmark from gpt-image-2 "B" + bracket isotype via i2i, **round-7 treatment 3** = canonical at `brand/assets/criteria-lockup-canonical.png`; PNG only — **vector trace pending**, install potrace at build). Isotype = bracket `[•]`. Agents named by brackets: `criteria[LEGAL]` (NOT colour-coded).
- **direction.md LOCKED & approved 2026-06-12 (Checkpoint 2 passed).** Palette: linen #F2F1EC + ink #161310 + warm-grey #5C564C + engine-black #0C0E16 / surface #13161F / on-dark #E9ECF2 / hairline #DBD8CF. **Accent = "Criteria Iridescent"** soft pastel metallic sheen `linear-gradient(110deg,#B9A8EC,#8FB6F7,#5B86F0,#EC9BC6,#F4C49E)` — <3% viewport, ALWAYS bound to glossy material (never flat fill/background, never on type). Passed critic-slop SHOW. Type: **PP Neue Montreal** (display/body; dev stand-in Hanken Grotesk) + **Berkeley Mono** confined to data/notation (stand-in Spline Sans Mono).
- `SOURCES.md` = site tree (10 home sections + subpages, per-section steal map). `motion.md` = criterion-field shader spec (sourced: Codrops GPGPU / Three.js Journey particles-morph) + reveals + reduced-motion.

### Build state (in `projects/criteria/site/`)
- Next.js 16.2.9 + React 19 + **Tailwind v4** (uses `@theme` in `app/globals.css`) scaffolded ✅.
- Installed: `three @react-three/fiber @react-three/drei motion` ✅.
- `app/globals.css` still has DEFAULT scaffold tokens (geist/white/black) — **NOT yet replaced.**

## NEXT STEPS (in order) when revived
1. **Set tokens** in `app/globals.css` `@theme` from direction.md (linen/ink/grey/engine/hairline + iridescent gradient var + fonts Hanken Grotesk + Spline Sans Mono via `next/font/google` in `layout.tsx`). Tokens-only rule: builders consume tokens.
2. **Build the HERO** (senior, main loop) — engine-dark, `[•] criteria` mark, "Inteligencia con criterio.", the **criterion field** (R3F instanced-points morph noise→lattice, pointer attraction, lazy-loaded, reduced-motion static lattice), iridescent glossy demo pill, agent-bracket ticker. Capture (`scripts/capture.ts`), **validate with critic-slop BEFORE showing Miguel** (his standing rule), show.
3. Then sections 2–10 per SOURCES.md: hero+signature in main loop; standard sections via section-builder agents (opus, ≤5 parallel, one file each). Append SOURCES.md entry + capture per section.
4. critique loop → Checkpoint 3 → illustration (agent-representation system, shared style.json) → retro.

## Standing rules learned THIS run (all in library + memory)
- **Bench before build; validate my own output with critic-slop BEFORE showing Miguel** (don't make him the slop filter).
- Banned: amber/rust (Claude colour), cobalt-on-navy (vibecode), purple/violet flat gradients, generic "X Grotesk" stand-ins, hand-drawn SVG marks (generate→trace), uppercase eyebrows, bordered tinted cards, split hero text-left/interaction-right.
- Brand marks via gpt-image-2 (Dribbble-popular → reverse-prompt → generate → i2i to refine); lean on generation; i2i preserves locked letterforms.
- Shaders: source a real reference first, never hand-roll.
- fal via Composio (connected, account fal_ai_atony-bedrop): async queue always; nano-banana fetch uses BASE namespace `fal-ai/nano-banana-2`. Cost log: `assets/generated/cost-log.jsonl` (~$0.62 this run).
- Brand iteration artifacts: `brand/round-1..10` (round-7 = wordmark lock, round-10 = iridescent accent lock).
