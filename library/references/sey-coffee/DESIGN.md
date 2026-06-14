---
name: "SEY"
description: "Design tokens extracted from https://www.seycoffee.com/"
colors:
  primary: "#000000"
  secondary: "#0000FF"
  surface: "#FFFFFF"
  on-surface: "#858585"
typography:
  text-1:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.36
  text-2:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.36
  text-3:
    fontFamily: "GT-Super-Text-Book"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
  text-4:
    fontFamily: "GT-Super-Text-Book"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.15
  text-5:
    fontFamily: "sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.15
  text-6:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
  text-7:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  text-8:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  text-9:
    fontFamily: "GT-Super-Text-Book"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.57
  text-10:
    fontFamily: "GT-Super-Text-Book"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  text-11:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.57
  text-12:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.1
  text-13:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.67
  text-14:
    fontFamily: "GT-America-Condensed-Regular"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.1
spacing:
  base: "8px"
  xs: "1px"
  sm: "7px"
  md: "8px"
  lg: "12px"
  xl: "14px"
  xxl: "20px"
  xxxl: "22px"
  xxxxl: "24px"
rounded:
  full: "9999px"
components:
  input-observed:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "0px"
    padding: "1px 2px"
---

# Design System

## Overview
Design tokens extracted from seycoffee.com. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#000000): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#0000FF): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#FFFFFF): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#858585): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: GT-America-Condensed-Regular, 22px, regular
- **Text 2**: GT-America-Condensed-Regular, 22px, regular
- **Text 3**: GT-Super-Text-Book, 16px, regular
- **Text 4**: GT-Super-Text-Book, 16px, regular
- **Text 5**: sans-serif, 16px, regular
- **Text 6**: GT-America-Condensed-Regular, 14px, regular

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 1px, sm 7px, md 8px, lg 12px, xl 14px, xxl 20px, xxxl 22px, xxxxl 24px
- **Responsive breakpoints**: 320px, 640px, 750px, 950px, 999px, 1000px

## Shapes
Observed rounded-corner tokens: full 9999px.

## Components
- **Buttons**: Observed sample with radius 0px, text #FFFFFF, padding 12px 20px, border 1px solid rgb(255, 255, 255)
- **Inputs**: Observed sample with 0px radius
