// React Theme — extracted from https://brightland.co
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
 *   };
 *   fonts: {
    body: string;
    heading: string;
 *   };
 *   fontSizes: {
    '16': string;
    '17': string;
    '18': string;
    '20': string;
    '22': string;
    '24': string;
    '25': string;
    '30': string;
    '32': string;
    '38': string;
    '40': string;
    '50': string;
 *   };
 *   space: {
    '1': string;
    '24': string;
    '28': string;
    '40': string;
    '45': string;
    '48': string;
    '60': string;
    '65': string;
    '96': string;
    '449': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    md: string;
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
    "primary": "#f6be00",
    "secondary": "#0061a0",
    "accent": "#0048ff",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#1b1b1b",
    "neutral100": "#000000",
    "neutral200": "#ffffff",
    "neutral300": "#dddddd",
    "neutral400": "#f2f2f2",
    "neutral500": "#34394d",
    "neutral600": "#cacaca"
  },
  "fonts": {
    "body": "'Arial', sans-serif",
    "heading": "'Advercase', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "25": "25px",
    "30": "30px",
    "32": "32px",
    "38": "38px",
    "40": "40px",
    "50": "50px"
  },
  "space": {
    "1": "1px",
    "24": "24px",
    "28": "28px",
    "40": "40px",
    "45": "45px",
    "48": "48px",
    "60": "60px",
    "65": "65px",
    "96": "96px",
    "449": "449px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "xl": "18px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px",
    "md": "rgba(66, 73, 96, 0.4) 0px 0px 15px 0px",
    "xl": "rgba(0, 0, 0, 0.4) 0px 9999px 0px 9999px"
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
      "main": "#f6be00",
      "light": "hsl(46, 100%, 63%)",
      "dark": "hsl(46, 100%, 33%)"
    },
    "secondary": {
      "main": "#0061a0",
      "light": "hsl(204, 100%, 46%)",
      "dark": "hsl(204, 100%, 16%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#f2f2f2"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#1b1b1b"
    }
  },
  "typography": {
    "fontFamily": "'Times', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "700",
      "lineHeight": "normal",
      "fontFamily": "'Advercase', sans-serif"
    },
    "h2": {
      "fontSize": "25px",
      "fontWeight": "400",
      "lineHeight": "37.5px",
      "fontFamily": "'Advercase', sans-serif"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px",
    "rgba(66, 73, 96, 0.4) 0px 0px 15px 0px",
    "rgba(0, 0, 0, 0.4) 0px 9999px 0px 9999px"
  ]
};

export default theme;
