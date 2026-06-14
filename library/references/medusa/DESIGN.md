---
name: "Medusa"
description: "Design tokens extracted from https://medusajs.com/"
colors:
  primary: "#313131"
  secondary: "#9A3412"
  surface: "#E4E4E7"
  on-surface: "#52525B"
typography:
  text-1:
    fontFamily: "Inter"
    fontSize: "64px"
    fontWeight: 500
    lineHeight: 1.15
  text-2:
    fontFamily: "Inter"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1.1
  text-3:
    fontFamily: "Inter"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.15
  text-4:
    fontFamily: "Inter"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.15
  text-5:
    fontFamily: "Inter"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: 1.5
  text-6:
    fontFamily: "Inter"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.25
  text-7:
    fontFamily: "Inter"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.33
  text-8:
    fontFamily: "Inter"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.5
  text-9:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  text-10:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  text-11:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  text-12:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.25
  text-13:
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
  text-14:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  text-15:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  text-16:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  text-17:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.6
  text-18:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.43
  text-19:
    fontFamily: "Inter"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
  text-20:
    fontFamily: "Inter"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
  text-21:
    fontFamily: "Inter"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.54
  text-22:
    fontFamily: "Inter"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  text-23:
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.1
  text-24:
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.67
spacing:
  base: "8px"
  xs: "1px"
  sm: "2px"
  md: "4px"
  lg: "6px"
  xl: "8px"
  xxl: "10px"
  xxxl: "14px"
  xxxxl: "16px"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
components:
  button-observed:
    backgroundColor: "#FFFFFF"
    textColor: "#18181B"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  input-observed:
    textColor: "#030712"
    rounded: "0px"
    padding: "10px 12px"
---

# Design System

## Overview
Design tokens extracted from medusajs.com. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#313131): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#9A3412): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#E4E4E7): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#52525B): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: Inter, 64px, medium
- **Text 2**: Inter, 56px, medium
- **Text 3**: Inter, 40px, medium
- **Text 4**: Inter, 40px, medium
- **Text 5**: Inter, 32px, medium
- **Text 6**: Inter, 24px, medium

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 1px, sm 2px, md 4px, lg 6px, xl 8px, xxl 10px, xxxl 14px, xxxxl 16px
- **Responsive breakpoints**: 600px, 640px, 767px, 768px, 840px, 899px

## Elevation & Depth
Observed box-shadow styles: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.12) 0px 1px 2px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px; rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.12) 0px 1px 2px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px; rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(255, 255, 255, 0.2) 0px 0.75px 0px 0px inset, rgba(0, 0, 0, 0.4) 0px 1px 2px 0px, rgb(24, 24, 27) 0px 0px 0px 1px

## Shapes
Observed rounded-corner tokens: sm 4px, md 6px, lg 8px, full 9999px.

## Components
- **Buttons**: Observed sample with radius 6px, background #FFFFFF, text #18181B, padding 4px 8px, border 0px solid rgb(228, 228, 231)
- **Inputs**: Observed sample with 0px solid border, 0px radius
