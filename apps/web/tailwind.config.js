/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Your custom colors
        'brand': {
          white: '#FFFFFF',
          black: '#000000',
          orange: '#F97316',
          'orange-light': '#FFF4E6',
          'orange-dark': '#E05E00',
        },
      },
    },
  },
  plugins: [],
}
