import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Cambia 'nivelup-games' si tu repositorio tiene otro nombre
export default defineConfig({
  base: '/nivelup-games/',
  plugins: [react(), tailwindcss()],
})