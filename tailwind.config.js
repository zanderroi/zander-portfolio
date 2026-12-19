/** @type {import('tailwindcss').Config} */
export default {
  // Only apply hover styles on devices that can actually hover (prevents "stuck" hover after a tap on phones)
  future: { hoverOnlyWhenSupported: true },
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './composables/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0b',
          900: '#111113',
          800: '#1a1a1d',
          700: '#26262b',
        },
        accent: {
          DEFAULT: '#f97316',
          soft: '#fb923c',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
