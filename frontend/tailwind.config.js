/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2C1F3E', // Deep Plum
          dark: '#1A1226',
        },
        accent: {
          DEFAULT: '#B8972A', // Gold
          gold: '#D4AF37',
        },
        light: '#F9F7F4', // Ivory
        surface: '#F0EDE6', // Card Background
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
