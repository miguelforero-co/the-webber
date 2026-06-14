/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(29, 76%, 97%)',
            '100': 'hsl(29, 76%, 94%)',
            '200': 'hsl(29, 76%, 86%)',
            '300': 'hsl(29, 76%, 76%)',
            '400': 'hsl(29, 76%, 64%)',
            '500': 'hsl(29, 76%, 50%)',
            '600': 'hsl(29, 76%, 40%)',
            '700': 'hsl(29, 76%, 32%)',
            '800': 'hsl(29, 76%, 24%)',
            '900': 'hsl(29, 76%, 16%)',
            '950': 'hsl(29, 76%, 10%)',
            DEFAULT: '#241405'
        },
        secondary: {
            '50': 'hsl(38, 93%, 97%)',
            '100': 'hsl(38, 93%, 94%)',
            '200': 'hsl(38, 93%, 86%)',
            '300': 'hsl(38, 93%, 76%)',
            '400': 'hsl(38, 93%, 64%)',
            '500': 'hsl(38, 93%, 50%)',
            '600': 'hsl(38, 93%, 40%)',
            '700': 'hsl(38, 93%, 32%)',
            '800': 'hsl(38, 93%, 24%)',
            '900': 'hsl(38, 93%, 16%)',
            '950': 'hsl(38, 93%, 10%)',
            DEFAULT: '#a76c06'
        },
        accent: {
            '50': 'hsl(34, 72%, 97%)',
            '100': 'hsl(34, 72%, 94%)',
            '200': 'hsl(34, 72%, 86%)',
            '300': 'hsl(34, 72%, 76%)',
            '400': 'hsl(34, 72%, 64%)',
            '500': 'hsl(34, 72%, 50%)',
            '600': 'hsl(34, 72%, 40%)',
            '700': 'hsl(34, 72%, 32%)',
            '800': 'hsl(34, 72%, 24%)',
            '900': 'hsl(34, 72%, 16%)',
            '950': 'hsl(34, 72%, 10%)',
            DEFAULT: '#c78020'
        },
        'neutral-50': '#dbd8d3',
        'neutral-100': '#707070',
        'neutral-200': '#1e1e1e',
        'neutral-300': '#333333',
        'neutral-400': '#e5e5e5',
        'neutral-500': '#efefef',
        'neutral-600': '#cccccc',
        'neutral-700': '#999999',
        'neutral-800': '#666666',
        'neutral-900': '#a7a19b',
        background: '#fcfaf2',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Instrument Sans',
            'sans-serif'
        ],
        heading: [
            'neue-haas-unica',
            'sans-serif'
        ],
        body: [
            'GTStandard-M',
            'sans-serif'
        ],
        font3: [
            'Canela Deck',
            'sans-serif'
        ]
    },
    fontSize: {
        '20': [
            '20px',
            {
                lineHeight: '28px',
                letterSpacing: '0.70007px'
            }
        ],
        '21': [
            '21px',
            {
                lineHeight: '21px',
                letterSpacing: '0.280028px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '22px',
                letterSpacing: '0.280028px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '30px',
                letterSpacing: '0.60006px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '42px',
                letterSpacing: '0.56px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '40px',
                letterSpacing: '2.0002px'
            }
        ],
        '34': [
            '34px',
            {
                lineHeight: '37.4px',
                letterSpacing: '2.04px'
            }
        ],
        '100': [
            '100px',
            {
                lineHeight: '114px',
                letterSpacing: '2.0002px'
            }
        ],
        '74.6624': [
            '74.6624px',
            {
                lineHeight: '85.1151px',
                letterSpacing: '0.746624px'
            }
        ],
        '35.5584': [
            '35.5584px',
            {
                lineHeight: '40.5366px',
                letterSpacing: '0.711168px'
            }
        ],
        '28.8': [
            '28.8px',
            {
                lineHeight: '31.68px',
                letterSpacing: '0.56px'
            }
        ],
        '24.0024': [
            '24.0024px',
            {
                lineHeight: '40.8041px',
                letterSpacing: '0.56px'
            }
        ],
        '22.5': [
            '22.5px',
            {
                lineHeight: '22.5px',
                letterSpacing: '3.06px'
            }
        ],
        '20.002': [
            '20.002px',
            {
                lineHeight: '26.0026px',
                letterSpacing: '0.40004px'
            }
        ],
        '19.25': [
            '19.25px',
            {
                lineHeight: '21.175px',
                letterSpacing: '1.155px'
            }
        ]
    },
    spacing: {
        '0': '0px',
        '1': '40px',
        '2': '48px',
        '3': '55px',
        '4': '58px',
        '5': '63px',
        '6': '80px',
        '7': '86px',
        '8': '90px',
        '9': '100px',
        '10': '111px',
        '11': '115px',
        '12': '120px',
        '13': '125px',
        '14': '203px',
        '15': '210px',
        '16': '263px'
    },
    borderRadius: {
        md: '6px',
        lg: '12px',
        full: '100px'
    },
    boxShadow: {
        lg: 'rgba(0, 0, 0, 0.08) 0px 16px 16px 0px',
        xl: 'rgba(0, 0, 0, 0.08) -20px 0px 60px 0px'
    },
    screens: {
        sm: '481px',
        md: '768px',
        '843px': '843px',
        '844px': '844px',
        lg: '1001px',
        '1100px': '1100px',
        '1101px': '1101px',
        '1180px': '1180px',
        '1199px': '1199px',
        '1200px': '1200px',
        '1201px': '1201px',
        xl: '1301px',
        '1441px': '1441px',
        '2xl': '1600px',
        '1601px': '1601px',
        '1650px': '1650px',
        '1700px': '1700px'
    },
    transitionDuration: {
        '100': '0.1s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        default: 'ease',
        linear: 'linear',
        custom: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
