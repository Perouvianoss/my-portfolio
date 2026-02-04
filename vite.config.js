import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Use esbuild for fast minification
    minify: 'esbuild',
    // Code splitting for better performance
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom']
        }
      }
    },
    // Reduce chunk size warnings threshold
    chunkSizeWarningLimit: 500
  },
  // Enable CSS code splitting
  css: {
    devSourcemap: true
  }
})
