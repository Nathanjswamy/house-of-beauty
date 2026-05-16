/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        matte: "#0F0F0F",
        ivory: "#F8F5F0",
        champagne: "#D4B483",
        beige: "#E8DCCB",
        blush: "#F2D4CB",
        soft: "#B8B8B8",
        primary: "#D4B483",
        dark: "#0F0F0F",
        mid: "#555555",
        light: "#888888",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 40px rgba(0,0,0,0.08)",
        float: "0 20px 60px rgba(0,0,0,0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
