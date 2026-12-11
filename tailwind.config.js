/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#100E12",
        surface: "#17141B",
        surfaceElevated: "#1E1A24",
        champagne: "#E2B887",
        amberWarm: "#D4A373",
        ivory: "#F8F6F2",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
