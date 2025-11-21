/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        handwritten: ['"Dancing Script"', "cursive"],
      },
      colors: {
        rosaSuave: "#fce7f3",
        rosaMedio: "#f9a8d4",
        rosaOscuro: "#ec4899",
      },
    },
  },
  plugins: [],
};