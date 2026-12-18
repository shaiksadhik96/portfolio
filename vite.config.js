import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths valid on GitHub Pages, Netlify and Vercel alike
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
