# Design Language: SEY

> Extracted from `https://www.seycoffee.com` on June 11, 2026
> 300 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ff` | rgb(0, 0, 255) | hsl(240, 100%, 50%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 533 |
| `#858585` | hsl(0, 0%, 52%) | 56 |
| `#ffffff` | hsl(0, 0%, 100%) | 17 |
| `#cacaca` | hsl(0, 0%, 79%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`

### Text Colors

Text color palette: `#000000`, `#858585`, `#ffffff`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 533 |
| `#858585` | text, border | 56 |
| `#ffffff` | background, text, border | 17 |
| `#cacaca` | border | 1 |
| `#0000ff` | background | 1 |

## Typography

### Font Families

- **Times** — used for body (160 elements)
- **GT-Super-Text-Book** — used for body (93 elements)
- **GT-America-Condensed-Regular** — used for all (45 elements)
- **GTStandard-M** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 22px | 1.375rem | 400 | 30px | 2.2px | h1, h2 |
| 16px | 1rem | 400 | 18.4px | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 14px | 2.1px | a, h3, br, h2 |
| 13px | 0.8125rem | 400 | 14.3px | 1.95px | a |
| 12px | 0.75rem | 400 | 13.8px | normal | div, a, figure, img |
| 10px | 0.625rem | 400 | 11px | 1.5px | input |

### Heading Scale

```css
h1 { font-size: 22px; font-weight: 400; line-height: 30px; }
h3 { font-size: 14px; font-weight: 400; line-height: 14px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 18.4px; }
```

### Font Weights in Use

`400` (300x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-40 | 40px | 2.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-70 | 70px | 4.375rem |
| spacing-80 | 80px | 5rem |
| spacing-116 | 116px | 7.25rem |
| spacing-154 | 154px | 9.625rem |
| spacing-290 | 290px | 18.125rem |
| spacing-417 | 417px | 26.0625rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| full | 50px | 1 |

## CSS Custom Properties

### Other

```css
--sey-max-width: 1140px;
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
| xs | 320px | max-width |
| sm | 640px | min-width |
| md | 750px | max-width |
| lg | 999px | max-width |
| lg | 1000px | min-width |
| xl | 1300px | min-width |
| 1370px | 1370px | min-width |
| 2000px | 2000px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.125s`, `0.5s`, `0.25s`, `0.0625s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: 0.125s ease-in-out;
transition: height 0.125s, background-color 0.5s ease-in-out;
transition: fill 0.5s ease-in-out 0.125s;
transition: opacity 0.5s ease-in-out 0.25s;
transition: opacity 0.0625s ease-in-out;
transition: 0.25s ease-in-out;
transition: opacity 0.125s ease-in-out;
transition: transform 0.3s;
```

### Keyframe Animations

**shopify-rotator**
```css
@keyframes shopify-rotator {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(270deg); }
}
```

**shopify-dash**
```css
@keyframes shopify-dash {
  0% { stroke-dashoffset: 280; }
  50% { stroke-dashoffset: 75; transform: rotate(135deg); }
  100% { stroke-dashoffset: 280; transform: rotate(450deg); }
}
```

**acceleratedCheckoutLoadingSkeleton**
```css
@keyframes acceleratedCheckoutLoadingSkeleton {
  50% { opacity: var(--shopify-accelerated-checkout-skeleton-animation-opacity-start, 1); }
  75% { opacity: var(--shopify-accelerated-checkout-skeleton-animation-opacity-end, .5); }
  100% { opacity: var(--shopify-accelerated-checkout-skeleton-animation-opacity-start, 1); }
}
```

**sea-loader-blink**
```css
@keyframes sea-loader-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (5 instances)

```css
.button {
  background-color: rgb(0, 0, 255);
  color: rgb(0, 0, 0);
  font-size: 13px;
  font-weight: 400;
  padding-top: 12px;
  padding-right: 20px;
  border-radius: 0px;
}
```

### Inputs (3 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 1px;
  padding-right: 2px;
}
```

### Links (28 instances)

```css
.link {
  color: rgb(133, 133, 133);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (5 instances)

```css
.navigatio {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (10 instances)

```css
.foote {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Badges (1 instances)

```css
.badge {
  color: rgb(133, 133, 133);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 12px 20px 12px 20px;
  border-radius: 0px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 13px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 12px 20px 12px 20px;
  border-radius: 0px;
  border: 1px solid rgb(0, 0, 0);
  font-size: 13px;
  font-weight: 400;
```

### Input — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 1px 2px 1px 2px;
  border-radius: 0px;
  border: 0px 0px 1px none none solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 12px 20px 12px 20px;
  border-radius: 0px;
  border: 1px solid rgb(0, 0, 0);
  font-size: 10px;
  font-weight: 400;
```

## Layout System

**0 grid containers** and **41 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| calc(100% - 140px) | 0px |
| 100% | 0px |
| 1370px | 0px |
| 676px | 0px |
| 328px | 0px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 8x |
| row/nowrap | 33x |

**Gap values:** `16px`

## Interaction States

### Button States

**""**
```css
/* Hover */
transform: none → matrix(1.05758, 0, 0, 1.05758, 0, 0);
```
```css
/* Focus */
transform: none → matrix(1.09248, 0, 0, 1.09248, 0, 0);
outline: rgb(0, 0, 0) none 3px → rgb(255, 255, 255) solid 2px;
```

### Link Hover

```css
color: rgb(133, 133, 133) → rgb(10, 10, 10);
border-color: rgb(133, 133, 133) → rgb(10, 10, 10);
outline: rgb(133, 133, 133) none 3px → rgb(10, 10, 10) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 79/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 71 !important rules — prefer specificity over overrides
- 81% of CSS is unused — consider purging
- 1563 duplicate CSS declarations

## Z-Index Map

**5 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 99999,2147483647 | header, div, div.S.e.a.-.A.c.c.e.s.s.i.b.i.l.i.t.y._._.L.o.a.d.e.r. .S.m.a.l.l. .B.o.t.t.o.m. .R.i.g.h.t |
| base | -100,-1 | div, img |

**Issues:**
- [object Object]

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| md | 1 |
| xl | 1 |

**Icon colors:** `#000000`, `rgb(0, 0, 0)`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| GT-America-Condensed-Regular | self-hosted | 400, normal | normal |
| GT-Super-Text-Book | self-hosted | 400, normal | normal |
| Sea-Accessibility-Open-Dyslexic | cdn | 400 | normal |
| Sea-Accessibility | cdn | 400, 700 | normal |
| Noto Serif Gurmukhi | cdn | 400 | normal |
| Open-Dyslexic | cdn | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 3 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 2 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (3x), 2:1 (1x), 4:3 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `62.5ms` | 62.5 |
| `xs` | `125ms` | 125 |
| `sm` | `250ms` | 250 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-in-out** (32 uses) — `ease`

## Component Anatomy

### button — 4 instances

**Slots:** label

### input — 2 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** Title Case (tight)

### Top CTA Verbs

- **shop** (2)
- **learn** (1)

### Button Copy Patterns

- "shop coffees" (1×)
- "learn more" (1×)
- "shop 2026 carlos saenz; machay pata - peru" (1×)

### Sample Headings

> DRINK BEAUTIFUL COFFEE
> OUR APPROACH
> SEY SUBSCRIPTIONS
> SPOTLIGHT:
> 2026 CARLOS SAENZ; MACHAY PATA - PERU
> News & Events
> OUR APPROACH
> SEY SUBSCRIPTIONS
> SPOTLIGHT:
> 2026 CARLOS SAENZ; MACHAY PATA - PERU

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** SEY: Explore a brilliant spectrum of flavors, aromatics, and acidities nurtured into existence by the dedicated craftsmanship of our extraordinary producing partners around the world

Alternates: blog-post (0.35), auth (0.35)

## Section Roles

Reading order (top→bottom): nav → content → nav → hero → testimonial → content → testimonial → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | hero | DRINK BEAUTIFUL COFFEE | 0.85 |
| 3 | testimonial | OUR APPROACH | 0.8 |
| 4 | content | OUR APPROACH | 0.3 |
| 5 | testimonial | SEY SUBSCRIPTIONS | 0.8 |
| 6 | content | SPOTLIGHT: | 0.3 |
| 7 | content | News & Events | 0.3 |
| 8 | footer | STAY UPDATED | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.2 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `icon-only` (confidence 0.4)
**Counts:** total 5, svg 0, icon 4, screenshot-like 0, photo-like 1
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
