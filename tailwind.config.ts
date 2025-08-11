import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#2563EB", // Blue-600
          foreground: "#ffffff",
        },
        background: "#ffffff",
        foreground: "#1f2937", // Gray-800
      },
    },
  },
  plugins: [],
} satisfies Config;
