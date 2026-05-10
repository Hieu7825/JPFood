/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#DA291C",
        "primary-light": "#FF4D3D",
        "primary-dark": "#A91A11",
        "text-main": "#333333",
        "text-secondary": "#777777",
        "bg-main": "#F5F5F7",
        "bg-surface": "#FFFFFF",
        "accent-gold": "#FFB800",
        "accent-green": "#27AE60",
        "border-color": "#E5E5EA",
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans JP", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "16px",
        lg: "24px",
        full: "999px",
      },
      boxShadow: {
        sm: "0 2px 8px rgba(0,0,0,0.04)",
        md: "0 4px 16px rgba(0,0,0,0.08)",
        lg: "0 12px 32px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
