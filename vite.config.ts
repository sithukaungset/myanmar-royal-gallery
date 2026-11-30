import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages project site needs the repo base path in production builds.
  base: command === 'build' ? '/myanmar-royal-gallery/' : '/',
}))
