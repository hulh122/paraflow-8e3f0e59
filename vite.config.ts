import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.NODE_ENV === 'production' ? '/paraflow-8e3f0e59/' : '/',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
