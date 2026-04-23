import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        abyss: {
          950: "#0A0F1C",
          900: "#0D1426",
          850: "#101A2F",
          800: "#13203A"
        },
        glacier: {
          50: "#E6FBFF",
          100: "#C8F4FF",
          300: "#66E0FF",
          500: "#00C2FF",
          600: "#00A3FF"
        },
        tealglow: {
          400: "#2EF2D1",
          500: "#14D6B3"
        }
      },
      boxShadow: {
        glass: "0 10px 30px rgba(0,0,0,0.35)",
        crisp: "0 1px 0 rgba(255,255,255,0.06) inset, 0 10px 30px rgba(0,0,0,0.35)"
      },
      backdropBlur: {
        glass: "14px"
      },
      backgroundImage: {
        "glacier-radial": "radial-gradient(1200px circle at 0% 0%, rgba(0, 194, 255, 0.22), transparent 55%), radial-gradient(900px circle at 100% 0%, rgba(46, 242, 209, 0.16), transparent 55%)",
        "glacier-border": "linear-gradient(90deg, rgba(0,194,255,0.85), rgba(46,242,209,0.85))"
      }
    }
  },
  plugins: []
} satisfies Config;
