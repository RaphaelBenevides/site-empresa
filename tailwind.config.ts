import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        paper: "#FFFFFF",
        mist: "#F5F5F2",
        "mist-dark": "#EAE9E4",
        navy: {
          DEFAULT: "#0B2447",
          deep: "#071630",
          light: "#1B3A66",
          mist: "#EAEEF4",
        },
        gold: {
          DEFAULT: "#A1803F",
          deep: "#8A6C35",
          light: "#C4A264",
          mist: "#F6F1E7",
        },
        forest: {
          DEFAULT: "#29543A",
          deep: "#1E3F2C",
          light: "#3C7350",
          mist: "#EDF2EE",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.2em",
      },
      maxWidth: {
        content: "1440px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
