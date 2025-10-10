import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#121212',
        board: '#1E1E1E',
        empty: '#2C2C2C',
        tile: {
          2: '#EEE4DA',
          4: '#EDE0C8',
          8: '#F2B179',
          16: '#F59563',
          32: '#F67C5F',
          64: '#F65E3B',
          128: '#EDCF72',
          256: '#EDCC61',
          512: '#EDC850',
          1024: '#EDC53F',
          2048: '#EDC22E'
        },
        textLight: '#776E65',
        textDark: '#F9F6F2'
      }
    }
  },
  plugins: []
} satisfies Config
