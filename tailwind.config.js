export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        siec: {
          navy: '#07111f',
          navy2: '#102a43',
          amber: '#f59e0b',
        },
      },
      boxShadow: {
        glow: '0 20px 60px rgba(245, 158, 11, 0.18)',
      },
    },
  },
  plugins: [],
};