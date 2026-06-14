# Design Language: Devoción Coffee | Farm-Fresh Colombian Specialty Coffee

> Extracted from `https://www.devocion.com` on June 11, 2026
> 3812 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ffcf2b` | rgb(255, 207, 43) | hsl(46, 100%, 58%) | 168 |
| Secondary | `#5433eb` | rgb(84, 51, 235) | hsl(251, 82%, 56%) | 2 |
| Accent | `#fde3e3` | rgb(253, 227, 227) | hsl(0, 87%, 94%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 4870 |
| `#ffffff` | hsl(0, 0%, 100%) | 1879 |
| `#999999` | hsl(0, 0%, 60%) | 489 |
| `#666666` | hsl(0, 0%, 40%) | 271 |
| `#2c2c2c` | hsl(0, 0%, 17%) | 63 |
| `#e0e0e0` | hsl(0, 0%, 88%) | 16 |
| `#f5f5f5` | hsl(0, 0%, 96%) | 13 |
| `#252b39` | hsl(222, 21%, 18%) | 8 |
| `#5a5a5a` | hsl(0, 0%, 35%) | 5 |
| `#1a1a1a` | hsl(0, 0%, 10%) | 4 |
| `#cccccc` | hsl(0, 0%, 80%) | 4 |
| `#515b6d` | hsl(219, 15%, 37%) | 4 |

### Background Colors

Used on large-area elements: `#ffffff`, `#000000`, `#ffcf2b`, `#f7f5f0`

### Text Colors

Text color palette: `#000000`, `#ffcf2b`, `#ffffff`, `#1a1a1a`, `#666666`, `#101010`, `#dc3545`, `#333333`, `#2e7d32`, `#d32f2f`

### Gradients

```css
background-image: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 4870 |
| `#ffffff` | background, text, border | 1879 |
| `#999999` | background, text, border | 489 |
| `#666666` | text, border | 271 |
| `#ffcf2b` | text, border, background | 168 |
| `#2c2c2c` | text, border | 63 |
| `#f5060a` | text, border | 48 |
| `#e0e0e0` | border | 16 |
| `#f5f5f5` | background, border | 13 |
| `#252b39` | border | 8 |
| `#021cf7` | text, border | 6 |
| `#002208` | text, border | 6 |
| `#5a5a5a` | border, text | 5 |
| `#1a1a1a` | text, border | 4 |
| `#dc3545` | text, border | 4 |
| `#cccccc` | background, border | 4 |
| `#515b6d` | text, border | 4 |
| `#a8a8a8` | border | 3 |
| `#580101` | text, border | 3 |
| `#5433eb` | background | 2 |
| `#2e7d32` | text, border | 2 |
| `#d32f2f` | text, border | 2 |
| `#defae7` | background | 2 |
| `#395670` | text, border | 2 |
| `#101010` | text | 1 |
| `#a2aab6` | border | 1 |
| `#fde3e3` | background | 1 |

## Typography

### Font Families

- **ElementaPro** — used for all (2034 elements)
- **Courier New** — used for all (1173 elements)
- **LydiaBoldCondensed** — used for all (549 elements)
- **Times** — used for body (16 elements)
- **GTStandard-M** — used for body (14 elements)
- **Elementa** — used for all (8 elements)
- **Schibsted Grotesk** — used for body (4 elements)
- **arial** — used for body (3 elements)
- **launcher_icons_v2** — used for body (3 elements)
- **Source Sans Pro** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 65.8286px | 4.1143rem | 400 | 75.7029px | normal | div, h1, br |
| 48px | 3rem | 400 | 52.8px | 0.5px | h1 |
| 44px | 2.75rem | 400 | 44px | normal | span |
| 40px | 2.5rem | 400 | 44px | normal | h1 |
| 36px | 2.25rem | 400 | 43.2px | 0.5px | h2 |
| 32px | 2rem | 400 | 35.2px | normal | div, p, span, h2 |
| 28px | 1.75rem | 400 | 38.8px | normal | summary, span, svg, path |
| 24px | 1.5rem | 400 | 26.4px | normal | div, h2, span, p |
| 22.4px | 1.4rem | 400 | 31.36px | normal | a, svg, circle, path |
| 22px | 1.375rem | 400 | 33px | normal | a, span, button |
| 20px | 1.25rem | 400 | 30px | normal | a, span, div, p |
| 18px | 1.125rem | 500 | 22.5px | normal | a, strong, h2, span |
| 16px | 1rem | 400 | normal | normal | html, head, script, link |
| 14px | 0.875rem | 400 | 19.6px | normal | body, div, p, a |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, path, span |

### Heading Scale

```css
h1 { font-size: 65.8286px; font-weight: 400; line-height: 75.7029px; }
h1 { font-size: 48px; font-weight: 400; line-height: 52.8px; }
h1 { font-size: 40px; font-weight: 400; line-height: 44px; }
h2 { font-size: 36px; font-weight: 400; line-height: 43.2px; }
h2 { font-size: 32px; font-weight: 400; line-height: 35.2px; }
h3 { font-size: 28px; font-weight: 400; line-height: 38.8px; }
h2 { font-size: 24px; font-weight: 400; line-height: 26.4px; }
h4 { font-size: 20px; font-weight: 400; line-height: 30px; }
h2 { font-size: 18px; font-weight: 500; line-height: 22.5px; }
h3 { font-size: 16px; font-weight: 400; line-height: normal; }
h4 { font-size: 14px; font-weight: 400; line-height: 19.6px; }
h3 { font-size: 13px; font-weight: 600; line-height: 16.9px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 19.6px; }
```

### Font Weights in Use

`400` (3671x), `500` (72x), `700` (57x), `600` (12x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-28 | 28px | 1.75rem |
| spacing-35 | 35px | 2.1875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-46 | 46px | 2.875rem |
| spacing-60 | 60px | 3.75rem |
| spacing-70 | 70px | 4.375rem |
| spacing-80 | 80px | 5rem |
| spacing-95 | 95px | 5.9375rem |
| spacing-108 | 108px | 6.75rem |
| spacing-124 | 124px | 7.75rem |
| spacing-192 | 192px | 12rem |
| spacing-238 | 238px | 14.875rem |
| spacing-387 | 387px | 24.1875rem |
| spacing-427 | 427px | 26.6875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 245 |
| sm | 4px | 3 |
| md | 8px | 12 |
| full | 48px | 1 |
| full | 100px | 3 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(239, 239, 239) 0px 0px 0px 1px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 207, 43) 0px 0px 0px 0px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 207, 43) 0px 0px 0px 1px inset;
```

**sm** — blur: 0px
```css
box-shadow: rgb(0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.87 0 0) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**xs** — blur: 0px
```css
box-shadow: rgb(0, 0, 0) 0px 1px 0px 0px;
```

**xs** — blur: 1px
```css
box-shadow: rgb(136, 136, 136) 0px 0px 1px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 1px 4px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.2) 1px 1px 4px 0px;
```

**sm** — blur: 6px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 6px 0px;
```

**lg** — blur: 20px
```css
box-shadow: rgba(0, 0, 0, 0.15) 0px 4px 20px 0px;
```

**xl** — blur: 32px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 8px 32px 0px;
```

**xl** — blur: 60px
```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 20px 60px 0px;
```

## CSS Custom Properties

### Colors

```css
--hover-shadow-color: var(--color-shadow);
--colorBorder-yaco: "#1c1d1d";
--colorTextBody-yaco: "#1c1d1d";
--pd-logo-color: #8F17D1;
--kl-reviews-color-light-gray: #e9e9eb;
--border-width-sm: 1px;
--variant-picker-button-border-width: 1px;
--style-border-drawer: 1px none rgb(0 0 0 / 50%);
--cart-primary-font-weight: 400;
--color-variant-hover-text: rgb(0 0 0 / 1.0);
--button-text-case-secondary: uppercase;
--style-border-radius-buttons-primary: 0px;
--variant-picker-border-width: 1px;
--border-width-md: 2px;
--font-accent--weight: 400;
--color-input-border: rgb(0 0 0 / 0.13);
--color-primary-button-hover-border: rgb(0 0 0 / 1.0);
--color-foreground-muted: rgb(0 0 0 / 0.6);
--awp-btn-bg: #FFCE2B;
--color-foreground-rgb: 0 0 0;
--color-white: #FFFFFF;
--input-disabled-border-color: rgb(0 0 0 / 0.05);
--style-border-radius-md: 0.8rem;
--color-border-rgb: 0 0 0;
--color-background-rgb: 255 255 255;
--color-primary-hover: rgb(0 0 0 / 1.0);
--button-font-family-secondary: ElementaPro, sans-serif;
--button-font-family-primary: ElementaPro, sans-serif;
--style-border-swatch-opacity: 10%;
--color-primary-button-border: rgb(0 0 0 / 0.11);
--input-disabled-text-color: rgb(0 0 0 / 0.5);
--color-variant-border: rgb(230 230 230 / 1.0);
--card-bg-hover: rgb(0 0 0 / 0.05);
--backdrop-color-rgb: 0 0 0;
--color-input-hover-background: rgb(245 245 245 / 1.0);
--font-h4--color: rgb(0 0 0 / 1.0);
--cart-secondary-font-style: ;
--color-primary-button-hover-background: rgb(255 207 43 / 1.0);
--color-variant-hover-border: rgb(0 0 0 / 1.0);
--color-input-background: rgb(255 255 255 / 1.0);
--border-width-lg: 5px;
--color-primary-button-text: rgb(0 0 0 / 1.0);
--style-border-width-primary: 0px;
--variant-picker-border-opacity: 10%;
--card-width-small: 10rem;
--color-shadow-rgb: 0 0 0;
--border-color: rgb(0 0 0 / 0.5);
--font-h2--color: rgb(0 0 0 / 1.0);
--style-border-swatch-style: solid;
--font-h1--color: rgb(0 0 0 / 1.0);
--kl-reviews-stars-primary-font-font-weight: 400;
--style-border-radius-buttons-secondary: 0px;
--font-accent--style: normal;
--color-variant-text-rgb: 0 0 0;
--color-secondary-button-text: rgb(0 0 0 / 1.0);
--style-border-radius-lg: 1rem;
--style-border-radius-pills: 0px;
--color-error: #8B0000;
--color-primary-rgb: 102 102 102;
--color-border: rgb(0 0 0 / 0.11);
--kl-reviews-stars-primary-font-font-size: 16px;
--font-h6--color: rgb(0 0 0 / 1.0);
--color-black: #000000;
--color-foreground: rgb(0 0 0 / 1.0);
--input-disabled-background-color: rgb(0 0 0 / 0.1);
--color-primary-hover-rgb: 0 0 0;
--awp-btn-border: #FFFFFF;
--color-foreground-heading-rgb: 0 0 0;
--kl-reviews-stars-primary-font-color: #000000;
--color-outofstock: #C8C8C8;
--style-border-radius-50: 50%;
--color-input-text: rgb(0 0 0 / 1.0);
--style-border-radius-sm: 0.6rem;
--kl-reviews-stars-star-color: #FFCF2B;
--style-border-width-inputs: 1px;
--variant-picker-border-style: solid;
--color-variant-text: rgb(0 0 0 / 1.0);
--cart-secondary-font-family: ;
--color-variant-hover-background: rgb(255 255 255 / 1.0);
--color-selected-variant-hover-border: rgb(26 26 26 / 1.0);
--color-selected-variant-hover-text: rgb(255 255 255 / 1.0);
--button-text-case-primary: uppercase;
--shadow-popover: 0px 4px 20px rgb(0 0 0 / 0.15);
--card-border-focus: rgb(0 0 0 / 0.1);
--color-secondary-button-border: rgb(239 239 239 / 1.0);
--color-lowstock: #EE9441;
--card-border-hover: rgb(0 0 0 / 0.3);
--color-background: rgb(255 255 255 / 1.0);
--style-border-width-secondary: 1px;
--font-h3--color: rgb(0 0 0 / 1.0);
--color-foreground-heading: rgb(0 0 0 / 1.0);
--font-h5--color: rgb(0 0 0 / 1.0);
--style-border-swatch-width: 1px;
--color-secondary-button-hover-background: rgb(222 222 222 / 1.0);
--kl-reviews-stars-empty-star-color: #E5E5E5;
--color-selected-variant-border: rgb(0 0 0 / 0.11);
--color-secondary-button-hover-text: rgb(0 0 0 / 1.0);
--color-white-rgb: 255 255 255;
--color-selected-variant-text: rgb(255 255 255 / 1.0);
--style-border-width: 1px;
--color-input-text-rgb: 0 0 0;
--cart-primary-font-style: normal;
--style-border-popover: 1px none rgb(0 0 0 / 50%);
--color-shadow: rgb(0 0 0 / 1.0);
--style-border-radius-inputs: 0px;
--color-success: #006400;
--style-border-radius-popover: 0px;
--color-selected-variant-background: rgb(0 0 0 / 1.0);
--kl-reviews-stars-primary-font-font-family: 'Elementa', 'Courier New', Courier, 'Lucida Sans Typewriter', 'Lucida Typewriter', monospace;
--cart-secondary-font-weight: ;
--style-border-radius-xs: 0.2rem;
--color-variant-background: rgb(255 255 255 / 1.0);
--color-primary: rgb(102 102 102 / 1.0);
--cart-primary-font-family: ElementaPro, sans-serif;
--font-accent--family: LydiaBoldCondensed, serif;
--color-selected-variant-hover-background: rgb(26 26 26 / 1.0);
--color-secondary-button-background: rgb(239 239 239 / 1.0);
--color-primary-button-hover-text: rgb(255 255 255 / 1.0);
--color-secondary-button-hover-border: rgb(222 222 222 / 1.0);
--color-primary-button-background: rgb(255 207 43 / 1.0);
--color-instock: #3ED660;
```

### Spacing

```css
--fnd-in-store-fab-bottom-padding: 40px;
--fnd-in-store-fab-top-padding: 120px;
--margin-sm: 0.7rem;
--gap-md: 0.9rem;
--menu-font-2xl--size: 1.75rem;
--font-h3--size: 1.5rem;
--gap-3xl: 3rem;
--gap-xs: 0.5rem;
--slideshow-controls-size: 3.5rem;
--drawer-menu-inline-padding: 2.5rem;
--letter-spacing--heading-normal: 0em;
--font-h5--size: 0.875rem;
--gap-3xs: 0.125rem;
--font-h1--spacing: 0.25em;
--font-h5--spacing: 0.25em;
--font-h6--letter-spacing: 0em;
--letter-spacing--body-loose: 0.03em;
--padding-xs: 0.5rem;
--letter-spacing--body-normal: 0em;
--spacing-scale-md: 0.7;
--drawer-inline-padding: 25px;
--input-padding-y: 0.8rem;
--font-paragraph--spacing: 0.5em;
--font-h5--letter-spacing: 0em;
--font-size--lg: 1.125rem;
--font-size--h1: 2.5rem;
--margin-4xl: 2rem;
--menu-font-md--size: 1rem;
--spacing-scale-default: 1.0;
--padding-lg: 1rem;
--font-size--paragraph: 0.875rem;
--padding-md: 0.8rem;
--margin-lg: 1rem;
--menu-font-xl--size: 1.25rem;
--font-paragraph--size: 0.875rem;
--drawer-header-block-padding: 20px;
--font-size--h2: 2.0rem;
--letter-spacing--body-tight: -0.03em;
--letter-spacing--heading-tight: -0.03em;
--kl-reviews-stars-widget-margin-right: 0px;
--font-h1--letter-spacing: 0em;
--input-padding: 0.8rem 0.8rem;
--padding-4xl: 2rem;
--icon-size-lg: 1.5rem;
--font-size--md: 1rem;
--kl-reviews-stars-star-spacing: 0px;
--margin-2xs: 0.3rem;
--padding-xl: 1.25rem;
--gap-xl: 1.25rem;
--drawer-content-block-padding: 10px;
--kl-reviews-stars-widget-margin-left: 0px;
--font-h6--size: 0.625rem;
--gap-2xs: 0.3rem;
--padding-3xl: 1.75rem;
--icon-size-md: 1.375rem;
--font-size--h5: 0.875rem;
--margin-md: 0.8rem;
--font-size--6xl: 3.5rem;
--gap-lg: 1rem;
--icon-size-sm: 1.25rem;
--letter-spacing--display-loose: 0.03em;
--font-size--h4: 1.25rem;
--font-size--xl: 1.25rem;
--badge-rectangle-padding-block: 4px;
--margin-3xl: 1.75rem;
--badge-blob-padding-block: 4px;
--badge-rectangle-padding-inline: 10px;
--padding-5xl: 3rem;
--letter-spacing--heading-loose: 0.03em;
--gap-sm: 0.7rem;
--font-size--2xl: 1.5rem;
--letter-spacing--display-tight: -0.03em;
--font-size--5xl: 3rem;
--font-h3--letter-spacing: 0em;
--kl-reviews-stars-widget-margin-bottom: 0px;
--padding-2xs: 0.25rem;
--button-padding-block: 16px;
--font-size--h3: 1.5rem;
--font-h6--spacing: 0.25em;
--button-size-sm: 30px;
--font-size--sm: 0.875rem;
--checkout-button-gap: 10px;
--font-size--4xl: 2.5rem;
--peek-next-slide-size: 3rem;
--font-h3--spacing: 0.25em;
--input-padding-x: 0.8rem;
--menu-font-sm--size: 0.875rem;
--font-h4--size: 1.25rem;
--drawer-padding: calc(0.7rem + 7px);
--icon-size-2xs: 0.6rem;
--font-h1--size: 2.5rem;
--badge-blob-padding-inline: 16px 12px;
--font-size--2xs: 0.625rem;
--font-size--3xl: 2rem;
--button-padding-inline: 24px;
--padding-3xs: 0.125rem;
--font-h2--size: 2.0rem;
--spacing-scale-sm: 0.6;
--kl-reviews-stars-widget-margin-top: 0px;
--font-h2--spacing: 0.25em;
--button-size-md: 36px;
--menu-font-lg--size: 1.125rem;
--font-size--xs: 0.8125rem;
--padding-sm: 0.7rem;
--margin-3xs: 0.125rem;
--padding-6xl: 4rem;
--gap-2xl: 2rem;
--letter-spacing-md: 0.13em;
--button-size: 44px;
--font-h4--letter-spacing: 0em;
--font-h4--spacing: 0.25em;
--margin-6xl: 5rem;
--padding-2xl: 1.5rem;
--margin-5xl: 3rem;
--margin-xl: 1.25rem;
--font-h2--letter-spacing: 0em;
--scroll-margin: 50px;
--letter-spacing-sm: 0.06em;
--margin-xs: 0.5rem;
--font-size--h6: 0.625rem;
--letter-spacing--display-normal: 0em;
--icon-size-xs: 0.85rem;
--margin-2xl: 1.5rem;
--font-paragraph--letter-spacing: 0em;
```

### Typography

```css
--text-align-default: left;
--fnd-in-store-fab-text-animation-width-desktop: 33px;
--fnd-in-store-fab-text-animation-width-mobile: 26px;
--font-heading--style: normal;
--font-h1--case: uppercase;
--font-h4--family: LydiaBoldCondensed, monospace;
--line-height--heading-loose: 1.35;
--line-height--display-tight: 1;
--font-paragraph--line-height: 1.4;
--font-paragraph--case: ;
--font-subheading--family: LydiaBoldCondensed, monospace;
--font-paragraph--weight: 400;
--font-h1--style: normal;
--font-body--style: normal;
--font-h4--style: normal;
--line-height--body-loose: 1.6;
--font-h5--line-height: 1.2;
--font-h2--line-height: 1.1;
--font-h2--weight: 400;
--font-h5--style: normal;
--font-body--weight: 400;
--line-height--display-loose: 1.2;
--font-h2--case: uppercase;
--font-h4--case: uppercase;
--font-h3--style: normal;
--font-h1--line-height: 1.1;
--font-heading--weight: 400;
--font-h2--style: normal;
--font-subheading--weight: 400;
--line-height--body-tight: 1.2;
--line-height: 1;
--line-height--body-normal: 1.4;
--font-h3--weight: 400;
--button-text-case: ;
--line-height--display-normal: 1.1;
--menu-font-lg--line-height: calc(1.1 + 0.5 * min(16 / 18));
--font-heading--family: LydiaBoldCondensed, monospace;
--font-h6--weight: 400;
--menu-font-2xl--line-height: calc(1.1 + 0.5 * min(16 / 28));
--awp-btn-text: #000000;
--opacity-subdued-text: 0.7;
--font-h4--line-height: 1.1;
--line-height--heading-tight: 1.15;
--font-subheading--style: normal;
--font-h1--weight: 400;
--input-textarea-min-height: 55px;
--font-h6--line-height: 1.2;
--font-h2--family: LydiaBoldCondensed, monospace;
--font-h5--family: ElementaPro, sans-serif;
--line-height--heading-normal: 1.25;
--font-h3--family: LydiaBoldCondensed, monospace;
--font-h5--weight: 400;
--font-h6--family: LydiaBoldCondensed, serif;
--font-h1--family: LydiaBoldCondensed, monospace;
--font-h6--style: normal;
--font-body--family: ElementaPro, sans-serif;
--menu-font-md--line-height: calc(1.1 + 0.5 * min(16 / 16));
--font-h3--line-height: 1.1;
--font-h6--case: none;
--menu-font-xl--line-height: calc(1.1 + 0.5 * min(16 / 20));
--font-h3--case: uppercase;
--font-paragraph--style: normal;
--font-h4--weight: 400;
--menu-font-sm--line-height: calc(1.1 + 0.5 * min(16 / 14));
--font-paragraph--family: ElementaPro, sans-serif;
--font-h5--case: none;
```

### Shadows

```css
--shadow-blur: 20px;
--input-box-shadow-width: 1px;
--shadow-button: 0 2px 3px rgb(0 0 0 / 20%);
--input-box-shadow: 0 0 0 1px rgb(0 0 0 / 0.13);
--input-box-shadow-focus: 0 0 0 calc(1px + 0.5px) rgb(0 0 0 / 0.13);
```

### Radii

```css
--variant-picker-button-radius: 0px;
--kl-reviews-reviews-filter-button-corner-radius-fallback: 24px;
--variant-picker-swatch-radius: 0px;
```

### Other

```css
--hover-lift-amount: 4px;
--hover-scale-amount: 1.03;
--hover-subtle-zoom-amount: 1.015;
--hover-transition-duration: .25s;
--hover-transition-timing: ease-out;
--surface-transition-duration: .3s;
--surface-transition-timing: var(--ease-out-quad);
--sidebar-width: 25rem;
--narrow-content-width: 36rem;
--normal-content-width: 42rem;
--wide-content-width: 46rem;
--narrow-page-width: 90rem;
--normal-page-width: 120rem;
--wide-page-width: 150rem;
--section-height-small: 15rem;
--section-height-medium: 25rem;
--section-height-large: 35rem;
--fnd-in-store-fab-bubble-height: 80px;
--fnd-in-store-fab-bubble-height-range: calc(100vh - var(--fnd-in-store-fab-bottom-padding) - var(--fnd-in-store-fab-top-padding) - var(--fnd-in-store-fab-bubble-height));
--fnd-in-store-fab-bottom-height-percentage: 0;
--fnd-in-store-minimized-fab-bubble-height: 60px;
--fnd-in-store-minimized-fab-bubble-height-range: calc(100vh - var(--fnd-in-store-fab-bottom-padding) - var(--fnd-in-store-fab-top-padding) - var( --fnd-in-store-minimized-fab-bubble-height));
--animation-timing-default: cubic-bezier(0, 0, 0.2, 1);
--layer-section-background: -2;
--animation-timing-fade-out: cubic-bezier(0.4, 0, 0.2, 1);
--animation-values-slow: 0.2s ease-in-out;
--animation-values-fast: 0.0625s ease-in-out;
--shape--sunburst: polygon(100% 50%,94.62% 55.87%,98.3% 62.94%,91.57% 67.22%,93.3% 75%,85.7% 77.39%,85.36% 85.36%,77.39% 85.7%,75% 93.3%,67.22% 91.57%,62.94% 98.3%,55.87% 94.62%,50% 100%,44.13% 94.62%,37.06% 98.3%,32.78% 91.57%,25% 93.3%,22.61% 85.7%,14.64% 85.36%,14.3% 77.39%,6.7% 75%,8.43% 67.22%,1.7% 62.94%,5.38% 55.87%,0% 50%,5.38% 44.13%,1.7% 37.06%,8.43% 32.78%,6.7% 25%,14.3% 22.61%,14.64% 14.64%,22.61% 14.3%,25% 6.7%,32.78% 8.43%,37.06% 1.7%,44.13% 5.38%,50% 0%,55.87% 5.38%,62.94% 1.7%,67.22% 8.43%,75% 6.7%,77.39% 14.3%,85.36% 14.64%,85.7% 22.61%,93.3% 25%,91.57% 32.78%,98.3% 37.06%,94.62% 44.13%);
--ease-out-quad: cubic-bezier(0.32, 0.72, 0, 1);
--shape--blob: polygon(85.349% 11.712%, 87.382% 13.587%, 89.228% 15.647%, 90.886% 17.862%, 92.359% 20.204%, 93.657% 22.647%, 94.795% 25.169%, 95.786% 27.752%, 96.645% 30.382%, 97.387% 33.048%, 98.025% 35.740%, 98.564% 38.454%, 99.007% 41.186%, 99.358% 43.931%, 99.622% 46.685%, 99.808% 49.446%, 99.926% 52.210%, 99.986% 54.977%, 99.999% 57.744%, 99.975% 60.511%, 99.923% 63.278%, 99.821% 66.043%, 99.671% 68.806%, 99.453% 71.565%, 99.145% 74.314%, 98.724% 77.049%, 98.164% 79.759%, 97.433% 82.427%, 96.495% 85.030%, 95.311% 87.529%, 93.841% 89.872%, 92.062% 91.988%, 89.972% 93.796%, 87.635% 95.273%, 85.135% 96.456%, 82.532% 97.393%, 79.864% 98.127%, 77.156% 98.695%, 74.424% 99.129%, 71.676% 99.452%, 68.918% 99.685%, 66.156% 99.844%, 63.390% 99.942%, 60.624% 99.990%, 57.856% 99.999%, 55.089% 99.978%, 52.323% 99.929%, 49.557% 99.847%, 46.792% 99.723%, 44.031% 99.549%, 41.273% 99.317%, 38.522% 99.017%, 35.781% 98.639%, 33.054% 98.170%, 30.347% 97.599%, 27.667% 96.911%, 25.024% 96.091%, 22.432% 95.123%, 19.907% 93.994%, 17.466% 92.690%, 15.126% 91.216%, 12.902% 89.569%, 10.808% 87.761%, 8.854% 85.803%, 7.053% 83.703%, 5.418% 81.471%, 3.962% 79.119%, 2.702% 76.656%, 1.656% 74.095%, 0.846% 71.450%, 0.294% 68.740%, 0.024% 65.987%, 0.050% 63.221%, 0.343% 60.471%, 0.858% 57.752%, 1.548% 55.073%, 2.370% 52.431%, 3.283% 49.819%, 4.253% 47.227%, 5.249% 44.646%, 6.244% 42.063%, 7.211% 39.471%, 8.124% 36.858%, 8.958% 34.220%, 9.711% 31.558%, 10.409% 28.880%, 11.083% 26.196%, 11.760% 23.513%, 12.474% 20.839%, 13.259% 18.186%, 14.156% 15.569%, 15.214% 13.012%, 16.485% 10.556%, 18.028% 8.261%, 19.883% 6.211%, 22.041% 4.484%, 24.440% 3.110%, 26.998% 2.057%, 29.651% 1.275%, 32.360% 0.714%, 35.101% 0.337%, 37.859% 0.110%, 40.624% 0.009%, 43.391% 0.016%, 46.156% 0.113%, 48.918% 0.289%, 51.674% 0.533%, 54.425% 0.837%, 57.166% 1.215%, 59.898% 1.654%, 62.618% 2.163%, 65.322% 2.750%, 68.006% 3.424%, 70.662% 4.197%, 73.284% 5.081%, 75.860% 6.091%, 78.376% 7.242%, 80.813% 8.551%, 83.148% 10.036%, 85.349% 11.712%);
--variant-picker-swatch-width-unitless: 18;
--focus-outline-width: 0.09375rem;
--animation-timing-hover: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--backdrop-opacity: 0.15;
--animation-slideshow-easing: cubic-bezier(0.4, 0, 0.2, 1);
--input-email-min-width: 200px;
--height-small: 17.5rem;
--animation-speed: 0.125s;
--skeleton-opacity: 0.025;
--opacity-5: 0.05;
--icon-stroke-width: 1px;
--layer-window-overlay: 10;
--animation-speed-medium: 0.15s;
--opacity-90: 0.9;
--max-width--body-narrow: 35ch;
--drawer-height: 100dvh;
--opacity-15: 0.15;
--focus-outline-offset: 0.2em;
--animation-speed-fast: 0.0625s;
--opacity-60: 0.6;
--opacity-85: 0.85;
--animation-timing-fade-in: cubic-bezier(0.16, 1, 0.3, 1);
--variant-picker-swatch-height-unitless: 18;
--opacity-70: 0.7;
--max-width--heading-narrow: 30ch;
--input-search-max-width: 650px;
--height-medium: 21.25rem;
--height-large: 25rem;
--disabled-opacity: 0.5;
--minimum-touch-target: 44px;
--drawer-width: 95vw;
--opacity-50: 0.5;
--opacity-30: 0.3;
--modal-max-height: 65dvh;
--shape--diamond: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
--layer-menu-drawer: 18;
--layer-temporary: 20;
--view-transition-old-main-content: 0.125s ease-in-out both fadeOut;
--opacity-10-25: 0.1;
--layer-sticky: 8;
--max-width--display-tight: 5ch;
--drawer-header-desktop-top: 0rem;
--view-transition-new-main-content: 0.125s ease-in-out both fadeIn, 0.125s ease-in-out both slideInTopViewTransition;
--max-width--heading-normal: 50ch;
--slideshow-controls-icon: 2rem;
--layer-base: 0;
--drawer-max-width: 500px;
--opacity-30-60: 0.3;
--shape--circle: circle(50% at center);
--animation-values-allow-discrete: 0.125s ease-in-out allow-discrete;
--layer-overlay: 16;
--opacity-40-60: 0.4;
--variant-picker-swatch-height: 18px;
--height-buy-buttons: calc(1rem * 2 + 1.25rem);
--opacity-80: 0.8;
--opacity-20: 0.2;
--max-width--body-normal: 50ch;
--layer-flat: 1;
--opacity-10: 0.1;
--height-full: 100vh;
--gradient-image-overlay: linear-gradient(to top, rgb(0 0 0 / 0.5), transparent);
--animation-values: 0.125s ease-in-out;
--ease-out-cubic: cubic-bezier(0.33, 1, 0.68, 1);
--layer-raised: 2;
--variant-picker-swatch-width: 18px;
--drawer-animation-speed: 0.2s;
--layer-lowest: -1;
--layer-heightened: 4;
--layer-header-menu: 12;
--max-width--display-normal: 20ch;
--animation-easing: ease-in-out;
--opacity-35-55: 0.35;
--animation-timing-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
--opacity-5-15: 0.05;
--animation-timing-active: cubic-bezier(0.5, 0, 0.75, 0);
--max-width--display-narrow: 15ch;
--opacity-40: 0.4;
--animation-speed-slow: 0.2s;
--opacity-25: 0.25;
--opacity-8: 0.08;
```

### Dependencies

```css
--hover-shadow-color: --color-shadow;
--surface-transition-timing: --ease-out-quad;
--fnd-in-store-fab-bubble-height-range: --fnd-in-store-fab-bottom-padding,--fnd-in-store-fab-top-padding,--fnd-in-store-fab-bubble-height;
--fnd-in-store-minimized-fab-bubble-height-range: --fnd-in-store-fab-bottom-padding,--fnd-in-store-fab-top-padding;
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
| xs | 320px | min-width |
| xs | 340px | max-width |
| xs | 380px | max-width |
| sm | 480px | max-width |
| sm | 500px | max-width |
| sm | 530px | max-width |
| sm | 531px | min-width |
| sm | 600px | max-width |
| sm | 670px | max-width |
| sm | 690px | max-width |
| sm | 700px | max-width |
| md | 749px | max-width |
| md | 750px | min-width |
| md | 767px | max-width |
| md | 768px | max-width |
| md | 769px | min-width |
| 899px | 899px | max-width |
| 900px | 900px | max-width |
| 901px | 901px | min-width |
| lg | 989px | max-width |
| lg | 990px | min-width |
| lg | 1000px | min-width |
| lg | 1024px | max-width |
| lg | 1025px | min-width |
| 1199px | 1199px | min-width |
| 1200px | 1200px | min-width |
| 1400px | 1400px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.125s`, `0.3s`, `0.5s`, `0.2s`, `0.15s`, `0.25s`, `0.24s`, `0.4s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: color 0.125s ease-in-out, box-shadow 0.125s ease-in-out, background-color 0.125s ease-in-out, transform 0.125s ease-in-out;
transition: opacity 0.3s;
transition: opacity 0.5s, visibility 0.5s;
transition: text-decoration-color 0.125s ease-in-out, color 0.125s ease-in-out;
transition: opacity 0.125s ease-in-out;
transition: transform 0.125s ease-in-out;
transition: transform 0.2s, visibility 0.2s, opacity 0.2s;
transition: content-visibility 0.2s allow-discrete, padding-block 0.2s ease-in-out, opacity 0.2s ease-in-out, block-size 0.2s ease-in-out;
transition: opacity 0.2s;
```

### Keyframe Animations

**fadeInUp**
```css
@keyframes fadeInUp {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**grow**
```css
@keyframes grow {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
```

**slideInLeft**
```css
@keyframes slideInLeft {
  0% { transform: translate(var(--custom-transform-from, 100%)); }
  100% { transform: translate(var(--custom-transform-to, 0)); }
}
```

**slideInLeftViewTransition**
```css
@keyframes slideInLeftViewTransition {
  0% { transform: translate(100px); }
}
```

**slideOutRight**
```css
@keyframes slideOutRight {
  0% { transform: translate(0px); }
  100% { transform: translate(var(--custom-transform-to, -100%)); }
}
```

**slideInRight**
```css
@keyframes slideInRight {
  0% { transform: translate(-100%); }
  100% { transform: translate(0px); }
}
```

**slideOutLeft**
```css
@keyframes slideOutLeft {
  0% { transform: translate(0px); }
  100% { transform: translate(100%); }
}
```

**slideInTop**
```css
@keyframes slideInTop {
  0% { transform: translateY(100%); }
  100% { transform: translateY(0px); }
}
```

**slideInTopViewTransition**
```css
@keyframes slideInTopViewTransition {
  0% { transform: translateY(100px); }
}
```

**slideOutBottom**
```css
@keyframes slideOutBottom {
  0% { transform: translateY(0px); }
  100% { transform: translateY(100%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (103 instances)

```css
.button {
  background-color: rgb(255, 206, 43);
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (102 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgb(0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.87 0 0) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (89 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  border-color: rgba(0, 0, 0, 0.13);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (133 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (40 instances)

```css
.navigatio {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (11 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Modals (29 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.15) 0px 4px 20px 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 672px;
}
```

### Dropdowns (207 instances)

```css
.dropdown {
  background-color: rgb(255, 207, 43);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 8px 32px 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Badges (16 instances)

```css
.badge {
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 8px;
  border-radius: 0px;
}
```

### Tabs (3 instances)

```css
.tab {
  background-color: rgb(255, 255, 255);
  color: oklch(0.708 0 0);
  font-size: 14px;
  font-weight: 500;
  padding-top: 8px;
  padding-right: 12px;
  border-color: oklch(0.708 0 0);
  border-radius: 0px;
}
```

### Accordions (15 instances)

```css
.accordion {
  color: rgb(255, 255, 255);
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(255, 255, 255);
}
```

### ProgressBars (2 instances)

```css
.progressBar {
  background-color: rgba(255, 255, 255, 0.2);
  color: rgb(255, 255, 255);
  border-radius: 0px;
  font-size: 14px;
}
```

### Switches (6 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 11 instances, 2 variants

**Variant 1** (10 instances)

```css
  background: rgb(239, 239, 239);
  color: rgb(0, 0, 0);
  padding: 16px 24px 16px 24px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 10px 60px 10px 60px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 20px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(247, 245, 240);
  color: rgb(0, 0, 0);
  padding: 20px 20px 20px 18px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Link — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(255, 207, 43);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 12px 14px 14px 14px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 600;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0.52);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgba(0, 0, 0, 0.52);
  font-size: 12px;
  font-weight: 400;
```

### Button — 8 instances, 3 variants

**Variant 1** (1 instance)

```css
  background: rgb(255, 207, 43);
  color: rgb(0, 0, 0);
  padding: 10px 24px 10px 24px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px none rgb(255, 255, 255);
  font-size: 0px;
  font-weight: 400;
```

**Variant 3** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 28px 0px 28px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 20px;
  font-weight: 400;
```

### Button — 5 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 207, 43);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 207, 43);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 13.3333px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 13.3333px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Link — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(102, 102, 102);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(102, 102, 102);
  font-size: 14px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 1px solid rgba(0, 0, 0, 0.3);
  font-size: 14px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 10px 10px 10px 15px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 9 instances, 2 variants

**Variant 1** (8 instances)

```css
  background: rgb(255, 206, 43);
  color: rgb(0, 0, 0);
  padding: 8px 15px 8px 15px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 20px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 5px 25px 9px 25px;
  border-radius: 0px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 12px 124px 12px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**43 grid containers** and **719 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 680px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 21x |
| 1-column | 13x |
| 2-column | 8x |

### Grid Templates

```css
grid-template-columns: 40px 1200px 40px;
gap: 28px normal;
grid-template-columns: 40px 1200px 40px;
grid-template-columns: 1280px;
grid-template-columns: 746.656px 533.328px;
grid-template-columns: 40px 1200px 40px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 169x |
| row/nowrap | 530x |
| row/wrap | 20x |

**Gap values:** `0px 20px`, `11.2px`, `12px`, `14.4px`, `14px`, `16px`, `20px`, `24px`, `25px`, `28px`, `28px normal`, `2px`, `3.5px`, `30px`, `36px`, `4.8px`, `4px`, `8px`, `8px normal`, `9.6px`, `95px`

## Interaction States

### Button States

**"FIND YOUR FLAVOR PROFILE"**
```css
/* Hover */
color: rgb(0, 0, 0) → rgb(147, 119, 25);
background-color: rgb(255, 207, 43) → rgb(108, 88, 18);
border-color: rgb(0, 0, 0) → rgb(209, 170, 35);
outline: rgb(0, 0, 0) none 3px → rgb(147, 119, 25) none 3px;
```
```css
/* Focus */
color: rgb(0, 0, 0) → rgb(242, 196, 41);
background-color: rgb(255, 207, 43) → rgb(13, 11, 2);
border-color: rgb(0, 0, 0) → rgb(254, 206, 43);
outline: rgb(0, 0, 0) none 3px → rgb(242, 196, 41) solid 1px;
```

**""**
```css
/* Hover */
box-shadow: none → rgba(0, 0, 0, 0.114) 0px 3.07155px 9.21464px 0px;
transform: none → matrix(1, 0, 0, 1, 0, -1.53577);
```
```css
/* Focus */
box-shadow: none → rgba(0, 0, 0, 0.15) 0px 4px 12px 0px;
transform: none → matrix(1, 0, 0, 1, 0, -2);
outline: rgb(255, 207, 43) none 3px → rgb(255, 207, 43) solid 1px;
```

**""**
```css
/* Focus */
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 255) solid 1px;
```

### Link Hover

```css
text-decoration: none → underline;
```

### Input Focus

```css
box-shadow: rgb(0, 0, 0) 0px 1px 0px 0px → rgb(0, 0, 0) 0px 1.57673px 0px 0px;
outline: rgba(0, 0, 0, 0) none 3px → rgb(0, 0, 0) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 94%** — 33 passing, 2 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#666666` | `#999999` | 2.02:1 | FAIL | button (1x) |
| `#666666` | `#cccccc` | 3.58:1 | FAIL | button (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffcf2b` | 14.21:1 | AAA |
| `#000000` | `#ffce2b` | 14.12:1 | AAA |
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#ffffff` | `#000000` | 21:1 | AAA |
| `#5a5a5a` | `#ffffff` | 6.9:1 | AA |
| `#000000` | `#efefef` | 18.26:1 | AAA |

## Design System Score

**Overall: 76/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 80/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 94/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Well-defined spacing scale, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 10 font families — consider limiting to 2 (heading + body)
- 2 WCAG contrast failures
- 1011 !important rules — prefer specificity over overrides
- 71% of CSS is unused — consider purging
- 12199 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | to top | 4 | bold |

```css
background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0));
```

## Z-Index Map

**20 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,2147483647 | div, div.f.i.x.e.d. .t.o.p.-.5. .r.i.g.h.t.-.5. .z.-.9.9.9.8, dialog.c.o.f.f.e.e.-.q.u.i.z.-.m.o.d.a.l |
| dropdown | 100,100 | div |
| sticky | 10,18 | header.c.o.f.f.e.e.-.q.u.i.z._._.h.e.a.d.e.r, div.r.e.l.a.t.i.v.e. .m.a.x.-.h.-.f.u.l.l. .m.a.x.-.w.-.3.x.l. .o.v.e.r.f.l.o.w.-.x.-.h.i.d.d.e.n. .o.v.e.r.f.l.o.w.-.y.-.a.u.t.o. .s.m.:.r.o.u.n.d.e.d.-.l.g. .z.-.1.0. .t.r.a.n.s.i.t.i.o.n. .d.u.r.a.t.i.o.n.-.3.0.0. .o.p.a.c.i.t.y.-.0. .s.c.a.l.e.-.9.5. .h.-.f.u.l.l. .s.m.:.h.-.a.u.t.o, button.a.b.s.o.l.u.t.e. .r.i.g.h.t.-.0. .t.o.p.-.0. .p.-.3. .s.m.:.p.-.4. .z.-.1.0 |
| base | -100,8 | div, div.s.e.c.t.i.o.n.-.b.a.c.k.g.r.o.u.n.d. .c.o.l.o.r.-.s.c.h.e.m.e.-.1, div.s.e.c.t.i.o.n.-.b.a.c.k.g.r.o.u.n.d. .c.o.l.o.r.-.s.c.h.e.m.e.-.6 |

**Issues:**
- [object Object]

## SVG Icons

**49 unique SVG icons** detected. Dominant style: **duo-tone**.

| Size Class | Count |
|------------|-------|
| md | 45 |
| lg | 3 |
| xl | 1 |

**Icon colors:** `currentColor`, `url(#lb2b6)`, `undefined`, `rgb(0, 0, 0)`, `url(#iaeqv)`, `url(#qj94x)`, `url(#6shsf)`, `url(#nlq8e)`, `url(#m7xojl)`, `url(#5aaar)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| ElementaPro | self-hosted | 400, normal | normal |
| LydiaBoldCondensed | self-hosted | 400, normal | normal |
| FontFont-ElementaPro-BoldItalic | self-hosted | 400, normal | normal |
| GTStandard-M | self-hosted | 450, 500, 600 | normal |
| Elementa | self-hosted | 400, 700 | normal, italic |
| Kanit-Klaviyo-Hosted | self-hosted | 400, 700 | italic, normal |
| Lydia | self-hosted | 400 | normal |
| Nunito-Sans-Klaviyo-Hosted | self-hosted | 400, 700 | italic, normal |
| Lydia-BoldCondensed | self-hosted | normal | normal |
| Source Sans Pro | google-fonts | 400, 600, 700 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/css?family=Source+Sans+Pro:400,600,700`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 24 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 20 | objectFit: contain, borderRadius: 0px, shape: square |
| hero | 9 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (23x), 1.16:1 (8x), 3.05:1 (6x), 16:9 (4x), 3.67:1 (2x), 2.9:1 (2x), 3.88:1 (2x), 3.21:1 (1x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-in-out** (184 uses) — `ease`
- **ease-out** (11 uses) — `cubic-bezier(0.33, 1, 0.68, 1)`, `cubic-bezier(0.32, 0.72, 0, 1)`, `cubic-bezier(0, 0, 0.2, 1)`
- **custom** (4 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **spring** (1 uses) — `cubic-bezier(0.34, 1.56, 0.64, 1)`

### Spring / Overshoot Easings

- `cubic-bezier(0.34, 1.56, 0.64, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `fadeIn` | fade | opacity | 13 |
| `search-element-slide-up` | slide-y | opacity, transform | 4 |
| `awp-qa-spin` | rotate | transform | 1 |
| `fadeIn` | slide-y | opacity, transform | 13 |

## Component Anatomy

### button — 52 instances

**Slots:** label
**Variants:** link

| variant | count | sample label |
|---|---|---|
| default | 51 | FIND YOUR FLAVOR PROFILE |
| link | 1 | SKIP TO CONTENT |

### card — 35 instances

**Slots:** media, footer

### link — 10 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **add** (24)
- **visit** (6)
- **shop** (2)
- **explore** (2)
- **skip** (1)
- **subscription** (1)
- **coffee** (1)
- **find** (1)

### Button Copy Patterns

- "add to cart" (24×)
- "visit us" (6×)
- "1" (1×)
- "2" (1×)
- "3" (1×)
- "4" (1×)
- "5" (1×)
- "6" (1×)
- "skip to content" (1×)
- "subscription seriesthe freshest coffee from the farm to your doorstep" (1×)

### Sample Headings

> DEVOCIÓN
> 
        
          Account
        
      
> 
        
          Account
        
      
> 
        
          Account
        
      
> 
        
          Account
        
      
> FROM ORIGIN TO YOUR CUP
AS FAST AS 10 DAYS
> FROM ORIGIN TO YOUR CUP
AS FAST AS 10 DAYS
> FIND YOUR FLAVOR PROFILE
> What is your coffee experience?
> HOW DO YOU BREW COFFEE AT HOME?

## Page Intent

**Type:** `landing` (confidence 0.59)
**Description:** The freshest specialty coffee straight from the farm to your doorstep. Sourced from Colombia and roasted in Brooklyn. Shop online or visit our coffee shops in NYC.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): nav → nav → nav → nav → nav → nav → content → content → content → content → content → content → content → content → content → pricing-table → nav → nav → testimonial → hero → sidebar → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | DEVOCIÓN | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | nav | 
        
          Account
        
       | 0.4 |
| 4 | nav | — | 0.9 |
| 5 | nav | 
        
          Account
        
       | 0.4 |
| 6 | nav | — | 0.9 |
| 7 | testimonial | FROM ORIGIN TO YOUR CUP
AS FAST AS 10 DAYS | 0.8 |
| 8 | hero | FROM ORIGIN TO YOUR CUP
AS FAST AS 10 DAYS | 0.85 |
| 9 | footer | — | 0.95 |
| 10 | nav | — | 0.4 |
| 11 | content | FIND YOUR FLAVOR PROFILE | 0.3 |
| 12 | content | FIND YOUR FLAVOR PROFILE | 0.3 |
| 13 | content | What is your coffee experience? | 0.3 |
| 14 | content | HOW DO YOU BREW COFFEE AT HOME? | 0.3 |
| 15 | content | What flavors do you enjoy? | 0.3 |
| 16 | content | Do you prefer regular or decaf coffee? | 0.3 |
| 17 | content | How do you usually prefer your coffee? | 0.3 |
| 18 | content | How many cups does your household drink daily? | 0.3 |
| 19 | content | Get Your Results | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.339 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 100px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.123)
**Counts:** total 53, svg 0, icon 4, screenshot-like 0, photo-like 13
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `bootstrap` (confidence 0.6)

Evidence:
- bootstrap utility hits: 3

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `ElementaPro` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
