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
        // Brand
        primary: "#ca4a28",
        "primary-dark": "#a33a1e",
        "primary-light": "#e8603c",
        "icon-bg": "#fff1e6",
        // Text
        "text-primary": "#211a13",
        "text-secondary": "#59413b",
        "text-on-primary": "#fffbff",
        // Background
        "bg-main": "#faf5ee",
        "bg-sub": "#f2eae0",
        // AI Card
        "ai-blue": "#3b7dd8",
        "ai-bg": "#ebf3ff",
        // Emergency
        emergency: "#d93025",
        // Surface
        surface: "#ffffff",
        border: "#e5ddd4",
      },
      fontFamily: {
        sans: ["var(--font-noto-kr)", "var(--font-manrope)", "sans-serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
        noto: ["var(--font-noto-kr)", "sans-serif"],
        "noto-jp": ["var(--font-noto-jp)", "sans-serif"],
        "noto-sc": ["var(--font-noto-sc)", "sans-serif"],
      },
      boxShadow: {
        card: "0px 8px 32px 0px rgba(168, 50, 18, 0.06)",
        "card-hover": "0px 12px 40px 0px rgba(168, 50, 18, 0.12)",
      },
      borderRadius: {
        card: "14px",
        xl2: "20px",
        "4xl": "32px",
      },
    },
  },
  plugins: [],
};

export default config;
