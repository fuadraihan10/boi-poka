/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        DEFAULT: '#ffffff',
      },
      textColor: {
        DEFAULT: '#000000',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: false, // Disable all themes
    darkTheme: "light",
    base: true,
    styled: true,
    utils: true,
    prefix: "",
    logs: false,
  },
  darkMode: false // Disable dark mode completely
}
