import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// export default defineConfig({
//  plugins: [react()],
// })

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: '/index.html',
      output: {
        entryFileNames: `main.js`,
        chunkFileNames: `main.js`,
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'style.css'
          }
          return assetInfo.name!;
        },
      },
    },
  },
})

