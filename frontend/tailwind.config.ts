import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          900: "#141a1c",
          800: "#1f292c",
          700: "#2b373b",
          600: "#3f4d52",
          500: "#4e5b60",
          400: "#6d7c81",
          300: "#93a3a8",
          200: "#c3ced1",
          100: "#e6ebec",
          50: "#f4f6f6",
        },
        accent: {
          DEFAULT: "#0d5c6b",
          light: "#e3eff1",
          hover: "#094652",
        },
        success: {
          DEFAULT: "#176b42",
          light: "#e5f1ea",
        },
        warning: {
          DEFAULT: "#8a5a00",
          light: "#faf1db",
        },
        danger: {
          DEFAULT: "#a92d26",
          light: "#fae9e7",
        },
        info: {
          DEFAULT: "#1f56a8",
          light: "#e8eff9",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          2: "#f8f9f9",
          3: "#eef1f2",
        },
        "border-color": "#dbe1e3",
        "border-strong": "#b9c4c7",
        "text-primary": "#141a1c",
        "text-secondary": "#4e5b60",
        "text-muted": "#5f6d72",
      },
      borderRadius: {
        sm: "6px",
        md: "6px",
        lg: "8px",
        xl: "8px",
        full: "9999px",
      },
      boxShadow: {
        card: "none",
        elevated: "0 6px 18px rgba(20,26,28,0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
