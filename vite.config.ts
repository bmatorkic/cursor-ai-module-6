import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Playwright's webServer polls http://127.0.0.1:5173 — bind IPv4 explicitly so the wait does not hang (localhost/::1 mismatch on some systems).
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
})
