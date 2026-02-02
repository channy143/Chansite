import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['@shadergradient/react'],
  },
  server: {
    hmr: {
      overlay: false,
    },
  },
})
