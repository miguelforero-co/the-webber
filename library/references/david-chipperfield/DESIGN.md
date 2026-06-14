---
name: "David Chipperfield"
description: "Design tokens extracted from https://davidchipperfield.com/"
colors:
  primary: "#231F20"
  secondary: "#76767A"
  surface: "#F2F2F2"
typography:
  text-1:
    fontFamily: "DCA Monument Grotesk"
    fontSize: "47.616px"
    fontWeight: 700
    lineHeight: 1.14
  text-2:
    fontFamily: "DCA"
    fontSize: "31.0099px"
    fontWeight: 400
    lineHeight: 1.21
  text-3:
    fontFamily: "DCA"
    fontSize: "19.84px"
    fontWeight: 400
    lineHeight: 1.37
  text-4:
    fontFamily: "DCA"
    fontSize: "19.84px"
    fontWeight: 400
    lineHeight: 1.37
  text-5:
    fontFamily: "DCA"
    fontSize: "19.84px"
    fontWeight: 400
    lineHeight: 1.37
  text-6:
    fontFamily: "DCA"
    fontSize: "19.84px"
    fontWeight: 400
    lineHeight: 1.37
spacing:
  xs: "1px"
  sm: "3.968px"
  md: "7.936px"
  lg: "9.92px"
  xl: "11.904px"
  xxl: "12.6976px"
  xxxl: "15.872px"
  xxxxl: "19.84px"
rounded:
  sm: "3.968px"
  md: "51.584px"
components:
  button-observed:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "9.92px 19.84px"
---

# Design System

## Overview
Design tokens extracted from davidchipperfield.com. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#231F20): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#76767A): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#F2F2F2): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: DCA Monument Grotesk, 47.616px, bold
- **Text 2**: DCA, 31.0099px, regular
- **Text 3**: DCA, 19.84px, regular
- **Text 4**: DCA, 19.84px, regular
- **Text 5**: DCA, 19.84px, regular
- **Text 6**: DCA, 19.84px, regular

## Layout
Observed spacing scale: custom spacing scale.
- **Spacing tokens**: xs 1px, sm 3.968px, md 7.936px, lg 9.92px, xl 11.904px, xxl 12.6976px, xxxl 15.872px, xxxxl 19.84px

## Shapes
Observed rounded-corner tokens: sm 3.968px, md 51.584px.

## Components
- **Buttons**: Observed sample with radius 3.968px, background #FFFFFF, text #231F20, padding 9.92px 19.84px
