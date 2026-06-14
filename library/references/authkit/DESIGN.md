---
name: "Logo"
description: "Design tokens extracted from https://www.authkit.com/"
colors:
  primary: "#663AF3"
  secondary: "#027DEA"
  surface: "#D8ECF8"
  on-surface: "#05060F"
typography:
  text-1:
    fontFamily: "aeonikPro"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1.17
  text-2:
    fontFamily: "aeonikPro"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1.17
  text-3:
    fontFamily: "aeonikPro"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: 1.16
  text-4:
    fontFamily: "aeonikPro"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: 1.16
  text-5:
    fontFamily: "aeonikPro"
    fontSize: "44px"
    fontWeight: 500
  text-6:
    fontFamily: "aeonikPro"
    fontSize: "44px"
    fontWeight: 400
  text-7:
    fontFamily: "aeonikPro"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.14
  text-8:
    fontFamily: "aeonikPro"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.14
  text-9:
    fontFamily: "Untitled Sans"
    fontSize: "24px"
    fontWeight: 700
  text-10:
    fontFamily: "Untitled Sans"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.17
  text-11:
    fontFamily: "Untitled Sans"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.33
  text-12:
    fontFamily: "Untitled Sans"
    fontSize: "16px"
    fontWeight: 400
  text-13:
    fontFamily: "Untitled Sans"
    fontSize: "16px"
    fontWeight: 400
  text-14:
    fontFamily: "Untitled Sans"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  text-15:
    fontFamily: "Untitled Sans"
    fontSize: "16px"
    fontWeight: 400
  text-16:
    fontFamily: "dotDigital"
    fontSize: "15px"
    fontWeight: 400
    fontFeature: "\"tnum\""
  text-17:
    fontFamily: "Untitled Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 2.57
  text-18:
    fontFamily: "Untitled Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 2.57
  text-19:
    fontFamily: "Untitled Sans"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.43
  text-20:
    fontFamily: "Untitled Sans"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.43
  text-21:
    fontFamily: "Untitled Sans"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.33
spacing:
  base: "8px"
  xs: "1px"
  sm: "4px"
  md: "5px"
  lg: "6px"
  xl: "8px"
  xxl: "10px"
  xxxl: "12px"
  xxxxl: "16px"
rounded:
  sm: "1.5px"
  md: "2px"
  lg: "3px"
  xl: "4px"
  full: "9999px"
components:
  button-observed:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    padding: "0px 16px"
  input-observed:
    backgroundColor: "#C7D3EA"
    textColor: "#FFFFFF"
    rounded: "{rounded.xl}"
    padding: "0px 10px"
---

# Design System

## Overview
Design tokens extracted from authkit.com. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#663AF3): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#027DEA): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#D8ECF8): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#05060F): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: aeonikPro, 48px, medium
- **Text 2**: aeonikPro, 48px, medium
- **Text 3**: aeonikPro, 44px, medium
- **Text 4**: aeonikPro, 44px, medium
- **Text 5**: aeonikPro, 44px, medium
- **Text 6**: aeonikPro, 44px, regular

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 1px, sm 4px, md 5px, lg 6px, xl 8px, xxl 10px, xxxl 12px, xxxxl 16px
- **Responsive breakpoints**: 440px, 640px, 940px, 996px, 1199px, 1200px

## Elevation & Depth
Observed box-shadow styles: rgba(186, 207, 247, 0.32) 0px 0px 6px 0px; rgba(238, 186, 247, 0.24) 0px 0px 12px 0px; rgba(186, 215, 247, 0.12) 0px 0px 0px 1px inset

## Shapes
Observed rounded-corner tokens: sm 1.5px, md 2px, lg 3px, xl 4px, full 9999px.

## Components
- **Buttons**: Observed sample with radius 4px, text #D1E4FA, padding 0px 16px, border 1px solid rgba(186, 215, 247, 0.12)
- **Inputs**: Observed sample with 1px solid border, 4px radius
