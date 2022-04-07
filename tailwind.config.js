module.exports = {
  purge: { content: ['./public/**/*.html', './src/**/*.vue'] },
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        rBlue: '#052CC0',
        rDarkBlue: '#003057',
        rBlack: '#003057',
        rGreen: '#00C389',
        rGreenDark: '#00AB84',
        rGreenMuted: '#006647',
        rRed: '#EF4136',
        rRedMuted: '#AF190E',
        rOffwhite: '#F8F8FD',
        rGrayLightest: '#F7F7FD',
        rGrayLight: '#F2F2FC',
        rGray: '#DDE5ED',
        rGrayMed: '#4F758B',
        rGrayDark: '#7A99AC',
        rGrayDarker: '#4F758B',
        rGrayDarkest: '#425563',
        translucent: {
          black: 'rgba(0, 0, 0, 0.1)',
          gray: 'rgba(242, 242, 252, 0.3)'
        }
      },
      spacing: {
        24: '6rem'
      },
      borderColor: theme => ({
        ...theme('colors'),
        DEFAULT: theme('colors.rGray', 'currentColor')
      }),
      width: {
        '1/24': '4.166666667%',
        '2/24': '8.333333333%',
        '3/24': '12.5%',
        '4/24': '16.6666666667%',
        '5/24': '20.8333333333%'
      }
    },
    fontFamily: {
      sans: ['IBM Plex Sans', 'sans-serif'],
      mono: ['IBM Plex Mono', 'ui-monospace', 'monospace']
    },
    gradientColorStops: theme => ({
      ...theme('colors'),
      blueMid: '#051EA9',
      blueEnd: '#060F8F'
    })
  },
  variants: {
    extend: {
      backgroundColor: ['active'],
      display: ['group-hover'],
      textColor: ['active'],
      visibility: ['group-hover']
    }
  },
  plugins: [
    require('@tailwindcss/forms')
  ]
}
