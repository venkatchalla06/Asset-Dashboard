import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '10.150.250.46',
    port: 3000,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://10.150.250.46:4000',
        changeOrigin: true,
      }
    }
  }
})
