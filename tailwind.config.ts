import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#BEF9A7",
        forest: "#1F7000",
      },
      fontFamily: {
        oleo: ["var(--font-oleo)", "cursive"],
        nunito: ["var(--font-nunito)", "sans-serif"],
      },
      keyframes: {
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        draw: {
          from: { strokeDashoffset: "1" },
          to: { strokeDashoffset: "0" },
        },
      },
      animation: {
        "spin-slow": "spinSlow 12s linear infinite",
        draw: "draw 1.5s ease-in-out both",
      },
    },
  },
  plugins: [],
};

export default config;
