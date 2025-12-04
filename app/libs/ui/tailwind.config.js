/* eslint-disable @typescript-eslint/no-var-requires */
const { createGlobPatternsForDependencies } = require("@nx/react/tailwind")
const { join } = require("path")
const { heroui } = require("@heroui/react")

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    join(__dirname, "src/**/*.{ts,tsx,js,jsx,html}"),
    join(__dirname, "../../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  theme: {
    extend: {},
  },
  plugins: [heroui()],
}


