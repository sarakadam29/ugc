import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: "#F47C7C",
        coralDeep: "#E25E61",
        coralSoft: "#FFE8E8",
        sky: "#7AA9F4",
        skyDeep: "#4A80DF",
        skySoft: "#DFECFF",
        // Semantic tokens mapped to the new Coral + Sky + Charcoal Cream palette
        babyPink: "#FFE8E8",
        pastelPink: "#F9B8B8",
        blushPink: "#F47C7C",
        softLavender: "#DFECFF",
        cream: "#FFF8F2",
        ink: "#2F2B2E",
        mutedInk: "#5C5256",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Impact", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 36px -18px rgba(47, 43, 46, 0.16)",
        blush: "0 20px 48px -20px rgba(244, 124, 124, 0.35)",
        sticker: "4px 4px 0px #2F2B2E",
        phone: "0 34px 72px -20px rgba(47, 43, 46, 0.38)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        sparklePulse: {
          "0%, 100%": { opacity: "0.85", transform: "scale(0.95)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "sparkle-pulse": "sparklePulse 3.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
