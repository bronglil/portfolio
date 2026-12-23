const themed = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      // Set per theme in src/index.css.
      colors: {
        primary: themed("primary"),
        secondary: themed("secondary"),
        tertiary: themed("tertiary"),
        surface: themed("surface"),
        ink: themed("ink"),
        accent: themed("accent"),
        "black-100": themed("tertiary"),
        "white-100": themed("ink-soft"),
        // the shades used for text: darker in light mode, so they stay readable
        teal: { 300: themed("teal") },
        amber: { 300: themed("amber") },
        emerald: { 300: themed("emerald") },
        rose: { 300: themed("rose") },
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};
