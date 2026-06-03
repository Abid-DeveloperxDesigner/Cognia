import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        sea: "#0f766e",
        coral: "#f97363",
        sun: "#f7c948"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(15, 118, 110, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
