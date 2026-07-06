import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/alter/', // должно совпадать с названием репозитория
  server: {
    port: 5173,
  },
})