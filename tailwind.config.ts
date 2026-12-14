import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        script: ["var(--font-caveat)", "cursive"],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        "surface-hover": "var(--bg-surface-hover)",
        ink: "var(--text-primary)",
        muted: "var(--text-muted)",
        accent: "var(--accent-primary)",
        "accent-deep": "var(--accent-deep)",
        highlight: "var(--accent-highlight)",
        hairline: "var(--border-hairline)",
      },
    },
  },
  plugins: [],
};

export default config;
