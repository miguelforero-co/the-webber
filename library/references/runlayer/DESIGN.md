---
name: "Runlayer"
description: "Design tokens extracted from https://www.runlayer.com/"
colors:
  primary: "#FAFAFA"
  secondary: "#E5340C"
  surface: "#FFFFFF"
  on-surface: "#000000"
typography:
  text-1:
    fontFamily: "geist"
    fontSize: "96px"
    fontWeight: 500
    lineHeight: 1.1
  text-2:
    fontFamily: "geist"
    fontSize: "52px"
    fontWeight: 600
    lineHeight: 1.1
  text-3:
    fontFamily: "geist"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1.1
  text-4:
    fontFamily: "geist"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1.1
  text-5:
    fontFamily: "geist"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1.1
  text-6:
    fontFamily: "tiempos"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.4
  text-7:
    fontFamily: "geist"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  text-8:
    fontFamily: "geist"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  text-9:
    fontFamily: "geist"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.5
  text-10:
    fontFamily: "geist"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  text-11:
    fontFamily: "geist"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.1
  text-12:
    fontFamily: "geist"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  text-13:
    fontFamily: "geist"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  text-14:
    fontFamily: "geist"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  text-15:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.1
  text-16:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.1
  text-17:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.1
  text-18:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.1
  text-19:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.6
  text-20:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.6
  text-21:
    fontFamily: "geist"
    fontSize: "15.008px"
    fontWeight: 500
    lineHeight: 1.6
  text-22:
    fontFamily: "geist"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.25
  text-23:
    fontFamily: "geist"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  text-24:
    fontFamily: "geist"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.35
  text-25:
    fontFamily: "geist"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
spacing:
  base: "8px"
  xs: "1px"
  sm: "2.26562px"
  md: "2.89062px"
  lg: "4px"
  xl: "4.15625px"
  xxl: "8px"
  xxxl: "9px"
  xxxxl: "10px"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
components:
  button-observed:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "64px"
    padding: "8px 20px"
  input-observed:
    textColor: "#79716B"
    rounded: "48px"
    padding: "0px 0px 0px 20px"
---

# Design System

## Overview
Design tokens extracted from runlayer.com. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#FAFAFA): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#E5340C): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#FFFFFF): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#000000): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: geist, 96px, medium
- **Text 2**: geist, 52px, semi-bold
- **Text 3**: geist, 48px, medium
- **Text 4**: geist, 48px, medium
- **Text 5**: geist, 48px, semi-bold
- **Text 6**: tiempos, 24px, regular

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 1px, sm 2.26562px, md 2.89062px, lg 4px, xl 4.15625px, xxl 8px, xxxl 9px, xxxxl 10px
- **Responsive breakpoints**: 479px, 767px, 768px, 991px, 992px, 2000px

## Elevation & Depth
Observed box-shadow styles: rgba(0, 0, 0, 0.04) 0px 32px 32px -15px, rgba(0, 0, 0, 0.05) 0px 24px 24px -12px, rgba(0, 0, 0, 0.05) 0px 12px 12px -6px, rgba(0, 0, 0, 0.05) 0px 8px 8px -4px, rgba(0, 0, 0, 0.05) 0px 4px 4px -2px, rgba(0, 0, 0, 0.07) 0px 0px 0px 1px; rgba(0, 0, 0, 0.03) 0px 0px 0px 0px, rgba(0, 0, 0, 0.03) 0px 1.205px 1.205px 0px, rgba(0, 0, 0, 0.03) 0px 3.616px 3.616px 0px, rgba(0, 0, 0, 0.03) 0px 7.233px 7.233px 0px, rgba(0, 0, 0, 0.03) 0px 14.465px 14.465px 0px, rgba(0, 0, 0, 0.03) 0px 28.931px 28.931px 0px; rgba(0, 0, 0, 0.02) 0px 0px 0px 1px, rgba(0, 0, 0, 0.02) 0px 1px 1px 0.5px, rgba(0, 0, 0, 0.02) 0px 3px 3px 1.5px, rgba(0, 0, 0, 0.02) 0px 6px 6px -3px, rgba(0, 0, 0, 0.02) 0px 12px 12px -6px, rgba(0, 0, 0, 0.02) 0px 24px 24px -12px

## Shapes
Observed rounded-corner tokens: sm 4px, md 6px, lg 8px, xl 12px, full 9999px.

## Components
- **Buttons**: Observed sample with radius 64px, background #FFFFFF, text #000000, padding 8px 20px, border 0px solid rgb(0, 0, 0)
- **Inputs**: Observed sample with 0px solid border, 48px radius
