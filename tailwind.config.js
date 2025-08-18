/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // Process Tailwind classes in index.html
    "./src/**/*.{js,ts,jsx,tsx}", // Process Tailwind classes in all JS/TS files in src
  ],
  theme: {
    extend: {}, // Extend Tailwind's default theme (empty for now)
  },
  plugins: [], // No additional Tailwind plugins
}
