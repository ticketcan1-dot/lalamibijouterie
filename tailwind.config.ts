import type { Config } from "tailwindcss";

// Palette Lalami : bleu nuit profond + or du logo, ivoire chaud. Les noms (bordeaux, or…) sont conservés
// pour ne pas toucher aux composants : « bordeaux » = bleu nuit.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem", xl: "3rem" },
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        // « bordeaux » = bleu nuit (textes, fonds sombres, boutons)
        bordeaux: {
          50: "#F3F5F9",
          100: "#E6EAF1",
          200: "#CBD2DF",
          300: "#A3AEC3",
          400: "#73819C",
          500: "#4B5874",
          600: "#343F58",
          700: "#252F47",
          800: "#1A2338",
          900: "#121A2B",
          950: "#0B1120",
        },
        // « or » = or du logo Lalami
        or: {
          50: "#FCF8EF",
          100: "#F7EDD6",
          200: "#EFDCAF",
          300: "#E3C480",
          400: "#D7AC5A",
          500: "#C4933A",
          600: "#A67A2E",
          700: "#866227",
          800: "#654A21",
          900: "#44321A",
        },
        ivoire: "#FDFBF6",
        champagne: "#F7F1E6",
        sable: "#EADFCB",
        encre: "#121A2B",
        taupe: "#6B6558",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: {
        luxe: "0.25em",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "ken-burns": {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        // Petite vibration périodique pour attirer l'attention (bouton Commander)
        attention: {
          "0%, 78%, 100%": { transform: "translateX(0) rotate(0)" },
          "80%": { transform: "translateX(-4px) rotate(-1deg)" },
          "83%": { transform: "translateX(4px) rotate(1deg)" },
          "86%": { transform: "translateX(-3px) rotate(-0.5deg)" },
          "89%": { transform: "translateX(3px) rotate(0.5deg)" },
          "92%": { transform: "translateX(-1px)" },
        },
      },
      animation: {
        "ken-burns": "ken-burns 7s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 1.6s linear infinite",
        marquee: "marquee 40s linear infinite",
        attention: "attention 3.5s ease-in-out 1.5s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
