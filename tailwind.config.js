module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7A1F3D",
        secondary: "#D4AF37",
        background: "#FFF8F3",
        accent: "#E8CFC1",
        text: "#2A1E1E",
      },
      fontFamily: {
        englishHeading: ["'Cormorant Garamond'", "serif"],
        englishBody: ["Lora", "serif"],
        arabicHeading: ["'Aref Ruqaa'", "serif"],
        arabicBody: ["'Noto Naskh Arabic'", "serif"],
      },
    },
  },
  plugins: [],
}
