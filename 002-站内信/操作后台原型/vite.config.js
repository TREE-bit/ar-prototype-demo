import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: process.env.PAGES_BASE || '/',
  plugins: [vue()],
  server: {
    host: '127.0.0.1',
    port: 5203,
    strictPort: true,
  },
})
