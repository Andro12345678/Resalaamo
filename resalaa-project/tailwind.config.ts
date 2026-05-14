import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        resalaa: {
          navy: "#071F4F",
          midnight: "#020817",
          red: "#E21B23",
          white: "#F8FAFC",
          glass: "rgba(255,255,255,0.06)"
        }
      },
      fontFamily: {
        arabic: ["var(--font-cairo)", "var(--font-alexandria)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(226, 27, 35, 0.35)",
        "navy-glow": "0 24px 80px rgba(2, 8, 23, 0.45)"
      },
      keyframes: {
        shine: {
          "0%": { transform: "translateX(120%) skewX(-16deg)" },
          "100%": { transform: "translateX(-160%) skewX(-16deg)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50%)" }
        }
      },
      animation: {
        shine: "shine 2.8s ease-in-out infinite",
        marquee: "marquee 36s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
