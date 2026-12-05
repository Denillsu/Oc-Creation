/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        studio: {
          950: '#09080f',
          900: '#12101d',
          850: '#181528',
          800: '#211d36',
          700: '#322c52',
          border: 'rgba(160, 120, 255, 0.15)',
          glow: 'rgba(160, 120, 255, 0.4)'
        },
        forge: {
          violet: '#a078ff',
          pink: '#ff6eb4',
          gold: '#ffd700',
          teal: '#3ff2c8',
          blue: '#5b9dff',
          orange: '#ff9f43'
        }
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        ui: ['Inter', 'sans-serif'],
        editorial: ['Playfair Display', 'serif']
      }
    },
  },
  plugins: [],
}
