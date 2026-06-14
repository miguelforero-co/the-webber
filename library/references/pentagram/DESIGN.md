---
name: "Pentagram"
description: "Design tokens extracted from https://www.pentagram.com/"
colors:
  primary: "#8C8C8C"
  secondary: "#222222"
  surface: "#FFFFFF"
  on-surface: "#1A1A1A"
typography:
  text-1:
    fontFamily: "Plain"
    fontSize: "52px"
    fontWeight: 400
    lineHeight: 1.05
    fontFeature: "\"case\""
  text-2:
    fontFamily: "Plain"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.2
    fontFeature: "\"case\""
  text-3:
    fontFamily: "Plain"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.88
    fontFeature: "\"case\""
  text-4:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-5:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-6:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-7:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-8:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-9:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-10:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.32
    fontFeature: "\"kern\""
  text-11:
    fontFamily: "Plain"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 0
    fontFeature: "\"kern\""
  text-12:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-13:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-14:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-15:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-16:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-17:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-18:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-19:
    fontFamily: "Plain"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-20:
    fontFamily: "Plain"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-21:
    fontFamily: "Plain"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-22:
    fontFamily: "Plain"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.25
    fontFeature: "\"case\""
  text-23:
    fontFamily: "Plain"
    fontSize: "0px"
    fontWeight: 400
    lineHeight: Infinity
    fontFeature: "\"kern\""
spacing:
  base: "8px"
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "7px"
  xl: "8px"
  xxl: "12px"
  xxxl: "16px"
  xxxxl: "18px"
rounded:
  sm: "4px"
  md: "8px"
  full: "9999px"
components:
  button-observed:
    backgroundColor: "#000000"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: "6px 8px"
  input-observed:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.surface}"
    rounded: "0px"
    padding: "0px"
---

# Design System

## Overview
Design tokens extracted from pentagram.com. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#8C8C8C): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#222222): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#FFFFFF): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#1A1A1A): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: Plain, 52px, regular
- **Text 2**: Plain, 32px, regular
- **Text 3**: Plain, 32px, regular
- **Text 4**: Plain, 19px, medium
- **Text 5**: Plain, 19px, medium
- **Text 6**: Plain, 19px, medium

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 3px, sm 4px, md 6px, lg 7px, xl 8px, xxl 12px, xxxl 16px, xxxxl 18px
- **Responsive breakpoints**: 470px, 570px, 599px, 600px, 666px, 755px

## Shapes
Observed rounded-corner tokens: sm 4px, md 8px, full 9999px.

## Components
- **Buttons**: Observed sample with radius 4px, background #000000, text #1A1A1A, padding 6px 8px, border 0px solid rgb(26, 26, 26)
- **Inputs**: Observed sample with 0px radius
