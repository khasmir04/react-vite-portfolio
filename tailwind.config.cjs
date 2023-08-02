/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      keyframes: {
        default_morph: {
          "0%": { "border-radius": "60% 40% 30% 70%/60% 30% 70% 40%" },
          "50%": { "border-radius": "30% 60% 70% 40%/50% 60% 30% 60%" },
          "100%": { "border-radius": "60% 40% 30% 70%/60% 30% 70% 40%" },
        },
      },
      animation: {
        image_morph: "default_morph 8s ease-in-out infinite",
      },
      fontFamily: {
        league: ['League Spartan', 'sans-serif'],
      },
    },
    colors: {
      secondary: '#EB8258',
      'mine-shaft': {
        DEFAULT: '#242424',
        50: '#808080',
        100: '#767676',
        200: '#616161',
        300: '#4D4D4D',
        400: '#383838',
        500: '#242424',
        600: '#080808',
        700: '#000000',
        800: '#000000',
        900: '#000000',
        950: '#000000'
      },
      sienna: {
        '50': '#fdf5ef',
        '100': '#fbe6d9',
        '200': '#f6cbb2',
        '300': '#f1a780',
        '400': '#eb8258',
        '500': '#e4592b',
        '600': '#d64020',
        '700': '#b22f1c',
        '800': '#8e281e',
        '900': '#72241c',
        '950': '#3e0f0c',
      },
    }
  },
  plugins: [],
}
