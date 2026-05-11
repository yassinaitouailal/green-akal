import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Earthy Moroccan eco-lodge palette
        cream: {
          50: "#FBF8F1",
          100: "#F5F0E4",
          200: "#EFE7D2",
          300: "#E5D9BC",
        },
        olive: {
          50: "#EEEFE5",
          100: "#D8DAC1",
          200: "#B5BA94",
          300: "#929B6E",
          400: "#73804E",
          500: "#5C6B3D",
          600: "#475431",
          700: "#363F26",
          800: "#252B1A",
        },
        terracotta: {
          50: "#FBEFE7",
          100: "#F2D6C2",
          200: "#E3AC8A",
          300: "#D08762",
          400: "#C06A45",
          500: "#A85432",
          600: "#874128",
          700: "#62301E",
        },
        clay: {
          200: "#C9A88A",
          400: "#8B6F4E",
          600: "#5E4A33",
          800: "#382B1F",
        },
        ink: {
          900: "#1B1A14",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: {
        wider2: "0.18em",
        widest2: "0.32em",
      },
      backgroundImage: {
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.18 0 0 0 0 0.16 0 0 0 0 0.12 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        "earth-fade":
          "linear-gradient(180deg, #FBF8F1 0%, #F5F0E4 60%, #EFE7D2 100%)",
        "ember-fade":
          "linear-gradient(180deg, rgba(27,26,20,0.0) 0%, rgba(27,26,20,0.55) 60%, rgba(27,26,20,0.9) 100%)",
      },
      keyframes: {
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        leafSway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        floatY: "floatY 7s ease-in-out infinite",
        shimmer: "shimmer 3.2s linear infinite",
        leafSway: "leafSway 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
