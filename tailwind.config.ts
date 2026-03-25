import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        primary: "#00FF9F",
        danger: "#FF4D4F",
        warning: "#FFC857",
      },
      boxShadow: {
        neon: "0 0 10px #00FF9F55",
        "neon-danger": "0 0 10px #FF4D4F55",
      },
    },
  },
  plugins: [],
};
export default config;