import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#050b1a", panel: "#0a142b", line: "#1a2a4d", mut: "#8b99b8", glow: "#6f95ff" },
      fontFamily: { sans: ["var(--font-vaz)", "var(--font-inter)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;