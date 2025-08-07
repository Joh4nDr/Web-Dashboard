// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',       // <-- activamos modo oscuro por clase
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./app.vue",
    "./nuxt.config.{js,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
