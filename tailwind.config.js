/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        card: 'var(--bg-card)',
        primary: 'var(--color-accent)',
        charcoal: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        badge: 'var(--color-badge)',
        termCmd: 'var(--color-term-cmd)',
        termPrompt: 'var(--color-term-prompt)',
        termBg: 'var(--color-term-bg)',
      },
      boxShadow: {
        'retro': '4px 4px 0px var(--text-primary)',
        'retro-lg': '6px 6px 0px var(--text-primary)',
        'retro-sm': '2px 2px 0px var(--text-primary)',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
