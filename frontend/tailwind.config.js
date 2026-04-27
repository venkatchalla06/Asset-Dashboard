/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': {
          900: '#0a1628',
          800: '#0f2137',
          700: '#132d4a',
          600: '#1a3a5c',
        },
        'teal': {
          400: '#00d4aa',
          500: '#00b894',
        },
        'amber': {
          400: '#f59e0b',
          500: '#d97706',
        }
      }
    },
  },
  plugins: [],
}