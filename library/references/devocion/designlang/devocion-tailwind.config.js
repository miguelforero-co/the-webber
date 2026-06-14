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
            DEFAULT: '#ffcf2b'
        },
        secondary: {
            '50': 'hsl(251, 82%, 97%)',
            '100': 'hsl(251, 82%, 94%)',
            '200': 'hsl(251, 82%, 86%)',
            '300': 'hsl(251, 82%, 76%)',
            '400': 'hsl(251, 82%, 64%)',
            '500': 'hsl(251, 82%, 50%)',
            '600': 'hsl(251, 82%, 40%)',
            '700': 'hsl(251, 82%, 32%)',
            '800': 'hsl(251, 82%, 24%)',
            '900': 'hsl(251, 82%, 16%)',
            '950': 'hsl(251, 82%, 10%)',
            DEFAULT: '#5433eb'
        },
        accent: {
            '50': 'hsl(0, 87%, 97%)',
            '100': 'hsl(0, 87%, 94%)',
            '200': 'hsl(0, 87%, 86%)',
            '300': 'hsl(0, 87%, 76%)',
            '400': 'hsl(0, 87%, 64%)',
            '500': 'hsl(0, 87%, 50%)',
            '600': 'hsl(0, 87%, 40%)',
            '700': 'hsl(0, 87%, 32%)',
            '800': 'hsl(0, 87%, 24%)',
            '900': 'hsl(0, 87%, 16%)',
            '950': 'hsl(0, 87%, 10%)',
            DEFAULT: '#fde3e3'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#999999',
        'neutral-300': '#666666',
        'neutral-400': '#2c2c2c',
        'neutral-500': '#e0e0e0',
        'neutral-600': '#f5f5f5',
        'neutral-700': '#252b39',
        'neutral-800': '#5a5a5a',
        'neutral-900': '#1a1a1a',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'ElementaPro',
            'sans-serif'
        ],
        heading: [
            'Courier New',
            'sans-serif'
        ],
        font2: [
            'LydiaBoldCondensed',
            'sans-serif'
        ],
        body: [
            'Source Sans Pro',
            'sans-serif'
        ],
        font5: [
            'Elementa',
            'sans-serif'
        ]
    },
    fontSize: {
        '14': [
            '14px',
            {
                lineHeight: '19.6px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '22.5px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '30px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '33px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '26.4px'
            }
        ],
        '28': [
            '28px',
            {
                lineHeight: '38.8px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '35.2px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '43.2px',
                letterSpacing: '0.5px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '44px'
            }
        ],
        '44': [
            '44px',
            {
                lineHeight: '44px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52.8px',
                letterSpacing: '0.5px'
            }
        ],
        '65.8286': [
            '65.8286px',
            {
                lineHeight: '75.7029px'
            }
        ],
        '22.4': [
            '22.4px',
            {
                lineHeight: '31.36px'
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
        '14': '28px',
        '20': '40px',
        '23': '46px',
        '30': '60px',
        '35': '70px',
        '40': '80px',
        '54': '108px',
        '62': '124px',
        '96': '192px',
        '119': '238px',
        '1px': '1px',
        '35px': '35px',
        '95px': '95px',
        '387px': '387px',
        '427px': '427px'
    },
    borderRadius: {
        xs: '1px',
        sm: '4px',
        md: '8px',
        full: '100px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.1) 0px 1px 6px 0px',
        xs: 'rgb(136, 136, 136) 0px 0px 1px 0px',
        lg: 'rgba(0, 0, 0, 0.15) 0px 4px 20px 0px',
        xl: 'rgba(0, 0, 0, 0.25) 0px 20px 60px 0px'
    },
    screens: {
        xs: '320px',
        sm: '531px',
        md: '769px',
        '901px': '901px',
        lg: '1025px',
        '1199px': '1199px',
        '1200px': '1200px',
        '1400px': '1400px'
    },
    transitionDuration: {
        '100': '0.1s',
        '125': '0.125s',
        '150': '0.15s',
        '200': '0.2s',
        '240': '0.24s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '680px'
    }
},
  },
};
