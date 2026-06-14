---
name: "Cash App"
description: "Design tokens extracted from https://cash.app/"
colors:
  primary: "#0000EE"
  secondary: "#000000"
  surface: "#FFFFFF"
  on-surface: "#999999"
typography:
  text-1:
    fontFamily: "Cash Sans"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 0.95
  text-2:
    fontFamily: "Cash Sans"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.1
  text-3:
    fontFamily: "Cash Sans"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.1
  text-4:
    fontFamily: "Cash Sans"
    fontSize: "24px"
    fontWeight: 400
  text-5:
    fontFamily: "Cash Sans"
    fontSize: "20.25px"
    fontWeight: 400
    lineHeight: 1.4
  text-6:
    fontFamily: "Cash Sans"
    fontSize: "20.25px"
    fontWeight: 500
    lineHeight: 1.4
  text-7:
    fontFamily: "Cash Sans"
    fontSize: "20.25px"
    fontWeight: 400
    lineHeight: 1.4
  text-8:
    fontFamily: "Cash Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.4
  text-9:
    fontFamily: "Cash Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.2
  text-10:
    fontFamily: "Cash Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.4
  text-11:
    fontFamily: "Cash Sans"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1
  text-12:
    fontFamily: "Cash Sans"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1
  text-13:
    fontFamily: "Arial"
    fontSize: "16px"
    fontWeight: 400
  text-14:
    fontFamily: "Cash Sans"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.5
  text-15:
    fontFamily: "Cash Sans"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
  text-16:
    fontFamily: "Cash Sans"
    fontSize: "16px"
    fontWeight: 400
  text-17:
    fontFamily: "Cash Sans"
    fontSize: "14.4px"
    fontWeight: 700
    lineHeight: 1
  text-18:
    fontFamily: "Cash Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
  text-19:
    fontFamily: "Cash Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 0
  text-20:
    fontFamily: "Cash Sans"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.5
  text-21:
    fontFamily: "Cash Sans"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.5
  text-22:
    fontFamily: "Cash Sans"
    fontSize: "13.6px"
    fontWeight: 400
  text-23:
    fontFamily: "Cash Sans"
    fontSize: "13.6px"
    fontWeight: 400
  text-24:
    fontFamily: "Cash Sans"
    fontSize: "12.992px"
    fontWeight: 400
    lineHeight: 1.5
  text-25:
    fontFamily: "Cash Sans"
    fontSize: "12.992px"
    fontWeight: 400
    lineHeight: 1.5
  text-26:
    fontFamily: "Cash Sans"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
  text-27:
    fontFamily: "Cash Sans"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
  text-28:
    fontFamily: "Cash Sans"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1
  text-29:
    fontFamily: "Arial"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
  text-30:
    fontFamily: "Arial"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
  text-31:
    fontFamily: "Cash Sans"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1
  text-32:
    fontFamily: "Cash Sans"
    fontSize: "12px"
    fontWeight: 400
  text-33:
    fontFamily: "Arial"
    fontSize: "6px"
    fontWeight: 400
    lineHeight: 1.2
spacing:
  base: "8px"
  xs: "1px"
  sm: "3px"
  md: "4.5px"
  lg: "5px"
  xl: "6px"
  xxl: "8px"
  xxxl: "10px"
  xxxxl: "11.2px"
rounded:
  sm: "1px"
  md: "2px"
  lg: "2.5px"
  xl: "3px"
  full: "9999px"
components:
  button-observed:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    rounded: "999px"
    padding: "0px 22.5714px"
---

# Design System

## Overview
Design tokens extracted from cash.app. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#0000EE): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Secondary** (#000000): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#FFFFFF): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#999999): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Text 1**: Cash Sans, 56px, regular
- **Text 2**: Cash Sans, 40px, regular
- **Text 3**: Cash Sans, 40px, regular
- **Text 4**: Cash Sans, 24px, regular
- **Text 5**: Cash Sans, 20.25px, regular
- **Text 6**: Cash Sans, 20.25px, medium

## Layout
Observed spacing scale: 8px spacing scale.
- **Spacing tokens**: base 8px, xs 1px, sm 3px, md 4.5px, lg 5px, xl 6px, xxl 8px, xxxl 10px, xxxxl 11.2px
- **Responsive breakpoints**: 391px, 400px, 425px, 426px, 500px, 530px

## Elevation & Depth
Observed box-shadow styles: rgb(153, 153, 153) 0px 2px 10px -3px; rgb(199, 197, 199) -3px -3px 5px -2px; rgb(199, 197, 199) 0px 0px 12px 2px

## Shapes
Observed rounded-corner tokens: sm 1px, md 2px, lg 2.5px, xl 3px, full 9999px.

## Components
- **Buttons**: Observed sample with radius 999px, background #FFFFFF, text #000000, padding 0px 22.5714px
