/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./App.jsx",
    "./main.jsx",
    "./components/**/*.{js,jsx}",
    "./pages/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#047857",
          "primary-hover": "#065F46",
          secondary: "#0F766E",
          "secondary-hover": "#115E59",
          bg: "#F8FAF9",
          surface: "#FFFFFF",
          text: "#1E293B",
          muted: "#64748B",
          accent: "#D1FAE5",
          "accent-text": "#065F46",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    logs: false,
    themes: [
      {
        sahayak: {
          primary: "#047857",
          "primary-content": "#FFFFFF",
          secondary: "#0F766E",
          "secondary-content": "#FFFFFF",
          accent: "#D1FAE5",
          "accent-content": "#065F46",
          neutral: "#1E293B",
          "neutral-content": "#F8FAF9",
          "base-100": "#FFFFFF",
          "base-200": "#F8FAF9",
          "base-300": "#E2E8F0",
          "base-content": "#1E293B",
          info: "#0F766E",
          success: "#047857",
          warning: "#B45309",
          error: "#B91C1C",
        },
      },
    ],
  },
};
