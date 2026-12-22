/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: "#0B132B",
          navy: "#1C2541",
          steel: "#3A506B",
          teal: "#5BC0BE",
          tealLight: "#87D6D4",
          tealDeep: "#246E6C",
          tealSoft: "#E6F5F5",
          ink: "#0B132B",
        },
        primary: {
          DEFAULT: "#1C2541",
          dark: "#0B132B",
          accent: "#5BC0BE",
        },
        secondary: "#3A506B",
        accent: "#5BC0BE",
        ink: {
          DEFAULT: "#0B132B",
          muted: "#3A506B",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          mist: "#F2F8F9",
          slate: "#EBF1F6",
          teal: "#E6F5F5",
        },
      },
      fontFamily: {
        sans: ["Manrope Variable", "system-ui", "-apple-system", "sans-serif"],
        display: ["Outfit Variable", "Manrope Variable", "system-ui", "sans-serif"],
        serif: ['"Playfair Display Variable"', "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(11, 19, 43, 0.07)",
      },
    },
  },
  plugins: [],
};
