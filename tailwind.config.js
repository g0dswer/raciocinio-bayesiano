// Tailwind v3 config. The compiled file css/tailwind.css is committed, because GitHub Pages
// serves the site as-is (no build step). After changing classes in index.html or js/*.js, run:
//   npm install && npm run build:css
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: { extend: {} },
  plugins: []
};
