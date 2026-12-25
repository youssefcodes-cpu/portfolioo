import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const page = (file: string) => resolve(import.meta.dirname, file)

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: { home: page('index.html'), projects: page('projects.html'), notFound: page('404.html') },
    },
  },
})
