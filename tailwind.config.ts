import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E1525",
        deep: "#0A0F1C",
        panel: "#16203A",
        line: "#26324F",
        fog: "#E8ECF4",
        mute: "#8C97AE",
        build: "#7AA2FF",
        measure: "#5CE1C6",
        grow: "#FFB86B",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
} satisfies Config;
