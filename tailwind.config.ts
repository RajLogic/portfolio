import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        border: "var(--border)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        tertiary: "var(--tertiary)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "fire-gradient": "linear-gradient(to right, #EA580C, #F7931A)",
        "gold-gradient": "linear-gradient(to right, #F7931A, #FFD600)",
        "radial-glow": "radial-gradient(circle at center, rgba(247,147,26,0.18), transparent 70%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        "glow-sm": "0 0 20px -4px rgba(247,147,26,0.35)",
        "glow-md": "0 0 40px -8px rgba(247,147,26,0.45)",
        "glow-lg": "0 0 80px -12px rgba(247,147,26,0.5)",
        "glow-gold": "0 0 40px -8px rgba(255,214,0,0.4)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-border": {
          "0%, 100%": { borderColor: "rgba(247,147,26,0.3)" },
          "50%": { borderColor: "rgba(247,147,26,0.7)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "pulse-border": "pulse-border 3s ease-in-out infinite",
      },
      maxWidth: {
        "7xl": "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
