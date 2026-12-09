import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Use the root path locally and the repository subpath for GitHub Pages builds.
  base: command === 'build' ? '/eulalayon.me/' : '/',
}))
