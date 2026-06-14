/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(18, 88%, 97%)',
            '100': 'hsl(18, 88%, 94%)',
            '200': 'hsl(18, 88%, 86%)',
            '300': 'hsl(18, 88%, 76%)',
            '400': 'hsl(18, 88%, 64%)',
            '500': 'hsl(18, 88%, 50%)',
            '600': 'hsl(18, 88%, 40%)',
            '700': 'hsl(18, 88%, 32%)',
            '800': 'hsl(18, 88%, 24%)',
            '900': 'hsl(18, 88%, 16%)',
            '950': 'hsl(18, 88%, 10%)',
            DEFAULT: '#f26c32'
        },
        secondary: {
            '50': 'hsl(10, 63%, 97%)',
            '100': 'hsl(10, 63%, 94%)',
            '200': 'hsl(10, 63%, 86%)',
            '300': 'hsl(10, 63%, 76%)',
            '400': 'hsl(10, 63%, 64%)',
            '500': 'hsl(10, 63%, 50%)',
            '600': 'hsl(10, 63%, 40%)',
            '700': 'hsl(10, 63%, 32%)',
            '800': 'hsl(10, 63%, 24%)',
            '900': 'hsl(10, 63%, 16%)',
            '950': 'hsl(10, 63%, 10%)',
            DEFAULT: '#b7412a'
        },
        accent: {
            '50': 'hsl(38, 47%, 97%)',
            '100': 'hsl(38, 47%, 94%)',
            '200': 'hsl(38, 47%, 86%)',
            '300': 'hsl(38, 47%, 76%)',
            '400': 'hsl(38, 47%, 64%)',
            '500': 'hsl(38, 47%, 50%)',
            '600': 'hsl(38, 47%, 40%)',
            '700': 'hsl(38, 47%, 32%)',
            '800': 'hsl(38, 47%, 24%)',
            '900': 'hsl(38, 47%, 16%)',
            '950': 'hsl(38, 47%, 10%)',
            DEFAULT: '#ebdec7'
        },
        'neutral-50': '#000000',
        'neutral-100': '#fcf0ed',
        'neutral-200': '#66714d',
        background: '#b7412a',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Times',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '16px',
                letterSpacing: '-0.24px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '18px',
                letterSpacing: '0.7px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '19px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.48px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52px',
                letterSpacing: '-0.96px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '60px',
                letterSpacing: '-1.28px'
            }
        ]
    },
    spacing: {
        '0': '1px',
        '1': '16px',
        '2': '29px',
        '3': '40px',
        '4': '48px',
        '5': '68px',
        '6': '78px',
        '7': '97px',
        '8': '111px',
        '9': '124px',
        '10': '149px',
        '11': '173px',
        '12': '213px',
        '13': '224px',
        '14': '256px',
        '15': '304px',
        '16': '320px'
    },
    screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        '2xl': '1536px'
    },
    transitionDuration: {
        '150': '0.15s',
        '300': '0.3s',
        '500': '0.5s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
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
