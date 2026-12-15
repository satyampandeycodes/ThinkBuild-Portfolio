/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0c0a',
          soft: '#111410',
          raised: '#181c15',
        },
        paper: {
          DEFAULT: '#efeadd',
          deep: '#e4ddce',
        },
        bone: {
          DEFAULT: '#efeadd',
          dim: '#b0aa9b',
          faint: '#7d786d',
        },
        signal: '#c8f25a',
        rust: '#b9552f',
      },
      fontFamily: {
        display: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        body: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        shell: '1760px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(.22,.61,.36,1)',
      },
    },
  },
  plugins: [],
}
