/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alter: {
          black: '#0A0A0A',
          dark: '#1A1A1A',
          gold: '#D4AF37',
          sapphire: '#1A2A4A',
          platinum: '#E8E8E8',
          emerald: '#00B894',
          ruby: '#E17055',
        }
      },
      fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xl: '20px',
      },
    },
  },
  plugins: [],
}