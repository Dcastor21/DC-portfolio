/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          deep: "#0C1630", // top of the hero sky
          DEFAULT: "#101B3B", // page background
          panel: "#14213D", // panels, and text on amber
          raised: "#22345F",
        },
        ink: "#EEF2FA",
        muted: "#B3C0DA",
        line: "#3D507E",
        amber: "#FFC857",
        sunrise: "#FFD27A", // top of the footer sky
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
};
