import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        deck: {
          DEFAULT: "#08090D",
          surface: "#0D0F14",
          border: "rgba(255,255,255,0.08)",
        },
        accent: {
          indigo: "#818CF8",
          blue: "#60A5FA",
          rose: "#FB7185",
          violet: "#A78BFA",
          teal: "#2DD4BF",
          amber: "#FBBF24",
          pink: "#F472B6",
          orange: "#FB923C",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      animation: {
        "orb-drift-1": "orb-drift-1 20s ease-in-out infinite",
        "orb-drift-2": "orb-drift-2 25s ease-in-out infinite",
        "orb-drift-3": "orb-drift-3 18s ease-in-out infinite",
        "grid-pulse": "grid-pulse 8s ease-in-out infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        "orb-drift-1": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(60px, -40px) scale(1.1)" },
          "66%": { transform: "translate(-30px, 30px) scale(0.95)" },
        },
        "orb-drift-2": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-50px, 50px) scale(1.15)" },
        },
        "orb-drift-3": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "40%": { transform: "translate(40px, 60px) scale(1.05)" },
          "80%": { transform: "translate(-60px, -20px) scale(0.9)" },
        },
        "grid-pulse": {
          "0%, 100%": { opacity: "0.03" },
          "50%": { opacity: "0.06" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
