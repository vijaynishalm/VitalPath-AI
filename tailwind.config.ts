import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: "#00FF88",
          cyan: "#00FFFF",
          pink: "#FF00FF",
          yellow: "#FFFF00",
          orange: "#FF6600",
          red: "#FF0044",
          purple: "#AA00FF",
        },
        retro: {
          bg: "#0A0A0F",
          dark: "#12121A",
          panel: "#1A1A2E",
          border: "#2A2A4A",
          text: "#C8C8FF",
        },
      },
      fontFamily: {
        pixel: ["'Press Start 2P'", "monospace"],
        mono: ["'Share Tech Mono'", "monospace"],
        display: ["'Orbitron'", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 10px #00FF88, 0 0 20px #00FF88, 0 0 40px #00FF8866",
        "neon-cyan": "0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 40px #00FFFF66",
        "neon-pink": "0 0 10px #FF00FF, 0 0 20px #FF00FF, 0 0 40px #FF00FF66",
        "neon-orange": "0 0 10px #FF6600, 0 0 20px #FF6600, 0 0 40px #FF660066",
        panel: "inset 0 0 30px rgba(0,255,136,0.05), 0 0 1px #00FF8844",
      },
      animation: {
        scanline: "scanline 3s linear infinite",
        flicker: "flicker 0.15s infinite",
        blink: "blink 1s step-end infinite",
        "pulse-neon": "pulse-neon 2s ease-in-out infinite",
        glitch: "glitch 1s linear infinite",
        "typing": "typing 3.5s steps(40, end), blink 0.75s step-end infinite",
        "spin-slow": "spin 3s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "pulse-neon": {
          "0%, 100%": { boxShadow: "0 0 10px #00FF88, 0 0 20px #00FF88" },
          "50%": { boxShadow: "0 0 20px #00FF88, 0 0 40px #00FF88, 0 0 60px #00FF88" },
        },
        glitch: {
          "0%, 100%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
