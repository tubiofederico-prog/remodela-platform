/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1F2937',
        secondary: '#F3F4F6',
        accent: '#3B82F6',
        gold: '#D4AF37',
        sand: '#E8DCC4'
      }
    },
  },
  plugins: [],
}
