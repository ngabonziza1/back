// // postcss.config.js
// export default {
//   plugins: {
//     tailwindcss: {},
//     autoprefixer: {},
//   },
// }

// postcss.config.js
export default {
  plugins: {
    '@tailwindcss/postcss': {}, // <-- This is the new, correct plugin
    autoprefixer: {},
  },
}