import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // 相対パスにしておくと、どのURL配下に置いても動く
  base: './',
  plugins: [react(), tailwindcss()],
})
