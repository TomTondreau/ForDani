/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#355070',
        'secondary': '#6d597a',
        'accent': '#b56576',
        'danger': '#e56b6f',
        'warning': '#eaac8b',
      },
    },
  },
  plugins: [],
}