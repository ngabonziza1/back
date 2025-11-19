// // // // // import { defineConfig } from 'vite'
// // // // // import react from '@vitejs/plugin-react'

// // // // // // https://vite.dev/config/
// // // // // export default defineConfig({
// // // // //   plugins: [react()],
// // // // // })

// // // // import { defineConfig } from 'vite'
// // // // import tailwindcss from '@tailwindcss/vite'

// // // // export default defineConfig({
// // // //   plugins: [
// // // //     tailwindcss(),
// // // //   ],
// // // // })

// // // // vite.config.js
// // // import { defineConfig } from 'vite'
// // // import react from '@vitejs/plugin-react'
// // // import path from 'path' // <-- Make sure to import path

// // // // https://vitejs.dev/config/
// // // export default defineConfig({
// // //   plugins: [react()],
// // //   resolve: {
// // //     alias: {
// // //       "@": path.resolve(__dirname, "./src"), // <-- This is the important part
// // //     },
// // //   },
// // // })

// // // vite.config.js
// // import { defineConfig } from 'vite'
// // import react from '@vitejs/plugin-react'
// // import path from 'path' // <-- 1. Import path

// // // https://vitejs.dev/config/
// // export default defineConfig({
// //   plugins: [react()],
// //   resolve: {
// //     alias: {
// //       "@": path.resolve(__dirname, "./src"), // <-- 2. Add the alias
// //     },
// //   },
// // })

// // vite.config.js
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import path from 'path'

// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// })

// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})