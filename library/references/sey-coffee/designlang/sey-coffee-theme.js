// React Theme — extracted from https://www.seycoffee.com
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '22': string;
 *   };
 *   space: {
    '1': string;
    '40': string;
    '60': string;
    '70': string;
    '80': string;
    '116': string;
    '154': string;
    '290': string;
    '417': string;
 *   };
 *   radii: {
    full: string;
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
    "primary": "#0000ff",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#858585",
    "neutral200": "#ffffff",
    "neutral300": "#cacaca"
  },
  "fonts": {
    "body": "'GTStandard-M', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "22": "22px"
  },
  "space": {
    "1": "1px",
    "40": "40px",
    "60": "60px",
    "70": "70px",
    "80": "80px",
    "116": "116px",
    "154": "154px",
    "290": "290px",
    "417": "417px"
  },
  "radii": {
    "full": "50px"
  },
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
      "main": "#0000ff",
      "light": "hsl(240, 100%, 65%)",
      "dark": "hsl(240, 100%, 35%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#858585"
    }
  },
  "typography": {
    "fontFamily": "'Times', sans-serif",
    "h3": {
      "fontSize": "22px",
      "fontWeight": "400",
      "lineHeight": "30px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "18.4px"
    },
    "body2": {
      "fontSize": "10px",
      "fontWeight": "400",
      "lineHeight": "11px"
    }
  },
  "shape": {
    "borderRadius": 50
  },
  "shadows": []
};

export default theme;
