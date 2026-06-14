// React Theme — extracted from https://www.devocion.com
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
 *   };
 *   fontSizes: {
    '18': string;
    '20': string;
    '22': string;
    '24': string;
    '28': string;
    '32': string;
    '36': string;
    '40': string;
    '44': string;
    '48': string;
    '65.8286': string;
    '22.4': string;
 *   };
 *   space: {
    '1': string;
    '28': string;
    '35': string;
    '40': string;
    '46': string;
    '60': string;
    '70': string;
    '80': string;
    '95': string;
    '108': string;
    '124': string;
    '192': string;
    '238': string;
    '387': string;
    '427': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    md: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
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
    "primary": "#ffcf2b",
    "secondary": "#5433eb",
    "accent": "#fde3e3",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#999999",
    "neutral300": "#666666",
    "neutral400": "#2c2c2c",
    "neutral500": "#e0e0e0",
    "neutral600": "#f5f5f5",
    "neutral700": "#252b39",
    "neutral800": "#5a5a5a",
    "neutral900": "#1a1a1a"
  },
  "fonts": {
    "body": "'Source Sans Pro', sans-serif"
  },
  "fontSizes": {
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "28": "28px",
    "32": "32px",
    "36": "36px",
    "40": "40px",
    "44": "44px",
    "48": "48px",
    "65.8286": "65.8286px",
    "22.4": "22.4px"
  },
  "space": {
    "1": "1px",
    "28": "28px",
    "35": "35px",
    "40": "40px",
    "46": "46px",
    "60": "60px",
    "70": "70px",
    "80": "80px",
    "95": "95px",
    "108": "108px",
    "124": "124px",
    "192": "192px",
    "238": "238px",
    "387": "387px",
    "427": "427px"
  },
  "radii": {
    "xs": "1px",
    "sm": "4px",
    "md": "8px",
    "full": "100px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.1) 0px 1px 6px 0px",
    "xs": "rgb(136, 136, 136) 0px 0px 1px 0px",
    "lg": "rgba(0, 0, 0, 0.15) 0px 4px 20px 0px",
    "xl": "rgba(0, 0, 0, 0.25) 0px 20px 60px 0px"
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
      "main": "#ffcf2b",
      "light": "hsl(46, 100%, 73%)",
      "dark": "hsl(46, 100%, 43%)"
    },
    "secondary": {
      "main": "#5433eb",
      "light": "hsl(251, 82%, 71%)",
      "dark": "hsl(251, 82%, 41%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#000000"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffcf2b"
    }
  },
  "typography": {
    "fontFamily": "'Times', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "35.2px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgb(239, 239, 239) 0px 0px 0px 1px inset",
    "rgb(255, 207, 43) 0px 0px 0px 0px inset",
    "rgb(255, 207, 43) 0px 0px 0px 1px inset",
    "rgb(0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.87 0 0) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
    "rgb(0, 0, 0) 0px 1px 0px 0px"
  ]
};

export default theme;
