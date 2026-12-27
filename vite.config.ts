import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// One HTML entry per page so the legal pages have real URLs
// (/privacidade/, /termos/, /suporte/) for App Store Connect.
// BASE_PATH lets the GitHub Pages project URL (/fachina-site/) work
// until the custom domain is pointed; with the domain it stays "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        english: resolve(import.meta.dirname, 'en/index.html'),
        privacidade: resolve(import.meta.dirname, 'privacidade/index.html'),
        termos: resolve(import.meta.dirname, 'termos/index.html'),
        suporte: resolve(import.meta.dirname, 'suporte/index.html'),
      },
    },
  },
})
