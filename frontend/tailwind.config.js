/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B132B",      // Deep Navy Blue
        charcoal: "#1A1A24",     // Dark text/accents
        accent: "#C5A880",       // Warm Champagne Gold
        whatsapp: "#25D366",     // Official WhatsApp Green
        luxuryGray: "#F4F6F9",   // Off-white background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}