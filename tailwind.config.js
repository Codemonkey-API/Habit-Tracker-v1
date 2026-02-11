/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}'  // If you have src folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  darkMode: 'class',  // Or 'media' if preferred
};