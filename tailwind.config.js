/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
        handwriting: ['Architects Daughter', 'cursive'],
      },
      colors: {
        primary: "#00f2ff", // Electric Blue/Cyan
        secondary: "#121212", // Dark Gray/Black from design
        accent: "#1a1a1a", 
        text: "#ffffff",
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00f2ff, 0 0 10px #00f2ff' },
          '100%': { boxShadow: '0 0 20px #00f2ff, 0 0 40px #00f2ff' },
        }
      }
    },
  },
  plugins: [],
}
