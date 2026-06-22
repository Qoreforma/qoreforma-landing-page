/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg-primary) / <alpha-value>)",
        "bg-secondary": "rgb(var(--bg-secondary) / <alpha-value>)",
        accent: "rgb(var(--accent-primary) / <alpha-value>)",
        "accent-2": "rgb(var(--accent-secondary) / <alpha-value>)",
        content: "rgb(var(--text-primary) / <alpha-value>)",
        muted: "rgb(var(--text-muted) / <alpha-value>)",
        line: "rgb(var(--border) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        card: "12px",
        btn: "8px",
      },
      boxShadow: {
        glow: "0 0 20px rgba(37, 99, 235, 0.5)",
        "glow-lg": "0 0 40px rgba(37, 99, 235, 0.35)",
      },
      keyframes: {
        "border-pulse": {
          "0%, 100%": { borderColor: "rgb(var(--border))" },
          "50%": { borderColor: "rgb(var(--accent-primary))" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "border-pulse": "border-pulse 3s ease-in-out infinite",
        "fade-up": "fade-up 0.4s ease-out forwards",
      },
    },
  },
  plugins: [],
}
