/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E31E24",
        "light-bg": "#F8FAFC",
        "dark-bg": "#0F172A",
      },
    },
  },
  plugins: [],
}