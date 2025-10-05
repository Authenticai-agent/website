/** @type {import('tailwindcss').Config} */
export default {
    content: [
      './index.html',
      './src/**/*.{js,ts,jsx,tsx}',
      './components/**/*.{js,ts,jsx,tsx}',
      './src/components/**/*.{js,ts,jsx,tsx}'
    ],
    theme: {
      extend: {
        colors: {
          'brand-purple': '#625772',
          'brand-yellow': '#FCD34D',
          'brand-bg': '#F8F8F8',
          'brand-text': '#2B2B2B',
          'brand-success': '#10B981',
          'brand-warning': '#F59E0B',
          'brand-danger': '#EF4444',
          'brand-blue': '#3B82F6',
        },
      },
    },
    plugins: [],
  };
  