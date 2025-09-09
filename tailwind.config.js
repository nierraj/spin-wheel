/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'al-ansari': {
          primary: '#1B365D',
          secondary: '#F4A261',
          accent: '#E76F51'
        }
      }
    },
  },
  plugins: [],
}