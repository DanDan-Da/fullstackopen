import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    // There is no root index.html any more: every app lives in its own folder,
    // so each one is declared as a build entry.
    rollupOptions: {
      input: {
        unicafe: resolve(import.meta.dirname, 'part1/unicafe/index.html'),
        courseinfo: resolve(import.meta.dirname, 'part2/courseinfo/index.html'),
        phonebook: resolve(import.meta.dirname, 'part2/phonebook/index.html'),
      },
    },
  },
})
