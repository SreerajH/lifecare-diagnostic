import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E2A3B",
        "ink-soft": "#1C3D52",
        vital: "#1FB57A",
        paper: "#FCFDFD",
        mist: "#EEF4F4",
        slate: "#54636B",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(14,42,59,0.06), 0 12px 28px -18px rgba(14,42,59,0.35)",
        lift: "0 2px 0 0 rgba(31,181,122,0.18), 0 18px 36px -20px rgba(14,42,59,0.45)",
      },
      keyframes: {
        tick: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
