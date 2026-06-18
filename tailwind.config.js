/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5F1D21",
        secondary: "#8B5759",
        softBg: "#E5D3C9",
        lightBg: "#E9E8E6",
      },
    },
  },
  plugins: [],
};
