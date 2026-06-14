/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(46, 100%, 97%)',
            '100': 'hsl(46, 100%, 94%)',
            '200': 'hsl(46, 100%, 86%)',
            '300': 'hsl(46, 100%, 76%)',
            '400': 'hsl(46, 100%, 64%)',
            '500': 'hsl(46, 100%, 50%)',
            '600': 'hsl(46, 100%, 40%)',
            '700': 'hsl(46, 100%, 32%)',
            '800': 'hsl(46, 100%, 24%)',
            '900': 'hsl(46, 100%, 16%)',
            '950': 'hsl(46, 100%, 10%)',
            DEFAULT: '#f6be00'
        },
        secondary: {
            '50': 'hsl(204, 100%, 97%)',
            '100': 'hsl(204, 100%, 94%)',
            '200': 'hsl(204, 100%, 86%)',
            '300': 'hsl(204, 100%, 76%)',
            '400': 'hsl(204, 100%, 64%)',
            '500': 'hsl(204, 100%, 50%)',
            '600': 'hsl(204, 100%, 40%)',
            '700': 'hsl(204, 100%, 32%)',
            '800': 'hsl(204, 100%, 24%)',
            '900': 'hsl(204, 100%, 16%)',
            '950': 'hsl(204, 100%, 10%)',
            DEFAULT: '#0061a0'
        },
        accent: {
            '50': 'hsl(223, 100%, 97%)',
            '100': 'hsl(223, 100%, 94%)',
            '200': 'hsl(223, 100%, 86%)',
            '300': 'hsl(223, 100%, 76%)',
            '400': 'hsl(223, 100%, 64%)',
            '500': 'hsl(223, 100%, 50%)',
            '600': 'hsl(223, 100%, 40%)',
            '700': 'hsl(223, 100%, 32%)',
            '800': 'hsl(223, 100%, 24%)',
            '900': 'hsl(223, 100%, 16%)',
            '950': 'hsl(223, 100%, 10%)',
            DEFAULT: '#0048ff'
        },
        'neutral-50': '#1b1b1b',
        'neutral-100': '#000000',
        'neutral-200': '#ffffff',
        'neutral-300': '#dddddd',
        'neutral-400': '#f2f2f2',
        'neutral-500': '#34394d',
        'neutral-600': '#cacaca',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'CircularXXWeb',
            'sans-serif'
        ],
        body: [
            'Arial',
            'sans-serif'
        ],
        heading: [
            'Advercase',
            'sans-serif'
        ]
    },
    fontSize: {
        '14': [
            '14px',
            {
                lineHeight: 'normal'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: 'normal'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '27.2px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '25.2px',
                letterSpacing: '-0.18px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '32px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '35.2px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '28.8px'
            }
        ],
        '25': [
            '25px',
            {
                lineHeight: '37.5px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: 'normal'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: 'normal'
            }
        ],
        '38': [
            '38px',
            {
                lineHeight: '49.4px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: 'normal'
            }
        ],
        '50': [
            '50px',
            {
                lineHeight: '65px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '6': '24px',
        '7': '28px',
        '10': '40px',
        '12': '48px',
        '15': '60px',
        '24': '96px',
        '1px': '1px',
        '45px': '45px',
        '65px': '65px',
        '449px': '449px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        xl: '18px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px',
        md: 'rgba(66, 73, 96, 0.4) 0px 0px 15px 0px',
        xl: 'rgba(0, 0, 0, 0.4) 0px 9999px 0px 9999px'
    },
    screens: {
        sm: '700px',
        md: '800px',
        lg: '1024px',
        '1150px': '1150px',
        '1180px': '1180px',
        '1400px': '1400px',
        '2xl': '1600px',
        '1800px': '1800px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s'
    },
    transitionTimingFunction: {
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: 'max-content'
    }
},
  },
};
