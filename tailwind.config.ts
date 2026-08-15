import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0E1210",
          50: "#F4F6F5",
          100: "#E4E8E6",
          200: "#C5CDC9",
          300: "#9AA8A1",
          400: "#6B7A72",
          500: "#4A5851",
          600: "#2F3B35",
          700: "#1C2521",
          800: "#0E1210",
          900: "#080A09",
        },
        signal: {
          DEFAULT: "#0066D6",
          50: "#E8F2FC",
          100: "#C8E0F8",
          200: "#8FC2F0",
          300: "#4D9FE3",
          400: "#18D7E8",
          500: "#0066D6",
          600: "#0052AD",
          700: "#003D82",
        },
        cobalt: {
          DEFAULT: "#0066D6",
          400: "#2B82E0",
          500: "#0066D6",
          600: "#0052AD",
        },
        cyan: {
          DEFAULT: "#18D7E8",
          400: "#18D7E8",
          500: "#18D7E8",
          600: "#12B8C7",
        },
        mist: {
          DEFAULT: "#D7DED9",
          50: "#F7F8F7",
          100: "#EEF1EF",
          200: "#D7DED9",
          300: "#B8C4BC",
        },
        // Legacy aliases so gradual migration doesn't break mid-edit
        navy: {
          DEFAULT: "#0E1210",
          50: "#F4F6F5",
          100: "#E4E8E6",
          200: "#C5CDC9",
          300: "#9AA8A1",
          400: "#6B7A72",
          500: "#4A5851",
          600: "#2F3B35",
          700: "#1C2521",
          800: "#0E1210",
          900: "#080A09",
        },
        steel: {
          DEFAULT: "#0066D6",
          50: "#E8F2FC",
          100: "#C8E0F8",
          200: "#8FC2F0",
          300: "#4D9FE3",
          400: "#18D7E8",
          500: "#0066D6",
          600: "#0052AD",
          700: "#003D82",
        },
        slate: {
          25: "#F7F8F7",
          50: "#EEF1EF",
          100: "#E4E8E6",
          200: "#D7DED9",
          300: "#B8C4BC",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      letterSpacing: {
        brand: "0.14em",
      },
      keyframes: {
        "slow-pan": {
          "0%": { transform: "scale(1.08) translate(0%, 0%)" },
          "100%": { transform: "scale(1.12) translate(-2%, 1%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "slow-pan": "slow-pan 28s ease-in-out infinite alternate",
        marquee: "marquee 36s linear infinite",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(0,102,214,0.32), transparent 55%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(24,215,232,0.16), transparent 50%)",
        grain:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
