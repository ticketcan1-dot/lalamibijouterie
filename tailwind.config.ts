import type { Config } from "tailwindcss";

// Palette Lalami : ivoire, champagne et or du logo, textes brun chaud. Les noms (bordeaux, or…) sont conservés
// pour ne pas toucher aux composants : « bordeaux » = brun chaud.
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
        // « bordeaux » = brun chaud (textes, boutons, pied de page)
        bordeaux: {
          50: "#FAF6F1",
          100: "#F2EAE0",
          200: "#E3D4C2",
          300: "#CBB59C",
          400: "#A98E72",
          500: "#85694F",
          600: "#66503B",
          700: "#4E3C2C",
          800: "#3A2A1E",
          900: "#2E2117",
          950: "#1F160F",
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
        ivoire: "#FBF7F0",
        champagne: "#F1E7D8",
        sable: "#E6D9C5",
        encre: "#2E2117",
        taupe: "#7A6A5A",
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
