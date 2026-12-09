import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Relative asset paths support both the GitHub project URL and the custom domain.
  base: command === 'build' ? './' : '/',
}))
