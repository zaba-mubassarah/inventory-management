/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3A57E8",
        text: "#111827",
        background: "#FFFFFF"
      }
    },
  },
  plugins: [],
};
