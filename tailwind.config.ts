import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070d",
        cobalt: "#2563eb",
        cyanblue: "#38bdf8"
      },
      boxShadow: {
        glow: "0 0 60px rgba(37, 99, 235, 0.28)"
      },
      backgroundImage: {
        "grid-blue":
          "linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
