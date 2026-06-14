# Design Language: Brightland Olive Oil and Gift Sets

> Extracted from `https://brightland.co` on June 11, 2026
> 5000 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f6be00` | rgb(246, 190, 0) | hsl(46, 100%, 48%) | 10 |
| Secondary | `#0061a0` | rgb(0, 97, 160) | hsl(204, 100%, 31%) | 30 |
| Accent | `#0048ff` | rgb(0, 72, 255) | hsl(223, 100%, 50%) | 2 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#1b1b1b` | hsl(0, 0%, 11%) | 8849 |
| `#000000` | hsl(0, 0%, 0%) | 783 |
| `#ffffff` | hsl(0, 0%, 100%) | 369 |
| `#dddddd` | hsl(0, 0%, 87%) | 69 |
| `#f2f2f2` | hsl(0, 0%, 95%) | 48 |
| `#34394d` | hsl(228, 19%, 25%) | 1 |
| `#cacaca` | hsl(0, 0%, 79%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#f2f2f2`, `#000000`, `#f5f3ec`, `#f2d4d7`, `#f6be00`

### Text Colors

Text color palette: `#000000`, `#1b1b1b`, `#ffffff`, `#0061a0`, `#007aff`, `#0a0200`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#1b1b1b` | text, border, background | 8849 |
| `#000000` | text, border, background | 783 |
| `#ffffff` | background, text, border | 369 |
| `#dddddd` | border | 69 |
| `#007aff` | text | 66 |
| `#e9522e` | border | 52 |
| `#f2f2f2` | background, border | 48 |
| `#0061a0` | text, background, border | 30 |
| `#f6be00` | background, border | 10 |
| `#db069e` | border | 3 |
| `#0048ff` | background | 2 |
| `#fff300` | border | 1 |
| `#34394d` | background | 1 |
| `#f68e00` | border | 1 |
| `#f2d4d7` | background | 1 |
| `#cacaca` | background | 1 |

## Typography

### Font Families

- **CircularXXWeb** — used for all (4680 elements)
- **Times** — used for body (300 elements)
- **Arial** — used for body (18 elements)
- **Advercase** — used for headings (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 50px | 3.125rem | 400 | 65px | normal | h2 |
| 40px | 2.5rem | 700 | normal | normal | h2, span, p |
| 38px | 2.375rem | 400 | 49.4px | normal | h2 |
| 32px | 2rem | 700 | normal | normal | h2, p |
| 30px | 1.875rem | 450 | normal | normal | span, div, p |
| 25px | 1.5625rem | 400 | 37.5px | normal | div, p, br |
| 24px | 1.5rem | 450 | 28.8px | normal | p |
| 22px | 1.375rem | 700 | 35.2px | normal | input |
| 20px | 1.25rem | 450 | 32px | normal | sale-price, span, h3 |
| 18px | 1.125rem | 700 | 25.2px | -0.18px | p, cart-count, span, slot |
| 17px | 1.0625rem | 600 | 27.2px | normal | div |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, title |
| 15px | 0.9375rem | 700 | normal | normal | summary, a, span, h3 |
| 14px | 0.875rem | 450 | normal | normal | a, svg, path, h4 |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, path |

### Heading Scale

```css
h2 { font-size: 50px; font-weight: 400; line-height: 65px; }
h2 { font-size: 40px; font-weight: 700; line-height: normal; }
h2 { font-size: 38px; font-weight: 400; line-height: 49.4px; }
h2 { font-size: 32px; font-weight: 700; line-height: normal; }
h3 { font-size: 20px; font-weight: 450; line-height: 32px; }
h3 { font-size: 18px; font-weight: 700; line-height: 25.2px; }
h1 { font-size: 16px; font-weight: 400; line-height: 24px; }
h3 { font-size: 15px; font-weight: 700; line-height: normal; }
h4 { font-size: 14px; font-weight: 450; line-height: normal; }
h3 { font-size: 12px; font-weight: 450; line-height: normal; }
```

### Body Text

```css
body { font-size: 15px; font-weight: 700; line-height: normal; }
```

### Font Weights in Use

`400` (3080x), `450` (1565x), `700` (332x), `600` (19x), `900` (3x), `500` (1x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-24 | 24px | 1.5rem |
| spacing-28 | 28px | 1.75rem |
| spacing-40 | 40px | 2.5rem |
| spacing-45 | 45px | 2.8125rem |
| spacing-48 | 48px | 3rem |
| spacing-60 | 60px | 3.75rem |
| spacing-65 | 65px | 4.0625rem |
| spacing-96 | 96px | 6rem |
| spacing-449 | 449px | 28.0625rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 19 |
| md | 8px | 52 |
| xl | 18px | 238 |
| full | 50px | 52 |
| full | 60px | 47 |
| full | 100px | 45 |
| full | 1000px | 30 |
| full | 9999px | 145 |

## Box Shadows

**sm** — blur: 3px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;
```

**md** — blur: 15px
```css
box-shadow: rgba(66, 73, 96, 0.4) 0px 0px 15px 0px;
```

**xl** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 9999px 0px 9999px;
```

## CSS Custom Properties

### Colors

```css
--accent: 0 97 160;
--text-primary: 27 27 27;
--background-primary: 255 255 255;
--border-color: var(--text-color, var(--text-primary)) / 0.12;
--button-background-primary: 0 97 160;
--button-text-primary: 255 255 255;
--button-background-secondary: 242 212 215;
--button-text-secondary: 27 27 27;
--primary-badge-background: ;
--primary-badge-text: 0 0 0;
--star-color: 27 27 27;
--product-card-background: 255 255 255;
--product-card-text: 27 27 27;
--oke-button-backgroundColor: #0a0200;
--oke-button-backgroundColorHover: #fff;
--oke-button-backgroundColorActive: #676986;
--oke-button-textColor: #fff;
--oke-button-textColorHover: #0a0200;
--oke-button-textColorActive: #fff;
--oke-button-borderColor: #0a0200;
--oke-button-borderColorHover: #0a0200;
--oke-button-borderColorActive: #676986;
--oke-button-borderRadius: 1000px;
--oke-button-borderWidth: 1px;
--oke-border-color: #000;
--oke-border-width: 1px;
--oke-text-primaryColor: #0a0200;
--oke-text-secondaryColor: #0a0200;
--oke-avatar-backgroundColor: #f2d4d7;
--oke-avatar-placeholderTextColor: #0a0200;
--oke-highlightColor: #0a0200;
--oke-shadingColor: #f7f7f8;
--oke-attributeBar-shadingColor: #000;
--oke-attributeBar-borderColor: undefined;
--oke-attributeBar-backgroundColor: #d3d4dd;
--oke-attributeBar-markerColor: #000;
--oke-filter-backgroundColor: #fff;
--oke-filter-backgroundColorActive: #676986;
--oke-filter-borderColor: #dbdde4;
--oke-filter-borderColorActive: #676986;
--oke-filter-textColor: #2c3e50;
--oke-filter-textColorActive: #fff;
--oke-filter-borderRadius: 100px;
--oke-filter-searchHighlightColor: #b2f9e9;
--oke-mediaGrid-chevronColor: #676986;
--oke-stars-foregroundColor: #f68e00;
--oke-stars-backgroundColor: #e5e5e5;
--oke-stars-borderWidth: 0;
--rb-smart-search-quick-view-product-title-color: #232323;
--rb-smart-search-results-product-title-color: #232323;
--rb-smart-search-results-pagination-button-text-color: #ffffff;
--rb-smart-search-quick-view-button-background-color: #000000;
--rb-smart-search-results-product-price-compare-at-color: #8c8c8c;
--rb-smart-search-quick-view-button-text-color: #ffffff;
--rb-smart-search-results-content-inactive-tab-color: #546b7d;
--rb-smart-search-quick-view-product-price-compare-at-color: #8c8c8c;
--swiper-theme-color: #007aff;
--rb-smart-search-quick-view-product-price-sale-color: #245489;
--rb-smart-search-quick-view-reviews-background-color: #E5E5E5;
--rb-smart-search-results-content-description-color: #405768;
--rb-smart-search-results-reviews-text-color: #535353;
--rb-smart-search-quick-view-reviews-text-color: #535353;
--rb-smart-search-quick-view-button-border-width: 0px;
--rb-smart-search-quick-view-product-price-color: #000000;
--rb-smart-search-results-reviews-foreground-color: #FBCA10;
--rb-smart-search-results-pagination-button-border-color: #000000;
--rb-widget-input-border-color: transparent;
--rb-smart-search-results-reviews-background-color: #E5E5E5;
--rb-widget-input-border-focus-color: transparent;
--rb-smart-search-results-product-price-sale-color: #245489;
--rb-smart-search-results-product-price-color: #000000;
--rb-smart-search-quick-view-reviews-foreground-color: #FBCA10;
--rb-smart-search-quick-view-button-border-color: #000000;
--rb-smart-search-results-pagination-button-background-color: #000000;
--rb-smart-search-results-content-heading-color: #000;
--rb-smart-search-results-content-active-tab-color: #335eea;
--rb-smart-search-results-pagination-button-border-width: 0px;
```

### Spacing

```css
--spacing-0-5: 0.125rem;
--spacing-1: 0.25rem;
--spacing-1-5: 0.375rem;
--spacing-2: 0.5rem;
--spacing-2-5: 0.625rem;
--spacing-3: 0.75rem;
--spacing-3-5: 0.875rem;
--spacing-4: 1rem;
--spacing-4-5: 1.125rem;
--spacing-5: 1.25rem;
--spacing-5-5: 1.375rem;
--spacing-6: 1.5rem;
--spacing-6-5: 1.625rem;
--spacing-7: 1.75rem;
--spacing-7-5: 1.875rem;
--spacing-8: 2rem;
--spacing-8-5: 2.125rem;
--spacing-9: 2.25rem;
--spacing-9-5: 2.375rem;
--spacing-10: 2.5rem;
--spacing-11: 2.75rem;
--spacing-12: 3rem;
--spacing-14: 3.5rem;
--spacing-16: 4rem;
--spacing-18: 4.5rem;
--spacing-20: 5rem;
--spacing-24: 6rem;
--spacing-28: 7rem;
--spacing-32: 8rem;
--spacing-36: 9rem;
--spacing-40: 10rem;
--spacing-44: 11rem;
--spacing-48: 12rem;
--spacing-52: 13rem;
--spacing-56: 14rem;
--spacing-60: 15rem;
--spacing-64: 16rem;
--spacing-72: 18rem;
--spacing-80: 20rem;
--spacing-96: 24rem;
--section-outer-spacing-block: var(--spacing-10);
--section-inner-max-spacing-block: var(--spacing-9);
--section-inner-spacing-inline: var(--container-gutter);
--section-stack-spacing-block: var(--spacing-8);
--product-list-row-gap: var(--spacing-8);
--product-list-column-gap: var(--grid-gutter);
--input-gap: var(--spacing-2);
--input-padding-inline: var(--spacing-4);
--heading-letter-spacing: -0.01em;
--text-letter-spacing: 0.0em;
--oke-widget-spaceAbove: 20px;
--oke-widget-spaceBelow: 20px;
--oke-starRating-spaceAbove: 0;
--oke-starRating-spaceBelow: 0;
--oke-button-fontSize: var(--oke-text-regular,14px);
--oke-avatar-size: 48px;
--oke-productImageSize: 48px;
--swiper-navigation-size: 44px;
```

### Typography

```css
--heading-font-family: 'CircularXXWeb';
--heading-font-weight: 700;
--heading-font-style: normal;
--heading-text-transform: normal;
--text-font-family: 'CircularXXWeb';
--text-font-weight: 400;
--text-font-style: normal;
--text-h0: 2.75rem;
--text-h1: 2rem;
--text-h2: 1.75rem;
--text-h3: 1.375rem;
--text-h4: 1.125rem;
--text-h5: 1.125rem;
--text-h6: 1rem;
--text-xs: 0.8125rem;
--text-sm: 0.875rem;
--text-base: 1.0rem;
--text-lg: 1.25rem;
--success-text: 0 163 65;
--warning-text: 255 183 74;
--error-text: 248 58 58;
--on-sale-text: ;
--on-sale-badge-text: 255 255 255;
--sold-out-badge-text: 0 0 0;
--header-text: 27 27 27;
--footer-text: 27 27 27;
--oke-button-fontWeight: 700;
--oke-button-fontFamily: inherit;
--oke-text-small: 14px;
--oke-text-regular: 14px;
--oke-text-large: 17px;
--oke-text-fontFamily: inherit;
```

### Shadows

```css
--shadow-sm: 0 2px 8px rgb(var(--text-primary) / 0.0);
--shadow: 0 5px 15px rgb(var(--text-primary) / 0.0);
--shadow-md: 0 5px 30px rgb(var(--text-primary) / 0.0);
--shadow-block: 0px 0px 50px rgb(var(--text-primary) / 0.0);
```

### Radii

```css
--rounded-xs: 0.25rem;
--rounded-sm: 0.3125rem;
--rounded: 0.625rem;
--rounded-lg: 1.25rem;
--rounded-full: 9999px;
--rounded-button: 3.75rem;
--rounded-input: 0.5rem;
--rb-smart-search-results-pagination-button-radius: 50px;
--rb-smart-search-quick-view-button-radius: 50px;
```

### Other

```css
--container-max-width: 1800px;
--container-narrow-max-width: 1550px;
--container-gutter: var(--spacing-5);
--grid-gutter: var(--spacing-5);
--input-height: 2.625rem;
--sticky-area-height: calc(var(--sticky-announcement-bar-enabled, 0) * var(--announcement-bar-height, 0px) + var(--sticky-header-enabled, 0) * var(--header-height, 0px));
--transform-logical-flip: 1;
--transform-origin-start: left;
--transform-origin-end: right;
--dialog-background: 255 255 255;
--success-background: 224 244 232;
--warning-background: 255 246 233;
--error-background: 254 231 231;
--on-sale-badge-background: ;
--sold-out-badge-background: ;
--header-background: 255 255 255;
--footer-background: 247 247 247;
--stagger-products-reveal-opacity: 1;
--cursor-close-svg-url: url(//brightland.co/cdn/shop/t/348/assets/cursor-close.svg?v=147174565022153725511753821726);
--cursor-zoom-in-svg-url: url(//brightland.co/cdn/shop/t/348/assets/cursor-zoom-in.svg?v=154953035094101115921753821726);
--cursor-zoom-out-svg-url: url(//brightland.co/cdn/shop/t/348/assets/cursor-zoom-out.svg?v=16155520337305705181753821727);
--checkmark-svg-url: url(//brightland.co/cdn/shop/t/348/assets/checkmark.svg?v=77552481021870063511753821726);
--sf-z-index-program-widget-modal: 2147483000;
--sticky-announcement-bar-enabled: 0;
--sticky-header-enabled: 1;
--header-height: 55px;
--announcement-bar-height: 30px;
```

### Dependencies

```css
--container-gutter: --spacing-5;
--section-outer-spacing-block: --spacing-10;
--section-inner-max-spacing-block: --spacing-9;
--section-inner-spacing-inline: --container-gutter;
--section-stack-spacing-block: --spacing-8;
--grid-gutter: --spacing-5;
--product-list-row-gap: --spacing-8;
--product-list-column-gap: --grid-gutter;
--input-gap: --spacing-2;
--input-padding-inline: --spacing-4;
--sticky-area-height: --sticky-announcement-bar-enabled,--announcement-bar-height,--sticky-header-enabled,--header-height;
--border-color: --text-color,--text-primary;
--shadow-sm: --text-primary;
--shadow: --text-primary;
--shadow-md: --text-primary;
--shadow-block: --text-primary;
--oke-button-fontSize: --oke-text-regular;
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
| 400px | 400px | max-width |
| 410px | 410px | max-width |
| sm | 420px | max-width |
| sm | 439px | max-width |
| sm | 480px | max-width |
| sm | 481px | min-width |
| 560px | 560px | max-width |
| sm | 576px | max-width |
| sm | 600px | max-width |
| sm | 699px | max-width |
| sm | 700px | min-width |
| md | 750px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| md | 800px | min-width |
| 913px | 913px | max-width |
| lg | 991px | max-width |
| lg | 992px | min-width |
| lg | 999px | max-width |
| lg | 1000px | min-width |
| lg | 1024px | min-width |
| 1149px | 1149px | max-width |
| 1150px | 1150px | min-width |
| 1180px | 1180px | min-width |
| 1199px | 1199px | max-width |
| 1399px | 1399px | max-width |
| 1400px | 1400px | min-width |
| 1440px | 1440px | max-width |
| 2xl | 1560px | min-width |
| 2xl | 1599px | max-width |
| 2xl | 1600px | min-width |
| 1800px | 1800px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.4s`, `0.1s`, `0.15s`, `0.25s`, `0.2s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: transform 0.4s;
transition: 0.1s;
transition: transform 0.15s, opacity 0.15s, visibility 0.15s;
transition: background 0.25s;
transition: opacity 0.2s ease-in-out;
transition: 0.4s ease-in-out;
transition: 0.4s;
transition: border-bottom-color 0.1s;
transition: transform;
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

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**translateFull**
```css
@keyframes translateFull {
  0% { transform: translate(0px); }
  100% { transform: translate(calc(-100% * var(--transform-logical-flip))); }
}
```

**ping**
```css
@keyframes ping {
  0% { transform: scale(1); }
  100% { transform: scale(0.8); }
}
```

**oke-spin**
```css
@keyframes oke-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**oke-fade-in**
```css
@keyframes oke-fade-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**sf-pulse**
```css
@keyframes sf-pulse {
  50% { opacity: 0.5; }
}
```

**sf-spin**
```css
@keyframes sf-spin {
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (92 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  font-size: 15px;
  font-weight: 450;
  padding-top: 0px;
  padding-right: 18px;
  border-radius: 60px;
}
```

### Cards (544 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (353 instances)

```css
.input {
  color: rgb(27, 27, 27);
  border-color: rgba(27, 27, 27, 0.12);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (284 instances)

```css
.link {
  color: rgb(27, 27, 27);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (142 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (36 instances)

```css
.foote {
  background-color: rgb(242, 242, 242);
  color: rgb(27, 27, 27);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (11 instances)

```css
.modal {
  background-color: rgba(0, 0, 0, 0.15);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 1100px;
}
```

### Dropdowns (156 instances)

```css
.dropdown {
  background-color: rgb(242, 242, 242);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.4) 0px 9999px 0px 9999px;
  border-color: rgba(27, 27, 27, 0.12);
  padding-top: 0px;
}
```

### Badges (40 instances)

```css
.badge {
  background-color: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  font-size: 9px;
  font-weight: 700;
  padding-top: 2px;
  padding-right: 4px;
  border-radius: 0px;
}
```

### Tabs (3 instances)

```css
.tab {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(0, 0, 0);
  border-radius: 4px;
}
```

### Accordions (6 instances)

```css
.accordion {
  color: rgb(27, 27, 27);
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgba(27, 27, 27, 0.12);
}
```

### Tooltips (2 instances)

```css
.tooltip {
  background-color: rgb(52, 57, 77);
  color: rgb(0, 0, 0);
  font-size: 16px;
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  box-shadow: rgba(66, 73, 96, 0.4) 0px 0px 15px 0px;
}
```

### ProgressBars (1 instances)

```css
.progressBar {
  color: rgb(27, 27, 27);
  border-radius: 0px;
  font-size: 16px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 18 instances, 1 variant

**Variant 1** (18 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 15px;
  font-weight: 450;
```

### Button — 5 instances, 3 variants

**Variant 1** (2 instances)

```css
  background: rgb(0, 97, 160);
  color: rgb(255, 255, 255);
  padding: 14px 18px 14px 18px;
  border-radius: 100px;
  border: 1px solid rgb(0, 97, 160);
  font-size: 15px;
  font-weight: 450;
```

**Variant 2** (2 instances)

```css
  background: rgb(246, 190, 0);
  color: rgb(27, 27, 27);
  padding: 0px 18px 0px 18px;
  border-radius: 100px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 450;
```

**Variant 3** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 0px 18px 0px 18px;
  border-radius: 100px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 450;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 15px;
  font-weight: 450;
```

### Input — 4 instances, 2 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 15px;
  font-weight: 450;
```

**Variant 2** (1 instance)

```css
  background: rgb(242, 242, 242);
  color: rgb(27, 27, 27);
  padding: 18px 18px 18px 18px;
  border-radius: 10px;
  border: 0px none rgb(27, 27, 27);
  font-size: 16px;
  font-weight: 400;
```

### Button — 10 instances, 3 variants

**Variant 1** (6 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 122, 255);
  padding: 15px 15px 15px 15px;
  border-radius: 1000px;
  border: 1px solid rgb(10, 2, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (3 instances)

```css
  background: rgb(27, 27, 27);
  color: rgb(255, 255, 255);
  padding: 0px 18px 0px 18px;
  border-radius: 100px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 14px;
  font-weight: 450;
```

**Variant 3** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 0px 18px 0px 18px;
  border-radius: 100px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 450;
```

### Button — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 48px 0px 48px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Link — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 16 instances, 1 variant

**Variant 1** (16 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 18px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 10px 10px 10px 10px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 0px 18px 0px 18px;
  border-radius: 60px;
  border: 1px solid rgb(221, 221, 221);
  font-size: 15px;
  font-weight: 450;
```

### Button — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 15px;
  font-weight: 450;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 9 instances, 1 variant

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 700;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 3 variants

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 15px 15px 15px 15px;
  border-radius: 1000px;
  border: 1px solid rgb(10, 2, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 0px 18px 0px 18px;
  border-radius: 100px;
  border: 1px solid rgb(27, 27, 27);
  font-size: 14px;
  font-weight: 450;
```

**Variant 3** (1 instance)

```css
  background: rgb(246, 190, 0);
  color: rgb(27, 27, 27);
  padding: 0px 18px 0px 18px;
  border-radius: 100px;
  border: 1px solid rgb(246, 190, 0);
  font-size: 14px;
  font-weight: 450;
```

### Link — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Card — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 10px 10px 10px 10px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 27, 27);
  padding: 28px 0px 28px 0px;
  border-radius: 0px;
  border: 1px 0px solid rgb(242, 242, 242) rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(27, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(27, 27, 27, 0.12);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**90 grid containers** and **1283 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| max-content | 0px |
| 100% | 0px |
| 300px | 0px |
| calc(50% - 9px) | 48px |
| 900px | 28px |
| calc(60% - 9px) | 28px |
| calc(40% - 9px) | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 48x |
| 1-column | 27x |
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 680px;
grid-template-columns: 568px;
grid-template-columns: 844px;
gap: 28px;
grid-template-columns: 300px;
grid-template-columns: 300px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 260x |
| row/nowrap | 867x |
| row/wrap | 66x |
| column/wrap | 1x |
| row-reverse/nowrap | 46x |
| column-reverse/nowrap | 43x |

**Gap values:** `10px`, `12px`, `12px 24px`, `16px`, `18px`, `18px normal`, `20px`, `24px`, `28px`, `28px normal`, `2px`, `2px 8px`, `30px`, `32px`, `3px`, `48px`, `4px`, `5px`, `65px`, `6px`, `8px`, `normal 8px`

## Interaction States

### Input Focus

```css
background-color: rgb(242, 242, 242) → rgb(255, 255, 255);
box-shadow: none → rgb(27, 27, 27) 0px 0px 0px 1px inset;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 64 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#1b1b1b` | `#ffffff` | 17.22:1 | AAA |
| `#1b1b1b` | `#f6be00` | 10.08:1 | AAA |
| `#1b1b1b` | `#f9f2ea` | 15.52:1 | AAA |
| `#1b1b1b` | `#f2f2f2` | 15.39:1 | AAA |
| `#ffffff` | `#0061a0` | 6.53:1 | AA |
| `#ffffff` | `#1b1b1b` | 17.22:1 | AAA |
| `#000000` | `#cacaca` | 12.81:1 | AAA |

## Design System Score

**Overall: 80/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 1866 !important rules — prefer specificity over overrides
- 88% of CSS is unused — consider purging
- 11240 duplicate CSS declarations

## Z-Index Map

**13 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,2147483647 | div.m.o.d.a.l. .h.i.d.d.e.n, div.u.w.y. .u.s.e.r.w.a.y._.p.5, iframe.u.w.i.f. .u.s.e.r.w.a.y._.p.5 |
| dropdown | 999,999 | newsletter-popup.d.r.a.w.e.r. .n.e.w.s.l.e.t.t.e.r.-.d.r.a.w.e.r. .s.h.o.w.-.c.l.o.s.e.-.c.u.r.s.o.r, cart-drawer.c.a.r.t.-.d.r.a.w.e.r. .d.r.a.w.e.r. .d.r.a.w.e.r.-.-.l.g, search-drawer.s.e.a.r.c.h.-.d.r.a.w.e.r. .d.r.a.w.e.r. .d.r.a.w.e.r.-.-.l.g |
| sticky | 10,10 | header.s.h.o.p.i.f.y.-.s.e.c.t.i.o.n. .s.h.o.p.i.f.y.-.s.e.c.t.i.o.n.-.g.r.o.u.p.-.h.e.a.d.e.r.-.g.r.o.u.p. .s.h.o.p.i.f.y.-.s.e.c.t.i.o.n.-.-.h.e.a.d.e.r, div.s.w.i.p.e.r.-.b.u.t.t.o.n.-.p.r.e.v. .s.w.i.p.e.r.-.b.u.t.t.o.n.-.d.i.s.a.b.l.e.d, div.s.w.i.p.e.r.-.b.u.t.t.o.n.-.n.e.x.t |
| base | -1000,5 | span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n, span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n, span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n |

**Issues:**
- [object Object]

## SVG Icons

**20 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 8 |
| sm | 3 |
| md | 8 |
| xl | 1 |

**Icon colors:** `black`, `#0A0200`, `rgb(0, 0, 0)`, `white`, `#1B1B1B`, `currentColor`, `#F68E00`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Fraunces | self-hosted | 300 | normal, italic |
| Muli | self-hosted | 400, 700 | normal, italic |
| CircularXXWeb | self-hosted | 450, 700, 900 | normal |
| Fairplex-Book | self-hosted | 400 | normal |
| Fairplex-Medium | self-hosted | 400 | normal |
| Sailing | self-hosted | 400 | normal, italic |
| Tilda | self-hosted | 400 | normal |
| Advercase | self-hosted | 400, 700 | normal |
| oke-widget-icons | self-hosted | 400 | normal |
| Circular | self-hosted | 400, 700 | normal |
| GrandmasRecipe | self-hosted | 400 | normal |
| Nunito-Sans-Klaviyo-Hosted | self-hosted | 400, 700 | italic, normal |
| slick | self-hosted | normal | normal |
| swiper-icons | self-hosted | 400 | normal |
| Font Awesome 5 Pro | self-hosted | 300, 400, 900 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 191 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 31 | objectFit: cover, borderRadius: 18px, shape: rounded |
| avatar | 7 | objectFit: cover, borderRadius: 100px, shape: circular |
| hero | 2 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (61x), 3:4 (61x), 2:3 (43x), 1.17:1 (40x), 9:16 (17x), 16:9 (2x), 12.33:1 (1x), 21:9 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |

### Easing Families

- **ease-in-out** (397 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `pulse` | fade | opacity | 19 |
| `marquee-scroll` | slide | transform | 1 |

## Component Anatomy

### card — 109 instances

**Variants:** secondary · primary

| variant | count | sample label |
|---|---|---|
| default | 85 | Extra Virgin Olive Oils |
| secondary | 16 | SEASONAL 10% OFF
BEST SELLER
The Summer  |
| primary | 8 |  |

### button — 58 instances

**Slots:** label, icon

### link — 13 instances


### input — 4 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **add** (20)
- **shop** (7)
- **subscribe** (4)
- **close** (2)
- **our** (2)
- **build** (2)
- **chili** (1)
- **early** (1)

### Button Copy Patterns

- "add to cart" (6×)
- "shop all" (3×)
- "close" (2×)
- "add to bag
    
      
      


    sale price$72


  
    regular price$80" (2×)
- "add to bag
    
      
      


    
      sale price$110" (2×)
- "add to bag
    
      
      


    
      sale price$170

  

      regular price$200" (2×)
- "add to bag
    
      
      


    
      sale price$99

  

      regular price$105" (2×)
- "add to bag
    
      
      


    
      sale price$89

  

      regular price$96" (2×)
- "add to bag
    
      
      


    
      sale price$96

  

      regular price$120" (2×)
- "subscribe" (2×)

### Sample Headings

> Meet the Summer Flavor Duo 
> Summer Flavor, Bottled.
> Shop the Collection
> - Caitlin M, Brightland Customer
> - Lauren L, Brightland Customer
> Meet the Summer Flavor Duo 
> Summer Flavor, Bottled.
> Shop the Collection
> - Caitlin M, Brightland Customer
> - Lauren L, Brightland Customer

## Page Intent

**Type:** `landing` (confidence 0.75)
**Description:** Over 2,000 5-Star Reviews. Thoughtful gifting made easy. Discover fresher, healthier California extra virgin olive oil and premium double-fermented vinegars at Brightland. Shop flavored oils, gift set

## Section Roles

Reading order (top→bottom): sidebar → hero → faq → nav → nav → pricing-table → hero → pricing-table → testimonial → feature-grid → pricing → cta → testimonial → testimonial → pricing-table → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | sidebar | — | 0.4 |
| 1 | faq | — | 0.85 |
| 2 | nav | — | 0.9 |
| 3 | nav | — | 0.9 |
| 4 | pricing-table | Meet the Summer Flavor Duo  | 0.9 |
| 5 | hero | Meet the Summer Flavor Duo  | 0.85 |
| 6 | hero | Summer Flavor, Bottled. | 0.85 |
| 7 | pricing-table | Shop the Collection | 0.9 |
| 8 | testimonial | - Caitlin M, Brightland Customer | 0.8 |
| 9 | feature-grid | Meet the Brightland Pantry | 0.8 |
| 10 | pricing | Build Your Own Set | 0.4 |
| 11 | cta | — | 0.75 |
| 12 | testimonial | AISHWARYA IYER - FOUNDER | 0.8 |
| 13 | testimonial | — | 0.8 |
| 14 | pricing-table | Loved By 600,000+ Customers | 0.9 |
| 15 | footer | — | 0.95 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.514 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.11)
**Counts:** total 231, svg 1, icon 163, screenshot-like 0, photo-like 51
**Dominant aspect:** portrait
**Radius profile on images:** soft

## Component Library

**Detected:** `vuetify` (confidence 0.46)

Evidence:
- 8 v-* classes

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `CircularXXWeb` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
