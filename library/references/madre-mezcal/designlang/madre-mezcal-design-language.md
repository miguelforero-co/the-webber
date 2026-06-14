# Design Language: Madre Mezcal

> Extracted from `https://madremezcal.com` on June 11, 2026
> 1332 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f26c32` | rgb(242, 108, 50) | hsl(18, 88%, 57%) | 42 |
| Secondary | `#b7412a` | rgb(183, 65, 42) | hsl(10, 63%, 44%) | 64 |
| Accent | `#ebdec7` | rgb(235, 222, 199) | hsl(38, 47%, 85%) | 1953 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 604 |
| `#fcf0ed` | hsl(12, 71%, 96%) | 4 |
| `#66714d` | hsl(78, 19%, 37%) | 1 |

### Background Colors

Used on large-area elements: `#b7412a`, `#040503`, `#fcf0ed`, `#ebdec7`

### Text Colors

Text color palette: `#000000`, `#f26c32`, `#040503`, `#ebdec7`, `#b7412a`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ebdec7` | text, border, background | 1953 |
| `#000000` | text, border, background | 604 |
| `#b7412a` | background, border, text | 64 |
| `#f26c32` | text, border | 42 |
| `#fcf0ed` | background | 4 |
| `#66714d` | border | 1 |

## Typography

### Font Families

- **Highway Gothic** — used for body (581 elements)
- **Highway Gothic Wide** — used for body (570 elements)
- **Nouveau Hippie JNL** — used for body (104 elements)
- **Highway Gothic Expanded** — used for body (53 elements)
- **Letter Gothic Std** — used for body (21 elements)
- **GTStandard-M** — used for body (2 elements)
- **Times** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 64px | 4rem | 400 | 60px | -1.28px | div |
| 48px | 3rem | 400 | 52px | -0.96px | div, br |
| 24px | 1.5rem | 400 | 24px | -0.48px | div, a, img, button |
| 16px | 1rem | 400 | 19px | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 18px | 0.7px | a, div |
| 12px | 0.75rem | 400 | 16px | -0.24px | div, form, input, button |

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 19px; }
```

### Font Weights in Use

`400` (1332x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-16 | 16px | 1rem |
| spacing-29 | 29px | 1.8125rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-68 | 68px | 4.25rem |
| spacing-78 | 78px | 4.875rem |
| spacing-97 | 97px | 6.0625rem |
| spacing-111 | 111px | 6.9375rem |
| spacing-124 | 124px | 7.75rem |
| spacing-149 | 149px | 9.3125rem |
| spacing-173 | 173px | 10.8125rem |
| spacing-213 | 213px | 13.3125rem |
| spacing-224 | 224px | 14rem |
| spacing-256 | 256px | 16rem |
| spacing-304 | 304px | 19rem |
| spacing-320 | 320px | 20rem |

## CSS Custom Properties

### Colors

```css
--color-black: 255 255 255;
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--tw-ring-inset: ;
--tw-ring-offset-width: 0px;
--tw-shadow-colored: 0 0 #0000;
--tw-ring-color: rgba(59,130,246,.5);
--tw-ring-offset-color: #fff;
```

### Spacing

```css
--tw-numeric-spacing: ;
```

### Shadows

```css
--tw-shadow: 0 0 #0000;
--tw-drop-shadow: ;
```

### Other

```css
--tw-contrast: ;
--tw-backdrop-sepia: ;
--tw-sepia: ;
--tw-skew-x: 0;
--tw-ordinal: ;
--tw-backdrop-saturate: ;
--tw-backdrop-blur: ;
--tw-translate-x: 0;
--tw-backdrop-invert: ;
--tw-saturate: ;
--tw-scroll-snap-strictness: proximity;
--tw-grayscale: ;
--tw-scale-x: 1;
--tw-backdrop-hue-rotate: ;
--tw-brightness: ;
--tw-numeric-fraction: ;
--tw-backdrop-grayscale: ;
--tw-hue-rotate: ;
--tw-scale-y: 1;
--tw-pan-y: ;
--tw-backdrop-contrast: ;
--tw-skew-y: 0;
--tw-backdrop-brightness: ;
--tw-slashed-zero: ;
--tw-blur: ;
--tw-invert: ;
--tw-pan-x: ;
--tw-translate-y: 0;
--tw-backdrop-opacity: ;
--tw-numeric-figure: ;
--tw-rotate: 0;
--tw-pinch-zoom: ;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| sm | 640px | min-width |
| md | 768px | min-width |
| lg | 1024px | min-width |
| 2xl | 1536px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.5s`, `0.15s`, `0.3s`, `1s`

### Common Transitions

```css
transition: all;
transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.3s;
transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: 1s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  100% { transform: rotate(1turn); }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(1turn); }
}
```

**marquee-keywords**
```css
@keyframes marquee-keywords {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-400%); }
}
```

**marquee-keywords**
```css
@keyframes marquee-keywords {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-400%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (2 instances)

```css
.button {
  color: rgb(183, 65, 42);
  font-size: 24px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Inputs (9 instances)

```css
.input {
  color: rgb(4, 5, 3);
  border-color: rgb(4, 5, 3);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (81 instances)

```css
.link {
  color: rgb(235, 222, 199);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (24 instances)

```css
.navigatio {
  background-color: rgb(4, 5, 3);
  color: rgb(235, 222, 199);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(4, 5, 3);
  padding-top: 40px;
  padding-bottom: 21px;
  font-size: 16px;
}
```

### Modals (51 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Switches (3 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(242, 108, 50);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(183, 65, 42);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(183, 65, 42);
  font-size: 24px;
  font-weight: 400;
```

## Layout System

**4 grid containers** and **190 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 3x |
| 12-column | 1x |

### Grid Templates

```css
grid-template-columns: 402.656px 402.672px 402.656px;
gap: 16px;
grid-template-columns: 402.656px 402.672px 402.656px;
gap: 16px;
grid-template-columns: 85px 85px 85px 85px 85px 85px 85px 85px 85px 85px 85px 85px;
gap: normal 20px;
grid-template-columns: repeat(12, minmax(0px, 1fr));
gap: 16px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 78x |
| column/nowrap | 112x |

**Gap values:** `16px`, `8px`, `normal 20px`

## Interaction States

### Button States

**"YES"**
```css
/* Focus */
outline: rgb(183, 65, 42) none 3px → rgb(183, 65, 42) dotted 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 79/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 7 font families — consider limiting to 2 (heading + body)
- 73 !important rules — prefer specificity over overrides
- 80% of CSS is unused — consider purging
- 619 duplicate CSS declarations

## Z-Index Map

**6 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.h.e.a.d.e.r. .d.u.r.a.t.i.o.n.-.[.3.0.0.m.s.]. .p.a.g.e.-.h.e.a.d.e.r. .w.-.f.u.l.l. .g.r.i.d. .g.a.p.-.4. .g.r.i.d.-.c.o.l.s.-.3. .f.i.x.e.d. .t.o.p.-.0. .z.-.1.0. .p.-.3. .p.b.-.5. .l.g.:.p.-.5. .t.e.x.t.-.b.l.a.c.k. .f.o.n.t.-.w.i.d.e, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .b.g.-.b.l.a.c.k./.8.0. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .o.p.a.c.i.t.y.-.0. .z.-.1.0. .t.r.a.n.s.i.t.i.o.n.-.a.l.l. .d.u.r.a.t.i.o.n.-.5.0.0, div.l.g.:.m.a.x.-.w.-.2.x.l. .m.x.-.a.u.t.o. .t.e.x.t.-.c.e.n.t.e.r. .l.g.:.h.-.1./.6. .f.l.e.x. .j.u.s.t.i.f.y.-.e.n.d. .i.t.e.m.s.-.e.n.d. .z.-.1.0 |
| base | -100,-100 | div |

## SVG Icons

**5 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| md | 3 |
| xl | 2 |

**Icon colors:** `#F26C32`, `#040503`, `#EBDEC7`, `url(#pattern0)`, `#FCF0ED`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Highway Gothic | self-hosted | 400 | normal |
| Highway Gothic Wide | self-hosted | 400 | normal |
| Highway Gothic Expanded | self-hosted | 200 | normal |
| Highway Gothic Narrow | self-hosted | 200 | normal |
| Letter Gothic Std | self-hosted | 200 | normal |
| Nouveau Hippie JNL | self-hosted | 200 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 44 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 9 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 2:3 (17x), 1:1 (16x), 3:4 (16x), 4:3 (2x), 3:2 (2x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |

### Easing Families

- **custom** (123 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `spin` | rotate | transform | 1 |
| `spin` | rotate | transform | 1 |

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **yes** (1)

### Button Copy Patterns

- "yes" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Artisanal goods made by Madre Mezcal.

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.349 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.346)
**Counts:** total 53, svg 0, icon 0, screenshot-like 0, photo-like 30
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.773)

Evidence:
- tailwind-like class density 74%

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Highway Gothic` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
