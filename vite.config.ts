import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { serviceWorker } from './pwa/swPlugin.ts'

// https://vite.dev/config/
// base './' keeps every path relative, so dist/ works on any static host or subfolder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), serviceWorker()],
})
