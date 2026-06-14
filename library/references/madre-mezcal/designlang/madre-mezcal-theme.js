// React Theme — extracted from https://madremezcal.com
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '16': string;
    '24': string;
    '48': string;
    '64': string;
 *   };
 *   space: {
    '1': string;
    '16': string;
    '29': string;
    '40': string;
    '48': string;
    '68': string;
    '78': string;
    '97': string;
    '111': string;
    '124': string;
    '149': string;
    '173': string;
    '213': string;
    '224': string;
    '256': string;
    '304': string;
 *   };
 *   radii: {

 *   };
 *   shadows: {

 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "primary": "#f26c32",
    "secondary": "#b7412a",
    "accent": "#ebdec7",
    "background": "#b7412a",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#fcf0ed",
    "neutral200": "#66714d"
  },
  "fonts": {
    "body": "'Times', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "24": "24px",
    "48": "48px",
    "64": "64px"
  },
  "space": {
    "1": "1px",
    "16": "16px",
    "29": "29px",
    "40": "40px",
    "48": "48px",
    "68": "68px",
    "78": "78px",
    "97": "97px",
    "111": "111px",
    "124": "124px",
    "149": "149px",
    "173": "173px",
    "213": "213px",
    "224": "224px",
    "256": "256px",
    "304": "304px"
  },
  "radii": {},
  "shadows": {},
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "primary": {
      "main": "#f26c32",
      "light": "hsl(18, 88%, 72%)",
      "dark": "hsl(18, 88%, 42%)"
    },
    "secondary": {
      "main": "#b7412a",
      "light": "hsl(10, 63%, 59%)",
      "dark": "hsl(10, 63%, 29%)"
    },
    "background": {
      "default": "#b7412a",
      "paper": "#040503"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#f26c32"
    }
  },
  "typography": {
    "fontFamily": "'Highway Gothic', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "400",
      "lineHeight": "52px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "19px"
    },
    "body2": {
      "fontSize": "12px",
      "fontWeight": "400",
      "lineHeight": "16px"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
