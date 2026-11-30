/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: '#000000',
        charcoal: '#0b0b0b',
        surface: '#151515',
        borderGlow: 'rgba(255, 255, 255, 0.10)',
        electric: '#70A5FF',
        cyberCyan: '#00E5FF',
        neonGreen: '#00FF66',
        neonPurple: '#A855F7',
        honeyCoral: '#F44849',
        honeyVermilion: '#FF4C24',
        honeyDark: '#000000',
        honeySurface: '#111111',
        honeyCard: '#151515',
        honeyOffWhite: '#F4F1EE',
        honeyDim: '#6B6B6B',
        honeyMuted: '#3D3D3D',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(244, 72, 73, 0.2)' },
          '100%': { boxShadow: '0 0 35px rgba(255, 76, 36, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}
