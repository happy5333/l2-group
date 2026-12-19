import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    port: 5182,
    proxy: {
      '/api': 'http://localhost:3102'
    }
  },
  build: {
    sourcemap: false
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.spec.ts']
  }
})
