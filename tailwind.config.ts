import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        navy: "var(--navy)",
        burgundy: "var(--burgundy)",
        accent: "var(--accent)"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(17, 33, 62, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
