/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(240, 100%, 97%)',
            '100': 'hsl(240, 100%, 94%)',
            '200': 'hsl(240, 100%, 86%)',
            '300': 'hsl(240, 100%, 76%)',
            '400': 'hsl(240, 100%, 64%)',
            '500': 'hsl(240, 100%, 50%)',
            '600': 'hsl(240, 100%, 40%)',
            '700': 'hsl(240, 100%, 32%)',
            '800': 'hsl(240, 100%, 24%)',
            '900': 'hsl(240, 100%, 16%)',
            '950': 'hsl(240, 100%, 10%)',
            DEFAULT: '#0000ff'
        },
        'neutral-50': '#000000',
        'neutral-100': '#858585',
        'neutral-200': '#ffffff',
        'neutral-300': '#cacaca',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'GTStandard-M',
            'sans-serif'
        ],
        font2: [
            'GT-America-Condensed-Regular',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '11px',
                letterSpacing: '1.5px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '13.8px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '14.3px',
                letterSpacing: '1.95px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '2.1px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '18.4px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '30px',
                letterSpacing: '2.2px'
            }
        ]
    },
    spacing: {
        '20': '40px',
        '30': '60px',
        '35': '70px',
        '40': '80px',
        '58': '116px',
        '77': '154px',
        '145': '290px',
        '1px': '1px',
        '417px': '417px'
    },
    borderRadius: {
        full: '50px'
    },
    screens: {
        sm: '640px',
        lg: '1000px',
        xl: '1300px',
        '1370px': '1370px',
        '2000px': '2000px'
    },
    transitionDuration: {
        '125': '0.125s',
        '250': '0.25s',
        '300': '0.3s',
        '500': '0.5s',
        '62.5': '0.0625s'
    },
    transitionTimingFunction: {
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: 'calc(100% - 140px)'
    }
},
  },
};
