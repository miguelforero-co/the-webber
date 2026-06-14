# Design Language: To'ak Chocolate | The World's Finest Dark Chocolate from Ecuador

> Extracted from `https://toakchocolate.com` on June 11, 2026
> 4795 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#241405` | rgb(36, 20, 5) | hsl(29, 76%, 8%) | 5248 |
| Secondary | `#a76c06` | rgb(167, 108, 6) | hsl(38, 93%, 34%) | 13 |
| Accent | `#c78020` | rgb(199, 128, 32) | hsl(34, 72%, 45%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#dbd8d3` | hsl(38, 10%, 84%) | 60 |
| `#707070` | hsl(0, 0%, 44%) | 36 |
| `#1e1e1e` | hsl(0, 0%, 12%) | 32 |
| `#333333` | hsl(0, 0%, 20%) | 12 |
| `#e5e5e5` | hsl(0, 0%, 90%) | 9 |
| `#efefef` | hsl(0, 0%, 94%) | 8 |
| `#cccccc` | hsl(0, 0%, 80%) | 6 |
| `#999999` | hsl(0, 0%, 60%) | 2 |
| `#666666` | hsl(0, 0%, 40%) | 2 |
| `#a7a19b` | hsl(30, 6%, 63%) | 1 |

### Background Colors

Used on large-area elements: `#fcfaf2`, `#241405`, `#062114`, `#f7f5ec`, `#000000`

### Text Colors

Text color palette: `#000000`, `#241405`, `#ffffff`, `#fcfaf2`, `#ce8606`, `#062114`, `#020101`, `#0e1320`, `#9c6507`, `#1e1e1e`

### Gradients

```css
background-image: linear-gradient(90deg, rgb(252, 252, 253) 30%, rgb(244, 244, 246) 50%, rgb(252, 252, 253) 70%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#241405` | text, border, background | 5248 |
| `#020101` | text, border, background | 1422 |
| `#ce8606` | text, border, background | 1333 |
| `#fcfaf2` | background, text, border | 1114 |
| `#062114` | background, text | 443 |
| `#0e1320` | text, border | 336 |
| `#dbd8d3` | border | 60 |
| `#707070` | text, border | 36 |
| `#1e1e1e` | text, border | 32 |
| `#a76c06` | background, text, border | 13 |
| `#333333` | text, border | 12 |
| `#e5e5e5` | background | 9 |
| `#efefef` | border | 8 |
| `#cccccc` | background, border | 6 |
| `#999999` | text, border | 2 |
| `#666666` | text, border | 2 |
| `#f7f2dd` | border | 1 |
| `#a7a19b` | border | 1 |
| `#c78020` | background | 1 |

## Typography

### Font Families

- **Instrument Sans** — used for all (3586 elements)
- **Neue Haas Unica** — used for all (859 elements)
- **Times** — used for body (258 elements)
- **Canela Deck** — used for all (49 elements)
- **IBM Plex Sans** — used for body (11 elements)
- **Arial** — used for body (7 elements)
- **Canela Deck Light** — used for body (6 elements)
- **GTStandard-M** — used for body (2 elements)
- **neue-haas-unica** — used for headings (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 100px | 6.25rem | 300 | 114px | 2.0002px | h1 |
| 74.6624px | 4.6664rem | 300 | 85.1151px | 0.746624px | p, strong |
| 35.5584px | 2.2224rem | 300 | 40.5366px | 0.711168px | h3, h2 |
| 34px | 2.125rem | 400 | 37.4px | 2.04px | h3 |
| 32px | 2rem | 300 | 40px | 2.0002px | h2, strong |
| 30px | 1.875rem | 700 | 42px | 0.56px | span |
| 28.8px | 1.8rem | 400 | 31.68px | 0.56px | p, a, svg, path |
| 24.0024px | 1.5002rem | 600 | 40.8041px | 0.56px | div, img, noscript |
| 24px | 1.5rem | 400 | 30px | 0.60006px | h4, a, h2, span |
| 22.5px | 1.4063rem | 300 | 22.5px | 3.06px | i |
| 22px | 1.375rem | 400 | 22px | 0.280028px | i |
| 21px | 1.3125rem | 400 | 21px | 0.280028px | i |
| 20.002px | 1.2501rem | 300 | 26.0026px | 0.40004px | h4 |
| 20px | 1.25rem | 300 | 28px | 0.70007px | p, i |
| 19.25px | 1.2031rem | 400 | 21.175px | 1.155px | h3, a |

### Heading Scale

```css
h1 { font-size: 100px; font-weight: 300; line-height: 114px; }
h3 { font-size: 35.5584px; font-weight: 300; line-height: 40.5366px; }
h3 { font-size: 34px; font-weight: 400; line-height: 37.4px; }
h2 { font-size: 32px; font-weight: 300; line-height: 40px; }
h4 { font-size: 24px; font-weight: 400; line-height: 30px; }
h4 { font-size: 20.002px; font-weight: 300; line-height: 26.0026px; }
h3 { font-size: 19.25px; font-weight: 400; line-height: 21.175px; }
h5 { font-size: 16px; font-weight: 400; line-height: 17.6px; }
h3 { font-size: 12px; font-weight: 400; line-height: 15.6px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 300; line-height: 23.8px; }
```

### Font Weights in Use

`300` (3194x), `400` (1467x), `600` (105x), `500` (18x), `700` (10x), `100` (1x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-0 | 0px | 0rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-55 | 55px | 3.4375rem |
| spacing-58 | 58px | 3.625rem |
| spacing-63 | 63px | 3.9375rem |
| spacing-80 | 80px | 5rem |
| spacing-86 | 86px | 5.375rem |
| spacing-90 | 90px | 5.625rem |
| spacing-100 | 100px | 6.25rem |
| spacing-111 | 111px | 6.9375rem |
| spacing-115 | 115px | 7.1875rem |
| spacing-120 | 120px | 7.5rem |
| spacing-125 | 125px | 7.8125rem |
| spacing-203 | 203px | 12.6875rem |
| spacing-210 | 210px | 13.125rem |
| spacing-263 | 263px | 16.4375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 1 |
| lg | 12px | 2 |
| full | 50px | 18 |
| full | 100px | 8 |

## Box Shadows

**lg** — blur: 16px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 16px 16px 0px;
```

**xl** — blur: 56px
```css
box-shadow: rgba(0, 0, 0, 0.14) 0px 4px 56px 0px;
```

**xl** — blur: 60px
```css
box-shadow: rgba(0, 0, 0, 0.08) -20px 0px 60px 0px;
```

## CSS Custom Properties

### Colors

```css
--light_bg: var(--light);
--primary_text: var(--black);
--primary_text_h: var(--black);
--primary_bg: var(--coal);
--theme_bg: #ce8606;
--accessible_bg: hsl(246, 62%, 69%);
--theme_bg_static: hsl(246, 62%, 69%);
--theme_bg_dark: #9c6605;
--theme_bg_fade: #f8a40f;
--theme_bg_light: #eedbb3;
--theme_bg_gradient: var(--light_gradient);
--theme_bg_gradient_dark: linear-gradient(135deg, var(--honey) 20%, var(--lilac) 100%);
--body_bg: #fcfaf2;
--tertiary_bg: #020101;
--tertiary_bg_dark: #000000;
--tertiary_bg_fade: #241212;
--quaternary_bg: #4f525b;
--quaternary_bg_dark: #373940;
--quaternary_bg_fade: #676b76;
--valid_bg: var(--emerald);
--valid_bg_dark: #56bf82;
--valid_bg_fade: #a9d6bc;
--alert_error_bg: #ffffff;
--sale_label_bg: #c95555;
--sale_label_bg_dark: #c34242;
--alert_bg: var(--black_bg);
--top_main_bg: var(--white_bg);
--top_main_bg_op: 0.8;
--top_main_link_bg: var(--top_main_fg_hover);
--top_nav_bg: var(--sand);
--top_nav_bg_op: 0;
--top_nav_btn_bg: var(--white_btn_bg);
--drop_nav_bg: var(--white_bg);
--top_up_bg: var(--dark_bg);
--top_search_bg: var(--white_bg);
--footer_bg: var(--black_bg);
--footer_bg_bottom: var(--black_bg);
--footer_link_bg: var(--theme_bg);
--footer_bg_offset: 100px;
--input_bg: var(--white);
--price_color: #0e1320;
--price_color_old: #686868;
--product_label_bg: #0e1320;
--product_label_bg_dark: #06080e;
--theme_bg_btn: #020101;
--theme_bg_btn_dark: #000000;
--theme_bg_btn_fade: #241212;
--ar_bg: var(--black_bg);
--ar_bg_h: var(--black_bg);
--tertiary_bg_btn: var(--tertiary_bg);
--quaternary_bg_btn: var(--quaternary_bg);
--positive_bg: #35b058;
--positive_bg_dark: #2f9c4e;
--white_bg: var(--white);
--white_bg_dark: #f7f2dd;
--white_bg_var: var(--white_bg);
--white_btn_bg: var(--accent_bg);
--white_btn_bg_dark: #ab6f05;
--black_bg: var(--black);
--black_bg_dark: #0e0802;
--black_bg_var: #3a2008;
--black_btn_bg: var(--accent_bg);
--black_btn_bg_dark: #ab6f05;
--light_bg_dark: #e9d19e;
--light_bg_var: #e9d19e;
--light_btn_bg: var(--accent_bg);
--light_btn_bg_dark: #ab6f05;
--light_2_bg: var(--light_2);
--light_2_bg_dark: #f1e7ca;
--light_2_bg_var: #f1e7ca;
--light_2_btn_bg: var(--dark);
--light_2_btn_bg_dark: #010302;
--accent: #ce8606;
--accent_bg: var(--accent);
--accent_bg_dark: #b57605;
--accent_bg_var: #b57605;
--accent_bd: rgba(252, 250, 242, .4);
--accent_fg: var(--white);
--accent_pl: #ffffff;
--accent_btn_bg: var(--accent_fg);
--accent_btn_bg_dark: #f5efd5;
--accent_btn_fg: var(--accent_bg);
--dark_bg: var(--dark);
--dark_bg_dark: #020b07;
--dark_bg_var: #0a3721;
--dark_btn_bg: var(--accent_fg);
--dark_btn_bg_dark: #ab6f05;
--light_gradient_bg: var(--light_gradient);
--dark_gradient_bg: var(--dark_gradient);
--drop_nav_head_bg: var(--white_bg);
--rb-smart-search-results-pagination-button-text-color: #ce8606;
--rb-smart-search-results-product-price-compare-at-color: #9a9a9a;
--PhoneInputCountrySelectArrow-color--focus: #03b2cb;
--rb-smart-search-quick-view-button-text-color: #ce8606;
--rb-smart-search-quick-view-product-price-compare-at-color: #9a9a9a;
--rb-smart-search-quick-view-button-border-width: 1px;
--rb-smart-search-results-pagination-button-border-color: #ce8606;
--PhoneInputCountryFlag-borderColor--focus: #03b2cb;
--rb-widget-input-border-color: #cccccc;
--rb-smart-search-results-reviews-background-color: #E5E5E5;
--rb-smart-search-results-product-price-sale-color: #ce8606;
--rb-smart-search-results-product-price-color: #535353;
--rb-smart-search-quick-view-reviews-foreground-color: #FBCA10;
--PhoneInputCountryFlag-borderColor: rgba(0, 0, 0, .5);
--PhoneInputCountryFlag-backgroundColor--loading: rgba(0, 0, 0, .1);
--PhoneInputCountryFlag-borderWidth: 1px;
--rb-smart-search-results-content-heading-color: #000;
--rb-smart-search-results-pagination-button-border-width: 1px;
--rb-smart-search-quick-view-product-title-color: #232323;
--rb-smart-search-results-product-title-color: #232323;
--rb-smart-search-quick-view-button-background-color: #fcfaf2;
--rb-smart-search-results-content-inactive-tab-color: #546b7d;
--swiper-theme-color: #007aff;
--rb-smart-search-quick-view-product-price-sale-color: #ce8606;
--rb-smart-search-quick-view-reviews-background-color: #E5E5E5;
--rb-smart-search-results-content-description-color: #405768;
--rb-smart-search-results-reviews-text-color: #535353;
--rb-smart-search-quick-view-reviews-text-color: #535353;
--rb-smart-search-quick-view-product-price-color: #535353;
--rb-smart-search-results-reviews-foreground-color: #FBCA10;
--PhoneInput-color--focus: #03b2cb;
--rb-widget-input-border-focus-color: #fcfaf2;
--PhoneInputCountrySelectArrow-color: currentColor;
--rb-smart-search-quick-view-button-border-color: #ce8606;
--rb-smart-search-results-pagination-button-background-color: #fcfaf2;
--PhoneInputCountrySelectArrow-borderWidth: 1px;
--rb-smart-search-results-content-active-tab-color: #335eea;
```

### Spacing

```css
--size_6: calc(var(--main_fz) * .375);
--size_8: calc(var(--main_fz) * .5);
--size_10: calc(var(--main_fz) * .625);
--size_11: calc(var(--main_fz) * .6875);
--size_12: calc(var(--main_fz) * .75);
--size_13: calc(var(--main_fz) * .8125);
--size_14: calc(var(--main_fz) * .875);
--size_15: calc(var(--main_fz) * .9375);
--size_16: var(--main_fz);
--size_18: calc(var(--main_fz) * 1.125);
--size_20: calc(var(--main_fz) * 1.25);
--size_22: calc(var(--main_fz) * 1.375);
--size_24: calc(var(--main_fz) * 1.5);
--size_26: calc(var(--main_fz) * 1.625);
--size_28: calc(var(--main_fz) * 1.75);
--size_30: calc(var(--main_fz) * 1.875);
--size_32: calc(var(--main_fz) * 2);
--size_33: calc(var(--main_fz) * 2.0625);
--size_34: calc(var(--main_fz) * 2.125);
--size_36: calc(var(--main_fz) * 2.25);
--size_38: calc(var(--main_fz) * 2.375);
--size_40: calc(var(--main_fz) * 2.5);
--size_44: calc(var(--main_fz) * 2.75);
--size_46: calc(var(--main_fz) * 2.875);
--size_48: calc(var(--main_fz) * 3);
--size_50: calc(var(--main_fz) * 3.125);
--size_52: calc(var(--main_fz) * 3.25);
--size_56: calc(var(--main_fz) * 3.5);
--size_60: calc(var(--main_fz) * 3.75);
--size_66: calc(var(--main_fz) * 4.125);
--size_70: calc(var(--main_fz) * 4.375);
--size_80: calc(var(--main_fz) * 5);
--size_100: 100px;
--size_6_f: var(--size_6);
--size_8_f: var(--size_8);
--size_10_f: var(--size_10);
--size_11_f: var(--size_11);
--size_12_f: var(--size_12);
--size_13_f: var(--size_13);
--size_14_f: var(--size_14);
--size_15_f: var(--size_15);
--size_16_f: var(--size_16);
--size_18_f: var(--size_18);
--size_20_f: var(--size_20);
--size_22_f: var(--size_22);
--size_24_f: var(--size_24);
--size_26_f: var(--size_26);
--size_28_f: var(--size_28);
--size_30_f: var(--size_30);
--size_32_f: var(--size_32);
--size_33_f: var(--size_33);
--size_34_f: var(--size_34);
--size_36_f: var(--size_36);
--size_38_f: var(--size_38);
--size_40_f: var(--size_40);
--size_44_f: var(--size_44);
--size_46_f: var(--size_46);
--size_48_f: var(--size_48);
--size_50_f: var(--size_50);
--size_52_f: var(--size_52);
--size_56_f: var(--size_56);
--size_60_f: var(--size_60);
--size_66_f: var(--size_66);
--size_70_f: var(--size_70);
--size_80_f: var(--size_80);
--size_100_f: var(--size_100);
--size_content: var(--main_fz);
--cols_spacing: 32px;
--cols_spacing_static: 32px;
--cols_spacing_x2: calc(var(--cols_spacing) * 2);
--content_padding_top: calc(var(--rpp) * 1.5);
--footer_padding_top: 68px;
--circle_size: 55px;
--input_padding: calc(var(--input_height) * .45);
--img_padding: 0%;
--PhoneInputCountrySelect-marginRight: .35em;
--PhoneInputCountrySelectArrow-marginLeft: .35em;
```

### Typography

```css
--gray_text: var(--gray);
--coal_text: var(--white);
--theme_text: var(--white);
--tertiary_text: #ffffff;
--quaternary_text: #ffffff;
--valid_text: var(--white);
--sale_label_text: #ffffff;
--top_main_link_text: var(--theme_text);
--footer_link_text: var(--theme_text);
--product_label_text: #ffffff;
--text_align_start: left;
--text_align_end: right;
--theme_btn_text: #ffffff;
--theme_btn_text_static: var(--white);
--sw_ar_text: var(--primary_text);
--tertiary_btn_text: var(--tertiary_text);
--quaternary_btn_text: var(--quaternary_text);
--drop_nav_fg_text: var(--white_fg);
--fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
--fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
--fa-font-light: normal 300 1em/1 "Font Awesome 6 Light";
--fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
--fa-font-regular: normal 400 1em/1 "Font Awesome 6 Regular";
--fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
--fa-font-thin: normal 100 1em/1 "Font Awesome 6 Thin";
--fa-font-solid: normal 900 1em/1 "Font Awesome 6 Solid";
--fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
```

### Radii

```css
--rb-smart-search-results-pagination-button-radius: 0px;
--rb-smart-search-quick-view-button-radius: 0px;
```

### Other

```css
--white: #fcfaf2;
--sand: #eedbb3;
--gallery: #eedbb3;
--alto: hsl(0, 0%, 86%);
--silver: hsl(0, 0%, 80%);
--gray: hsl(0, 0%, 58%);
--coal: #444749;
--onyx: #0e1320;
--cod: hsl(0, 0%, 13%);
--black: #241405;
--black_static: #000000;
--wine: #ec5e5e;
--lime: #35b058;
--emerald: #6fcf97;
--turquoise: #48cfad;
--sky: #88c2ff;
--lilac: #9270ff;
--amour: #faf0f3;
--tan: #fdf0e4;
--honey: #f0bb94;
--pine: #f2994a;
--rose: #e63312;
--whatsapp: #08b074;
--twitter: #1d9bf0;
--linkedin: #0a66c2;
--facebook: #1877f2;
--pinterest: #bd081c;
--youtube: #ff0000;
--tumblr: #1d3765;
--snapchat: #fffc00;
--dark: #062114;
--light: #eedbb3;
--dark_gradient: linear-gradient(170deg, rgba(12, 14, 14, .98) 4%, rgba(79, 82, 91, 1) 100%);
--alert_error: #c95555;
--alert_valid: #35b058;
--alert_message: var(--pine);
--alert_fg: var(--black_fg);
--alert_fg_hover: --black_btn_bg;
--top_main_bd: var(--top_nav_bd);
--top_main_fg: var(--white_fg);
--top_main_fg_hover: var(--white_btn_bg);
--top_main_link_dark: var(--theme_bg_dark);
--top_nav_bd: #e6e8e9;
--top_nav_bd_op: 0;
--top_nav_fg: var(--top_main_fg);
--top_nav_fw: 400;
--top_nav_fz: 15px;
--top_nav_ff: inherit;
--top_nav_fs: normal;
--top_nav_ls: 0.06em;
--top_nav_fz_sub: 1em;
--top_nav_fw_sub: var(--main_fw_h);
--top_nav_fg_hover: var(--top_main_fg_hover);
--top_nav_btn_fg: var(--white_btn_fg);
--nav_top_h: 0px;
--ann_height: 0px;
--top_search_height: 55px;
--drop_nav_fg: var(--white_fg);
--drop_nav_fg_hover: var(--white_btn_bg);
--drop_nav_mah: none;
--top_up_height: 55px;
--top_up_height_mobile: 44px;
--top_up_bd: transparent;
--top_up_fg: var(--dark_fg);
--top_up_fg_hover: var(--dark_fg);
--top_search_bd: var(--white_bg_dark);
--top_search_fg: var(--white_fg);
--menu_fg: var(--top_main_fg);
--footer_fg: var(--black_fg);
--footer_fg_hover: var(--footer_fg);
--footer_fg_hover_op: .5;
--footer_link_dark: var(--theme_bg_dark);
--input_bd: rgba(36, 20, 5, .08);
--input_fg: var(--dark);
--main_fz: 14px;
--mob_fz: 14px;
--main_fz_small: calc(var(--main_fz) * .875);
--main_fw: 300;
--main_fw_semi: 500;
--main_fw_strong: 600;
--main_fw_h: 400;
--main_fs: normal;
--main_fs_h: normal;
--main_ls: .04em;
--main_ls_h: .06em;
--main_tt: none;
--main_tt_h: none;
--main_ff: Instrument Sans, sans-serif;
--main_ff_h: "Canela Deck";
--main_lh: 1.7;
--main_lh_l: 1.375;
--main_lh_h: 1.1;
--main_lh_hc: 1.1;
--main_mr: calc(var(--main_fz) * 1.5);
--main_mr_h: calc(var(--main_mr) * .55);
--main_mr_x025: calc(var(--main_mr) * .25);
--main_mr_half: calc(var(--main_mr) * .5);
--main_mr_x075: calc(var(--main_mr) * .75);
--main_mr_x125: calc(var(--main_mr) * 1.25);
--main_mr_x15: calc(var(--main_mr) * 1.5);
--main_mr_x175: calc(var(--main_mr) * 1.75);
--main_mr_double: calc(var(--main_mr) * 2);
--main_mr_section: calc(var(--main_mr) * 3);
--main_h_small: var(--main_h5);
--main_h0: var(--size_66);
--main_h1: 76px;
--main_h2: 54px;
--main_h3: 34px;
--main_h4: 24px;
--main_h5: 16px;
--main_h6: var(--main_h_small);
--main_lead: calc(var(--main_fz) * 1.125);
--mob_h_small: 16px;
--mob_h0: var(--size_32);
--mob_h1: 34px;
--mob_h2: 24px;
--mob_h3: 20px;
--mob_h4: 18px;
--mob_h5: 16px;
--mob_h6: var(--mob_h_small);
--mob_lead: var(--size_16);
--price_fz: var(--main_fz);
--price_fw: 400;
--price_ff: Instrument Sans, sans-serif;
--price_fs: normal;
--product_label_fz: var(--main_fz);
--breadcrumbs_fz: 13px;
--rpp: 30px;
--rpn: calc(0px - var(--rpp));
--b2r: 0;
--b2p: 0px;
--b2i: var(--b2r);
--glw: 10000px;
--ghw: 10000px;
--justify_content: flex-start;
--li_dist: calc(var(--main_fz) * 2.25);
--l0ra: 0px;
--lar0: auto;
--l1ra: 100%;
--lar1: auto;
--lora: -3000em;
--laro: auto;
--lor0: -3000em;
--l0ro: 0px;
--footer_payments_mih: 65px;
--button_height: 55px;
--button_dist: calc(var(--button_height) * .5);
--button_dist_h: calc((var(--button_height) - var(--theme_btn_fz) * var(--main_lh_h)) * .5);
--button_corners: 0px;
--button_bw: 2px;
--theme_btn_fz: 16px;
--theme_btn_fz_mob: 16px;
--theme_btn_fw: 400;
--theme_btn_ff: Instrument Sans, sans-serif;
--theme_btn_fs: normal;
--theme_btn_tt: uppercase;
--theme_btn_ls: .17em;
--theme_btn_lh: var(--main_lh_h);
--input_height: var(--button_height);
--overlay_opacity: .3;
--overlay_close: var(--black);
--l4cl_h_small: 13px;
--scrollbar_width: 17px;
--rt_fill: var(--theme_bg_btn);
--rt_op: .15;
--ar_op: .4;
--ar_op_h: 1;
--ar_fg: var(--black_fg);
--ar_fg_h: var(--ar_fg);
--header_mih: 99px;
--header_height: var(--header_mih);
--header_height_static: 105px;
--f8pr_fixed_height: 0px;
--dist_fig: 16px;
--icon_summary: calc(var(--main_fz) * 1.25);
--bll: 44px;
--ratio: 1.15;
--tertiary_fg: var(--tertiary_text);
--custom_input_bd: rgba(36, 20, 5, .08);
--positive_fg: var(--white);
--main_fw_h_strong: 700;
--max_width: 1236px;
--white_bd: rgba(36, 20, 5, .07);
--white_fg: var(--black);
--white_pl: #512d0b;
--white_btn_fg: var(--accent_fg);
--black_bd: rgba(252, 250, 242, .4);
--black_fg: var(--white);
--black_pl: #ffffff;
--black_btn_fg: var(--accent_fg);
--light_bd: rgba(36, 20, 5, .07);
--light_fg: var(--black);
--light_pl: #512d0b;
--light_btn_fg: var(--accent_fg);
--light_2: #f6f0de;
--light_2_bd: rgba(36, 20, 5, .07);
--light_2_fg: var(--black);
--light_2_pl: #512d0b;
--light_2_btn_fg: var(--accent_fg);
--dark_bd: rgba(252, 250, 242, .4);
--dark_fg: var(--white);
--dark_pl: #ffffff;
--dark_btn_fg: var(--accent_bg);
--light_gradient: linear-gradient(120deg, rgba(255, 243, 234, 1), rgba(199, 158, 167, 1) 100%);
--img_vertical_position: 0%;
--sal-duration: 400ms;
--drop_nav_head_fg: var(--white_fg);
--top_search_pl: var(--white_pl);
--footer_fg_bottom: var(--black_fg);
--scrollbar_hex: 0, 0, 0;
--transparent_header_fg: #fcfaf2;
--PhoneInputInternationalIconPhone-opacity: .8;
--PhoneInputCountrySelectArrow-transform: rotate(45deg);
--PhoneInputCountryFlag-aspectRatio: 1.5;
--header_height_full: 0px;
--PhoneInputCountryFlag-height: 1em;
--PhoneInputCountrySelectArrow-opacity: .45;
--PhoneInputCountrySelectArrow-width: .3em;
--scrollbar_op: .07;
--PhoneInputInternationalIconGlobe-opacity: .65;
--transparent_header_fg_hover: #ce8606;
--nav_outer_height: 48px;
```

### Dependencies

```css
--gray_text: --gray;
--coal_text: --white;
--light_bg: --light;
--primary_text: --black;
--primary_text_h: --black;
--primary_bg: --coal;
--theme_text: --white;
--theme_bg_gradient: --light_gradient;
--theme_bg_gradient_dark: --honey,--lilac;
--valid_text: --white;
--valid_bg: --emerald;
--alert_message: --pine;
--alert_bg: --black_bg;
--alert_fg: --black_fg;
--top_main_bg: --white_bg;
--top_main_bd: --top_nav_bd;
--top_main_fg: --white_fg;
--top_main_fg_hover: --white_btn_bg;
--top_main_link_bg: --top_main_fg_hover;
--top_main_link_dark: --theme_bg_dark;
--top_main_link_text: --theme_text;
--top_nav_bg: --sand;
--top_nav_fg: --top_main_fg;
--top_nav_fw_sub: --main_fw_h;
--top_nav_fg_hover: --top_main_fg_hover;
--top_nav_btn_fg: --white_btn_fg;
--top_nav_btn_bg: --white_btn_bg;
--drop_nav_bg: --white_bg;
--drop_nav_fg: --white_fg;
--drop_nav_fg_hover: --white_btn_bg;
--top_up_bg: --dark_bg;
--top_up_fg: --dark_fg;
--top_up_fg_hover: --dark_fg;
--top_search_bg: --white_bg;
--top_search_bd: --white_bg_dark;
--top_search_fg: --white_fg;
--menu_fg: --top_main_fg;
--footer_bg: --black_bg;
--footer_fg: --black_fg;
--footer_fg_hover: --footer_fg;
--footer_bg_bottom: --black_bg;
--footer_link_bg: --theme_bg;
--footer_link_dark: --theme_bg_dark;
--footer_link_text: --theme_text;
--input_bg: --white;
--input_fg: --dark;
--main_fz_small: --main_fz;
--main_mr: --main_fz;
--main_mr_h: --main_mr;
--main_mr_x025: --main_mr;
--main_mr_half: --main_mr;
--main_mr_x075: --main_mr;
--main_mr_x125: --main_mr;
--main_mr_x15: --main_mr;
--main_mr_x175: --main_mr;
--main_mr_double: --main_mr;
--main_mr_section: --main_mr;
--main_h_small: --main_h5;
--main_h0: --size_66;
--main_h6: --main_h_small;
--main_lead: --main_fz;
--mob_h0: --size_32;
--mob_h6: --mob_h_small;
--mob_lead: --size_16;
--size_6: --main_fz;
--size_8: --main_fz;
--size_10: --main_fz;
--size_11: --main_fz;
--size_12: --main_fz;
--size_13: --main_fz;
--size_14: --main_fz;
--size_15: --main_fz;
--size_16: --main_fz;
--size_18: --main_fz;
--size_20: --main_fz;
--size_22: --main_fz;
--size_24: --main_fz;
--size_26: --main_fz;
--size_28: --main_fz;
--size_30: --main_fz;
--size_32: --main_fz;
--size_33: --main_fz;
--size_34: --main_fz;
--size_36: --main_fz;
--size_38: --main_fz;
--size_40: --main_fz;
--size_44: --main_fz;
--size_46: --main_fz;
--size_48: --main_fz;
--size_50: --main_fz;
--size_52: --main_fz;
--size_56: --main_fz;
--size_60: --main_fz;
--size_66: --main_fz;
--size_70: --main_fz;
--size_80: --main_fz;
--size_6_f: --size_6;
--size_8_f: --size_8;
--size_10_f: --size_10;
--size_11_f: --size_11;
--size_12_f: --size_12;
--size_13_f: --size_13;
--size_14_f: --size_14;
--size_15_f: --size_15;
--size_16_f: --size_16;
--size_18_f: --size_18;
--size_20_f: --size_20;
--size_22_f: --size_22;
--size_24_f: --size_24;
--size_26_f: --size_26;
--size_28_f: --size_28;
--size_30_f: --size_30;
--size_32_f: --size_32;
--size_33_f: --size_33;
--size_34_f: --size_34;
--size_36_f: --size_36;
--size_38_f: --size_38;
--size_40_f: --size_40;
--size_44_f: --size_44;
--size_46_f: --size_46;
--size_48_f: --size_48;
--size_50_f: --size_50;
--size_52_f: --size_52;
--size_56_f: --size_56;
--size_60_f: --size_60;
--size_66_f: --size_66;
--size_70_f: --size_70;
--size_80_f: --size_80;
--size_100_f: --size_100;
--size_content: --main_fz;
--price_fz: --main_fz;
--product_label_fz: --main_fz;
--rpn: --rpp;
--b2i: --b2r;
--li_dist: --main_fz;
--cols_spacing_x2: --cols_spacing;
--content_padding_top: --rpp;
--button_dist: --button_height;
--button_dist_h: --button_height,--theme_btn_fz,--main_lh_h;
--theme_btn_text_static: --white;
--theme_btn_lh: --main_lh_h;
--input_height: --button_height;
--input_padding: --input_height;
--overlay_close: --black;
--rt_fill: --theme_bg_btn;
--ar_bg: --black_bg;
--ar_bg_h: --black_bg;
--ar_fg: --black_fg;
--ar_fg_h: --ar_fg;
--sw_ar_text: --primary_text;
--header_height: --header_mih;
--icon_summary: --main_fz;
--tertiary_fg: --tertiary_text;
--tertiary_btn_text: --tertiary_text;
--tertiary_bg_btn: --tertiary_bg;
--quaternary_btn_text: --quaternary_text;
--quaternary_bg_btn: --quaternary_bg;
--positive_fg: --white;
--white_bg: --white;
--white_bg_var: --white_bg;
--white_fg: --black;
--white_btn_bg: --accent_bg;
--white_btn_fg: --accent_fg;
--black_bg: --black;
--black_fg: --white;
--black_btn_bg: --accent_bg;
--black_btn_fg: --accent_fg;
--light_fg: --black;
--light_btn_bg: --accent_bg;
--light_btn_fg: --accent_fg;
--light_2_bg: --light_2;
--light_2_fg: --black;
--light_2_btn_bg: --dark;
--light_2_btn_fg: --accent_fg;
--accent_bg: --accent;
--accent_fg: --white;
--accent_btn_bg: --accent_fg;
--accent_btn_fg: --accent_bg;
--dark_bg: --dark;
--dark_fg: --white;
--dark_btn_bg: --accent_fg;
--dark_btn_fg: --accent_bg;
--light_gradient_bg: --light_gradient;
--dark_gradient_bg: --dark_gradient;
--drop_nav_fg_text: --white_fg;
--drop_nav_head_bg: --white_bg;
--drop_nav_head_fg: --white_fg;
--top_search_pl: --white_pl;
--footer_fg_bottom: --black_fg;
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
| xs | 360px | max-width |
| 400px | 400px | max-width |
| sm | 459px | max-width |
| sm | 480px | max-width |
| sm | 481px | min-width |
| sm | 500px | max-width |
| 559px | 559px | max-width |
| 560px | 560px | max-width |
| sm | 576px | max-width |
| sm | 600px | max-width |
| md | 749px | max-width |
| md | 750px | min-width |
| md | 760px | max-width |
| md | 761px | min-width |
| md | 767px | max-width |
| md | 768px | min-width |
| 843px | 843px | min-width |
| 844px | 844px | min-width |
| 880px | 880px | max-width |
| lg | 991px | max-width |
| lg | 992px | min-width |
| lg | 999px | max-width |
| lg | 1000px | min-width |
| lg | 1001px | min-width |
| lg | 1023px | max-width |
| lg | 1024px | max-width |
| 1100px | 1100px | min-width |
| 1101px | 1101px | min-width |
| 1149px | 1149px | max-width |
| 1159px | 1159px | max-width |
| 1180px | 1180px | min-width |
| 1198px | 1198px | max-width |
| 1199px | 1199px | min-width |
| 1200px | 1200px | min-width |
| 1201px | 1201px | min-width |
| xl | 1259px | max-width |
| xl | 1281px | max-width |
| xl | 1282px | min-width |
| xl | 1296px | max-width |
| xl | 1300px | max-width |
| xl | 1301px | min-width |
| 1350px | 1350px | max-width |
| 1440px | 1440px | max-width |
| 1441px | 1441px | min-width |
| 2xl | 1500px | max-width |
| 2xl | 1501px | min-width |
| 2xl | 1550px | max-width |
| 2xl | 1551px | min-width |
| 2xl | 1600px | min-width |
| 1601px | 1601px | min-width |
| 1650px | 1650px | min-width |
| 1700px | 1700px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.2s`, `0.1s`, `0.3s`, `0.4s`, `0.5s`, `0.25s`

### Common Transitions

```css
transition: all;
transition: transform 0.2s ease-in-out, background-color 0.1s ease-in-out;
transition: background-color 0.3s, color 0.3s, transform 0.3s;
transition: transform 0.3s;
transition: 0.3s;
transition: 0.2s linear;
transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.5s;
transition: opacity 0.5s 0.1s;
transition: opacity 0.5s 0.2s;
```

### Keyframe Animations

**fa-beat**
```css
@keyframes fa-beat {
  0%, 90% { transform: scale(1); }
  45% { transform: scale(var(--fa-beat-scale, 1.25)); }
}
```

**fa-beat**
```css
@keyframes fa-beat {
  0%, 90% { transform: scale(1); }
  45% { transform: scale(var(--fa-beat-scale, 1.25)); }
}
```

**fa-bounce**
```css
@keyframes fa-bounce {
  0% { transform: scale(1, 1) translateY(0px); }
  10% { transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0); }
  30% { transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em)); }
  50% { transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0); }
  57% { transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em)); }
  64% { transform: scale(1, 1) translateY(0px); }
  100% { transform: scale(1, 1) translateY(0px); }
}
```

**fa-bounce**
```css
@keyframes fa-bounce {
  0% { transform: scale(1, 1) translateY(0px); }
  10% { transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0); }
  30% { transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em)); }
  50% { transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0); }
  57% { transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em)); }
  64% { transform: scale(1, 1) translateY(0px); }
  100% { transform: scale(1, 1) translateY(0px); }
}
```

**fa-fade**
```css
@keyframes fa-fade {
  50% { opacity: var(--fa-fade-opacity, 0.4); }
}
```

**fa-fade**
```css
@keyframes fa-fade {
  50% { opacity: var(--fa-fade-opacity, 0.4); }
}
```

**fa-beat-fade**
```css
@keyframes fa-beat-fade {
  0%, 100% { opacity: var(--fa-beat-fade-opacity, 0.4); transform: scale(1); }
  50% { opacity: 1; transform: scale(var(--fa-beat-fade-scale, 1.125)); }
}
```

**fa-beat-fade**
```css
@keyframes fa-beat-fade {
  0%, 100% { opacity: var(--fa-beat-fade-opacity, 0.4); transform: scale(1); }
  50% { opacity: 1; transform: scale(var(--fa-beat-fade-scale, 1.125)); }
}
```

**fa-flip**
```css
@keyframes fa-flip {
  50% { transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg)); }
}
```

**fa-flip**
```css
@keyframes fa-flip {
  50% { transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg)); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (241 instances)

```css
.button {
  background-color: rgb(36, 20, 5);
  color: rgb(206, 134, 6);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 13.75px;
  border-radius: 0px;
}
```

### Cards (85 instances)

```css
.card {
  background-color: color(srgb 0.027451 0.129412 0.0823529 / 0.2);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.14) 0px 4px 56px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (441 instances)

```css
.input {
  background-color: rgb(252, 250, 242);
  color: rgb(6, 33, 20);
  border-color: rgba(36, 20, 5, 0.08);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 24.75px;
}
```

### Links (594 instances)

```css
.link {
  color: rgb(206, 134, 6);
  font-size: 14px;
  font-weight: 300;
}
```

### Navigation (39 instances)

```css
.navigatio {
  background-color: rgb(252, 250, 242);
  color: rgb(36, 20, 5);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (5 instances)

```css
.foote {
  background-color: rgb(36, 20, 5);
  color: rgb(36, 20, 5);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Modals (196 instances)

```css
.modal {
  background-color: rgb(36, 20, 5);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 13.75px;
}
```

### Dropdowns (134 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(36, 20, 5);
  padding-top: 0px;
}
```

### Badges (11 instances)

```css
.badge {
  color: rgb(36, 20, 5);
  font-size: 14px;
  font-weight: 300;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Avatars (36 instances)

```css
.avatar {
  border-radius: 0px;
  background-color: rgb(229, 229, 229);
}
```

### Tabs (8 instances)

```css
.tab {
  background-color: rgb(167, 108, 6);
  font-size: 0px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 100%;
}
```

### Switches (55 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(206, 134, 6);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 11 instances, 4 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(252, 250, 242);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(252, 250, 242);
  font-size: 14px;
  font-weight: 300;
```

**Variant 2** (5 instances)

```css
  background: rgb(36, 20, 5);
  color: rgb(206, 134, 6);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(206, 134, 6);
  font-size: 16px;
  font-weight: 300;
```

**Variant 3** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(36, 20, 5);
  padding: 16.0016px 24.0024px 16.0016px 24.0024px;
  border-radius: 0px;
  border: 0px none rgb(36, 20, 5);
  font-size: 14px;
  font-weight: 400;
```

**Variant 4** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(206, 134, 6);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(206, 134, 6);
  font-size: 14px;
  font-weight: 300;
```

### Input — 6 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgb(252, 250, 242);
  color: rgb(36, 20, 5);
  padding: 0px 55px 0px 24.75px;
  border-radius: 0px;
  border: 1px solid rgb(247, 242, 221);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(6, 33, 20);
  padding: 0px 24.75px 0px 24.75px;
  border-radius: 0px;
  border: 1px solid rgb(167, 161, 155);
  font-size: 14px;
  font-weight: 300;
```

### Button — 35 instances, 7 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(36, 20, 5);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 17.5px;
  font-weight: 400;
```

**Variant 2** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(36, 20, 5, 0.4);
  padding: 20px 0px 20px 0px;
  border-radius: 0px;
  border: 0px 0px 1px outset outset solid rgb(0, 0, 0) rgb(0, 0, 0) rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

**Variant 3** (9 instances)

```css
  background: rgb(167, 108, 6);
  color: rgba(0, 0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 0px;
  font-weight: 400;
```

**Variant 4** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(206, 134, 6);
  padding: 13px 13px 13px 13px;
  border-radius: 0px;
  border: 1px solid rgb(206, 134, 6);
  font-size: 14px;
  font-weight: 400;
```

**Variant 5** (2 instances)

```css
  background: rgb(36, 20, 5);
  color: rgba(0, 0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 100%;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 0px;
  font-weight: 400;
```

**Variant 6** (1 instance)

```css
  background: rgb(252, 250, 242);
  color: rgba(0, 0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 100%;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 0px;
  font-weight: 400;
```

**Variant 7** (3 instances)

```css
  background: rgb(204, 204, 204);
  color: rgb(255, 255, 255);
  padding: 18.7px 27.5px 18.7px 27.5px;
  border-radius: 0px;
  border: 0px outset rgb(204, 204, 204);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(252, 250, 242);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(252, 250, 242);
  font-size: 14px;
  font-weight: 300;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(252, 250, 242);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(252, 250, 242);
  font-size: 14px;
  font-weight: 300;
```

### Card — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(36, 20, 5);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(36, 20, 5);
  font-size: 12.25px;
  font-weight: 300;
```

### Card — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(36, 20, 5);
  padding: 0px 0px 0px 25px;
  border-radius: 0px;
  border: 0px none rgb(36, 20, 5);
  font-size: 14px;
  font-weight: 300;
```

### Button — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(36, 20, 5);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(36, 20, 5);
  font-size: 14px;
  font-weight: 300;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(255, 255, 255, 0.3);
  color: rgb(51, 51, 51);
  padding: 18.7px 27.5px 18.7px 27.5px;
  border-radius: 0px;
  border: 0px none rgb(51, 51, 51);
  font-size: 14px;
  font-weight: 400;
```

### Other — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(51, 51, 51);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(51, 51, 51);
  font-size: 14px;
  font-weight: 400;
```

### Button — 9 instances, 1 variant

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(36, 20, 5);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(36, 20, 5);
  font-size: 14px;
  font-weight: 300;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(252, 250, 242);
  padding: 0px 0px 0px 52px;
  border-radius: 0px;
  border: 0px none rgb(252, 250, 242);
  font-size: 14px;
  font-weight: 300;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(252, 250, 242);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(252, 250, 242);
  font-size: 14px;
  font-weight: 300;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 1px solid rgb(252, 250, 242);
  font-size: 14px;
  font-weight: 300;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(247, 245, 236);
  color: rgb(36, 20, 5);
  padding: 50px 85.5px 50px 85.5px;
  border-radius: 0px;
  border: 0px none rgb(36, 20, 5);
  font-size: 14px;
  font-weight: 300;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(2, 1, 1);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(2, 1, 1);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(199, 128, 32);
  color: rgb(255, 255, 255);
  padding: 0px 16px 0px 12px;
  border-radius: 6px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 1px 1px 1px 1px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 18px;
  font-weight: 400;
```

## Layout System

**8 grid containers** and **595 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1650px | 0px |
| 10000px | 0px |
| 984.098px | 0px |
| 500px | 0px |
| 25% | 0px |
| 510px | 0px |
| 1240px | 48.0048px |
| 616px | 30px |
| calc(100% - 20px) | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 6x |
| 1-column | 1x |
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 381.328px 381.328px 381.344px;
grid-template-columns: 16px;
grid-template-columns: repeat(3, 1fr);
grid-template-columns: repeat(3, 1fr);
grid-template-columns: repeat(3, 1fr);
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 27x |
| row/wrap | 232x |
| row/nowrap | 336x |

**Gap values:** `10px 20.85px`, `10px 20px`, `15px`, `16px`, `21px`, `28px`, `30px`, `32px 102px`, `8px`

## Interaction States

### Button States

**"Close"**
```css
/* Focus */
outline: rgb(206, 134, 6) none 0px → rgb(206, 134, 6) auto 0px;
```

### Link Hover

```css
color: rgb(255, 255, 255) → rgb(36, 20, 5);
border-color: rgb(255, 255, 255) → rgb(36, 20, 5);
```

### Input Focus

```css
outline: rgb(206, 134, 6) none 0px → rgb(36, 20, 5) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 71%** — 10 passing, 4 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#ffffff` | `#cccccc` | 1.61:1 | FAIL | button (3x) |
| `#ce8606` | `#fcfaf2` | 2.86:1 | FAIL | a (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#020101` | 20.85:1 | AAA |
| `#ce8606` | `#241405` | 5.98:1 | AA |

## Design System Score

**Overall: 73/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 40/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 71/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Good CSS variable tokenization

**Issues:**
- 9 font families — consider limiting to 2 (heading + body)
- 33 distinct font sizes — consider a tighter type scale
- 4 WCAG contrast failures
- 506 !important rules — prefer specificity over overrides
- 86% of CSS is unused — consider purging
- 13071 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 90deg | 3 | bold |

```css
background: linear-gradient(90deg, rgb(252, 252, 253) 30%, rgb(244, 244, 246) 50%, rgb(252, 252, 253) 70%);
```

## Z-Index Map

**50 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 10001,2147483646 | nav, div.c.-.a.p.p.-.-.b.o.t.t.o.m.R.i.g.h.t.A.l.i.g.n.e.d. .i.s.-.f.l.o.a.t.i.n.g. .c.-.a.p.p, div.r.e.b.u.y.-.c.a.r.t._._.b.a.c.k.g.r.o.u.n.d |
| dropdown | 100,999 | form.c.o.m.p.a.c.t. .w.i.d.e. .i.n.i.t.i.a.l.-.c.o.l.o.r.s, form.m.6.p.n. .f.8.v.l. .f.8.v.l.-.i.n.i.t.i.a.l.i.z.e.d. .m.6.p.n.-.i.n.i.t.i.a.l.i.z.e.d, form.m.6.p.n. .f.8.v.l. .f.8.v.l.-.i.n.i.t.i.a.l.i.z.e.d. .m.6.p.n.-.i.n.i.t.i.a.l.i.z.e.d |
| sticky | 10,99 | a.i.t.e.m.-.t.i.t.l.e. .c.u.s.t.o.m.-.a.r.r.o.w, a.i.t.e.m.-.t.i.t.l.e. .c.u.s.t.o.m.-.a.r.r.o.w, a.i.t.e.m.-.t.i.t.l.e. .c.u.s.t.o.m.-.a.r.r.o.w |
| base | -100,9 | div, div, div.p.a.l.e.t.t.e.-.b.l.a.c.k. .m.o.d.u.l.e.-.c.o.l.o.r.-.p.a.l.e.t.t.e. .i.m.g.-.o.v.e.r.l.a.y. .o.v.e.r.l.a.y.-.t.h.e.m.e |

**Issues:**
- [object Object]

## SVG Icons

**7 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| md | 3 |
| lg | 2 |
| xl | 1 |

**Icon colors:** `#FCFAF2`, `#241405`, `rgb(51, 51, 51)`, `currentColor`, `rgb(0, 0, 0)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| i | self-hosted | 400, normal | normal |
| Asul | self-hosted | 400, 700 | normal |
| Instrument Sans | self-hosted | 400, 500, 600, 700 | normal, italic |
| Canela Deck | self-hosted | 300 | normal |
| Neue Haas Unica | self-hosted | 300, 400, 500, 600 | normal |
| slick | self-hosted | 400 | normal |
| Font Awesome 5 Pro | self-hosted | 300, 400, 900 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 45 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 22 | objectFit: cover, borderRadius: 0px, shape: square |
| avatar | 9 | objectFit: cover, borderRadius: 50%, shape: circular |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (25x), 3:4 (13x), 6.37:1 (10x), 3.44:1 (5x), 3.46:1 (5x), 2.73:1 (5x), 4:3 (4x), 3:2 (3x)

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

- **ease-in-out** (4 uses) — `ease`
- **linear** (1 uses) — `linear`
- **custom** (42 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **spring** (1 uses) — `cubic-bezier(0.175, 0.885, 0.32, 1.275)`

### Spring / Overshoot Easings

- `cubic-bezier(0.175, 0.885, 0.32, 1.275)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `marquee-left` | slide | transform | 5 |

## Component Anatomy

### button — 79 instances

**Slots:** label
**Variants:** tertiary · link

| variant | count | sample label |
|---|---|---|
| default | 59 | Close |
| tertiary | 11 | Add to cart |
| link | 9 | VIEW GUARANTEE |

### card — 22 instances

**Slots:** media

### input — 6 instances

**Variants:** primary

| variant | count | sample label |
|---|---|---|
| default | 5 |  |
| primary | 1 |  |

### other — 2 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **book** (11)
- **add** (11)
- **close** (10)
- **read** (5)
- **view** (3)
- **open** (3)
- **scroll** (2)
- **previous** (2)

### Button Copy Patterns

- "add to cart
            book now" (11×)
- "add to cart" (11×)
- "close" (10×)
- "read more" (4×)
- "1" (3×)
- "2" (2×)
- "3" (2×)
- "scroll" (2×)
- "previous" (2×)
- "next" (2×)

### Sample Headings

> Redefining Fine
> Chocolate
> Start your To'ak journey
> Best Sellers
> 18 MINI BARS (HARVEST & AGED)
> Start your To'ak journey
> Best Sellers
> 18 MINI BARS (HARVEST & AGED)
> AMAZONIAN ANTS - ALCHEMY GRANDE
> ANDEAN MINTS - ALCHEMY MINI

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** To'ak Chocolate is made from rare Ecuadorian Nacional cacao beans. Using a unique barrel aging processes, we create extremely limited editions of luxury single-origin dark chocolate. Discover To'ak Ch

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): nav → nav → sidebar → sidebar → sidebar → nav → pricing-table → nav → nav → nav → nav → gallery → content → gallery → gallery → hero → hero → content → nav → nav → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | nav | — | 0.4 |
| 2 | nav | — | 0.9 |
| 3 | nav | — | 0.9 |
| 4 | pricing-table | Redefining Fine | 0.9 |
| 5 | gallery | Start your To'ak journey | 0.7 |
| 6 | content | — | 0.3 |
| 7 | gallery | Gift Packs & Chocolate Bundles | 0.7 |
| 8 | gallery | As featured in | 0.7 |
| 9 | hero | Our Brand Promises | 0.4 |
| 10 | hero | The Future of Chocolate | 0.4 |
| 11 | nav | — | 0.4 |
| 12 | content | Our journal | 0.3 |
| 13 | nav | Our journal | 0.4 |
| 14 | nav | Enter the world of To’ak | 0.4 |
| 15 | footer | — | 0.95 |
| 16 | nav | — | 0.9 |
| 17 | nav | — | 0.4 |
| 18 | nav | — | 0.4 |
| 19 | sidebar | — | 0.4 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.304 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 100px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.143)
**Counts:** total 77, svg 1, icon 13, screenshot-like 0, photo-like 22
**Dominant aspect:** square-ish
**Radius profile on images:** soft

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Instrument Sans` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
