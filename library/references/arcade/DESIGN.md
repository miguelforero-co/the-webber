---
name: "Arcade"
description: "Design tokens extracted from https://www.arcade.software/"
colors:
  primary: "#2142E7"
  secondary: "#FFFFFF"
  surface: "#4B5563"
  on-surface: "#111827"
typography:
  text-1:
    fontFamily: "Inter"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1.08
  text-2:
    fontFamily: "Inter"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.17
  text-3:
    fontFamily: "Inter"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.17
  text-4:
    fontFamily: "Inter"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.17
  text-5:
    fontFamily: "Inter"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: 1.13
  text-6:
    fontFamily: "Inter"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.33
  text-7:
    fontFamily: "Inter"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.4
  text-8:
    fontFamily: "Inter"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.4
  text-9:
    fontFamily: "Inter"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
  text-10:
    fontFamily: "Inter"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.5
  text-11:
    fontFamily: "Inter"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.4
  text-12:
    fontFamily: "system-ui"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.4
  text-13:
    fontFamily: "Inter"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.56
  text-14:
    fontFamily: "Inter"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1
  text-15:
    fontFamily: "Inter"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.56
  text-16:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  text-17:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  text-18:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  text-19:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.25
  text-20:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1
  text-21:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  text-22:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.43
  text-23:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.43
  text-24:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.43
  text-25:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.29
  text-26:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.25
  text-27:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
spacing:
  base: "8px"
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
  xxl: "12px"
  xxxl: "16px"
  xxxxl: "18px"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
components:
  button-observed:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  input-observed:
    textColor: "{colors.on-surface}"
    rounded: "0px"
    padding: "0px 8px 0px 0px"
---

# Design System

## Overview
Design tokens extracted from arcade.software. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#2142E7): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#FFFFFF): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#4B5563): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#111827): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: Inter, 48px, semi-bold
- **Text 2**: Inter, 36px, medium
- **Text 3**: Inter, 36px, medium
- **Text 4**: Inter, 36px, medium
- **Text 5**: Inter, 32px, medium
- **Text 6**: Inter, 24px, medium
- **Font source**: Google Fonts (Droid Serif)

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 2px, sm 4px, md 6px, lg 8px, xl 10px, xxl 12px, xxxl 16px, xxxxl 18px
- **Responsive breakpoints**: 479px, 767px, 768px, 991px, 1040px, 1240px

## Elevation & Depth
Observed box-shadow styles: rgba(17, 24, 39, 0.2) 0px 8px 8px 0px, rgba(17, 24, 39, 0.1) 0px 4px 4px 0px, rgba(17, 24, 39, 0.1) 0px 2px 2px 0px, rgba(17, 24, 39, 0.1) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset; rgba(17, 24, 39, 0.12) 0px 0px 0px 1px; rgba(17, 24, 39, 0.12) 0px 0px 0px 1px, rgba(17, 24, 39, 0.03) 0px 2px 2px -2px, rgba(17, 24, 39, 0.03) 0px 4px 4px 0px, rgba(17, 24, 39, 0.03) 0px 8px 8px 0px, rgba(17, 24, 39, 0.03) 0px 16px 16px 0px

## Shapes
Observed rounded-corner tokens: sm 6px, md 8px, lg 12px, xl 16px, full 9999px.

## Components
- **Buttons**: Observed sample with radius 12px, background #FFFFFF, text #111827, padding 10px 16px
- **Inputs**: Observed sample with 0px radius
