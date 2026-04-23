import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          50: "#fffaf2",
          100: "#fff2dc",
          200: "#ffe5bf"
        },
        ink: {
          900: "#1f2433",
          700: "#3d455a",
          500: "#6f7892",
          300: "#9ca6bf"
        },
        sun: {
          300: "#ffc97a",
          500: "#ff9a3d",
          600: "#f77f1f"
        },
        reef: {
          300: "#7adac5",
          500: "#2bb89a",
          600: "#1f927d"
        },
        sky: {
          300: "#93d8ff",
          500: "#3d9bff",
          600: "#2c7be5"
        },
        berry: {
          300: "#ff97ab",
          500: "#ef5a7f"
        }
      },
      boxShadow: {
        float: "0 20px 45px rgba(36, 62, 115, 0.16)",
        card: "0 1px 0 rgba(255,255,255,0.9) inset, 0 12px 24px rgba(36, 62, 115, 0.1)"
      },
      backgroundImage: {
        "sunrise-mesh":
          "radial-gradient(1100px circle at 5% 5%, rgba(255, 154, 61, 0.24), transparent 52%), radial-gradient(900px circle at 95% 5%, rgba(61, 155, 255, 0.24), transparent 52%), radial-gradient(1000px circle at 40% 120%, rgba(43, 184, 154, 0.2), transparent 54%)"
      }
    }
  },
  plugins: []
} satisfies Config;
