/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0B0B12",
        surface: "#15151F",
        edge: "#23232F",
        ink: "#F5F5FA",
        muted: "#A1A1B5",
        violet: "#7C3AED",
        pink: "#EC4899",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ['Inter', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      backgroundImage: {
        accent: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
      },
      boxShadow: {
        glow: "0 20px 60px -15px rgba(124, 58, 237, 0.45)",
        card: "0 10px 40px -12px rgba(0, 0, 0, 0.6)",
      },
    },
  },
  plugins: [],
};
