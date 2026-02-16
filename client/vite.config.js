import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages project sites are served from /<repo>/
  // Set VITE_BASE in CI to '/<repo>/'
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
