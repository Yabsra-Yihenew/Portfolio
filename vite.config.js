import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['lucide-react'],
  },
  ssr: {
    noExternal: ['lucide-react'],
  },
  // Bind to all interfaces and allow preview/proxy hostnames (e.g. Arena live preview, Codespaces).
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})
