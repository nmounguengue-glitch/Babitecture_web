/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F0E3",
        "ivory-warm": "#EEE3C8",
        cream: "#FBF7EC",
        ink: "#241C15",
        "ink-soft": "#5A4E3E",
        indigo: {
          DEFAULT: "#2A2740",
          light: "#3E3A5C",
        },
        terracotta: {
          DEFAULT: "#C1602C",
          dark: "#9C4A20",
        },
        gold: "#C9A227",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
