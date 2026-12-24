/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        hero: ['"Barlow Condensed"', '"Montserrat"', 'sans-serif'],
        display: ['"Montserrat"', 'system-ui', 'sans-serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        log: {
          navy: '#040E26',
          deep: '#0A2463',
          cobalt: '#2563EB',
          royal: '#164BB8',
          sky: '#6CA8E8',
          canvas: '#F2F3F5',
          stone: '#EAEAE8',
          ink: '#0D1117',
          muted: '#6B7280',
        },
      },
      boxShadow: {
        tactile: '0 22px 48px -12px rgba(4, 14, 38, 0.22), 0 8px 18px -6px rgba(4, 14, 38, 0.1)',
        card: '0 14px 32px -8px rgba(4, 14, 38, 0.16)',
        glass: '0 12px 32px -4px rgba(10, 36, 99, 0.18), inset 0 1px 0 rgba(255,255,255,0.65)',
      },
    },
  },
  plugins: [],
};
