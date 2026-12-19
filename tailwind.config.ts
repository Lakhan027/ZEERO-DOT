import type { Config } from "tailwindcss";

/**
 * ============================================================
 *  ZERO DOT Tech THEME: "Fresh Teal"
 *  Change the colours here to re-theme the whole website.
 *   brand  = main colour (header, hero, dark sections, buttons)
 *   accent = highlight colour (main buttons, badges, icons)
 *  Use in components as e.g. `bg-brand`, `text-accent-text`, `bg-accent-soft`.
 * ============================================================
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0E5E5E", // teal
          light: "#146A6A", // chips/cards on teal backgrounds (white text only)
          dark: "#0A3D3D", // footer
        },
        accent: {
          DEFAULT: "#FF7A59", // coral (buttons, badges; use dark text on it)
          hover: "#FF9478",
          text: "#B93815", // coral that is readable on white
          light: "#FFB8A1", // coral that is readable on teal
          soft: "#FFEDE6", // pale coral background
        },
        mint: "#E6F4F1",
        ground: "#F4FAF9", // page background
        ink: { DEFAULT: "#0B2A2A", soft: "#4A6563" }, // text colours
        onbrand: { DEFAULT: "#CFE5E2", muted: "#B5D6D2" }, // text on teal
        line: "#DCE9E7",
        whatsapp: { DEFAULT: "#25D366", ink: "#063B1C" },
      },
      fontFamily: {
        sans: ["var(--font-brand)", "var(--font-deva)", "system-ui", "sans-serif"],
      },
      maxWidth: { wrap: "1120px" },
      backgroundImage: {
        // Rich teal background for the hero and other dark sections
        hero: "radial-gradient(900px 520px at 88% -8%, rgba(38,166,154,.55) 0%, transparent 62%), radial-gradient(700px 480px at -8% 108%, rgba(255,122,89,.20) 0%, transparent 60%), linear-gradient(160deg, #0A3D3D 0%, #0E5E5E 55%, #10706B 100%)",
        // Faint dot pattern laid over dark sections
        dots: "radial-gradient(rgba(255,255,255,.10) 1.2px, transparent 1.2px)",
        // Coral call-to-action buttons
        cta: "linear-gradient(100deg, #FF7A59 0%, #FF9A5C 100%)",
      },
      backgroundSize: { dots: "22px 22px" },
      boxShadow: {
        card: "0 1px 2px rgba(11,42,42,.04), 0 8px 24px rgba(11,42,42,.06)",
        lift: "0 2px 4px rgba(11,42,42,.06), 0 16px 40px rgba(11,42,42,.12)",
        phone: "0 24px 60px rgba(0,0,0,.35)",
        cta: "0 10px 24px -8px rgba(255,122,89,.75)",
      },
      keyframes: {
        "typing-dot": {
          "0%, 80%, 100%": { opacity: "0.25", transform: "translateY(0)" },
          "40%": { opacity: "1", transform: "translateY(-2px)" },
        },
      },
      animation: { "typing-dot": "typing-dot 1.2s infinite ease-in-out" },
    },
  },
  plugins: [],
};

export default config;
