/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0a0e27",
          card: "#1a1f3a",
          border: "#2d3561",
        },
        purple: {
          glow: "#a855f7",
          light: "#d8b4fe",
        },
        blue: {
          glow: "#3b82f6",
          light: "#93c5fd",
        },
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(168, 85, 247, 0.8)" },
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(168, 85, 247, 0.5)",
        "glow-lg": "0 0 40px rgba(168, 85, 247, 0.8)",
        "glow-blue": "0 0 20px rgba(59, 130, 246, 0.5)",
      },
    },
  },
  plugins: [],
}
