import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/auth-test/', // важно для gh-pages
  build: {
    outDir: 'dist'
  }
})