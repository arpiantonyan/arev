/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EB',
        forest: '#293E35',
        pine: '#1C2C26',
        terra: '#B65F46',
        gold: '#C3A36D',
        charcoal: '#252824',
        stone: '#D8D2C5',
        mist: '#E7E1D6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Outfit', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.18em',
      },
      maxWidth: {
        page: '1180px',
      },
    },
  },
  plugins: [],
}
