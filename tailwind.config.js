/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        card: "rgba(24, 24, 27, 0.65)",
        emeraldAccent: "#10b981",
      },
    },
  },
  plugins: [],
}