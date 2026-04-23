import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /**
         * Aetheris (Light-only) — Premium palette
         * Roles:
         * - canvas/surface: background layers
         * - ink: text hierarchy
         * - brand: primary actions + focus
         * - accent: secondary emphasis
         * - aura: decorative gradients
         */
        canvas: {
          0: "#FBFAFF",
          1: "#F6F4FF",
          2: "#F0EEFF"
        },
        surface: {
          0: "#FFFFFF",
          1: "#FAFAFF",
          2: "#F5F5FF",
          3: "#F1F1FB"
        },
        ink: {
          900: "#17162B",
          800: "#211F39",
          700: "#2D2B4A",
          500: "#5B5876",
          400: "#7A7698",
          300: "#A7A3C2"
        },
        brand: {
          50: "#EEF1FF",
          100: "#E0E6FF",
          200: "#C4CFFF",
          300: "#A4B3FF",
          400: "#7F8EFF",
          500: "#5C6CFF",
          600: "#4654F6",
          700: "#3340D6",
          800: "#2A34AA",
          900: "#222C85"
        },
        accent: {
          50: "#ECFFFB",
          100: "#D6FFF7",
          200: "#A6FFEA",
          300: "#6BF6DB",
          400: "#3CE6CB",
          500: "#19C7B2",
          600: "#0FA192",
          700: "#0B7E74",
          800: "#09645E",
          900: "#07514D"
        },
        aura: {
          lilac: "#C7B8FF",
          pearl: "#FFFFFF",
          mint: "#A6FFEA",
          blush: "#FFD2E9"
        },
        danger: {
          50: "#FFF1F3",
          100: "#FFE4E8",
          200: "#FECDD6",
          300: "#FDA4B4",
          400: "#FB7185",
          500: "#F43F5E",
          600: "#E11D48",
          700: "#BE123C",
          800: "#9F1239",
          900: "#881337"
        },
        cta: {
          /** Solid, high-contrast banner base (light-mode safe) */
          900: "#1E1A3B"
        }
      },
      borderRadius: {
        ui: "1rem",
        card: "1.5rem",
        pill: "9999px"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(92, 108, 255, 0.14), 0 22px 60px rgba(38, 44, 120, 0.12)",
        lift: "0 18px 45px rgba(23, 22, 43, 0.10)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.85)",
        hairline: "0 0 0 1px rgba(45, 43, 74, 0.12)",
        card: "0 1px 0 rgba(0,0,0,0.06), 0 10px 26px rgba(23, 22, 43, 0.08)"
      },
      backgroundImage: {
        "aetheris-hero":
          "radial-gradient(1200px 800px at 15% 10%, rgba(92,108,255,0.20), transparent 55%), radial-gradient(900px 700px at 85% 20%, rgba(25,199,178,0.14), transparent 56%), radial-gradient(900px 700px at 50% 105%, rgba(255,210,233,0.18), transparent 55%), linear-gradient(180deg, #FBFAFF 0%, #F6F4FF 45%, #FFFFFF 100%)",
        "cta-banner":
          "linear-gradient(135deg, #1E1A3B 0%, #2A34AA 40%, #0B7E74 100%)"
      },
      maxWidth: {
        container: "78rem"
      }
    }
  },
  plugins: []
} satisfies Config;
