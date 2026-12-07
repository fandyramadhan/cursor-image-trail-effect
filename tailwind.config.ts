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
        lime: "#90F569",
        ink: "#0A0A0A",
        mist: "#F4FDEF",
        sun: "#FFE45C",
        lilac: "#D9CCFF",
        peach: "#FFC7A6",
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
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.8)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "spin-slow": "spinSlow 12s linear infinite",
        draw: "draw 1.5s ease-in-out both",
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee 32s linear infinite reverse",
        "pulse-soft": "pulseSoft 2.4s ease-in-out infinite",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
