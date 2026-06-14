// React Theme — extracted from https://toakchocolate.com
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
    neutral300: string;
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
    heading: string;
 *   };
 *   fontSizes: {
    '21': string;
    '22': string;
    '24': string;
    '30': string;
    '32': string;
    '34': string;
    '100': string;
    '74.6624': string;
    '35.5584': string;
    '28.8': string;
    '24.0024': string;
    '22.5': string;
 *   };
 *   space: {
    '0': string;
    '40': string;
    '48': string;
    '55': string;
    '58': string;
    '63': string;
    '80': string;
    '86': string;
    '90': string;
    '100': string;
    '111': string;
    '115': string;
    '120': string;
    '125': string;
    '203': string;
    '210': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
    full: string;
 *   };
 *   shadows: {
    lg: string;
    xl: string;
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
    "primary": "#241405",
    "secondary": "#a76c06",
    "accent": "#c78020",
    "background": "#fcfaf2",
    "foreground": "#000000",
    "neutral50": "#dbd8d3",
    "neutral100": "#707070",
    "neutral200": "#1e1e1e",
    "neutral300": "#333333",
    "neutral400": "#e5e5e5",
    "neutral500": "#efefef",
    "neutral600": "#cccccc",
    "neutral700": "#999999",
    "neutral800": "#666666",
    "neutral900": "#a7a19b"
  },
  "fonts": {
    "body": "'GTStandard-M', sans-serif",
    "heading": "'neue-haas-unica', sans-serif"
  },
  "fontSizes": {
    "21": "21px",
    "22": "22px",
    "24": "24px",
    "30": "30px",
    "32": "32px",
    "34": "34px",
    "100": "100px",
    "74.6624": "74.6624px",
    "35.5584": "35.5584px",
    "28.8": "28.8px",
    "24.0024": "24.0024px",
    "22.5": "22.5px"
  },
  "space": {
    "0": "0px",
    "40": "40px",
    "48": "48px",
    "55": "55px",
    "58": "58px",
    "63": "63px",
    "80": "80px",
    "86": "86px",
    "90": "90px",
    "100": "100px",
    "111": "111px",
    "115": "115px",
    "120": "120px",
    "125": "125px",
    "203": "203px",
    "210": "210px"
  },
  "radii": {
    "md": "6px",
    "lg": "12px",
    "full": "100px"
  },
  "shadows": {
    "lg": "rgba(0, 0, 0, 0.08) 0px 16px 16px 0px",
    "xl": "rgba(0, 0, 0, 0.08) -20px 0px 60px 0px"
  },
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
      "main": "#241405",
      "light": "hsl(29, 76%, 23%)",
      "dark": "hsl(29, 76%, 10%)"
    },
    "secondary": {
      "main": "#a76c06",
      "light": "hsl(38, 93%, 49%)",
      "dark": "hsl(38, 93%, 19%)"
    },
    "background": {
      "default": "#fcfaf2",
      "paper": "#241405"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#241405"
    }
  },
  "typography": {
    "fontFamily": "'Times', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "300",
      "lineHeight": "40px",
      "fontFamily": "'neue-haas-unica', sans-serif"
    },
    "h2": {
      "fontSize": "30px",
      "fontWeight": "700",
      "lineHeight": "42px",
      "fontFamily": "'neue-haas-unica', sans-serif"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0.08) 0px 16px 16px 0px",
    "rgba(0, 0, 0, 0.14) 0px 4px 56px 0px",
    "rgba(0, 0, 0, 0.08) -20px 0px 60px 0px"
  ]
};

export default theme;
