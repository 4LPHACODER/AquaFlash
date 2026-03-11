
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'deep-navy': '#060b18',
        'navy': '#0a1628',
        'navy-light': '#112240',
        'cyan-accent': '#00d4ff',
        'cyan-dim': 'rgba(0, 212, 255, 0.2)',
        'green-accent': '#00ff88',
        'green-dim': 'rgba(0, 255, 136, 0.2)',
      },
      fontFamily: {
        heading: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      }
    }
  },
  plugins: [],
}
