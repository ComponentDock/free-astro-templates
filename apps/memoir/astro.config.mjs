import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// Static output: `astro build` emits plain HTML/CSS/JS to dist/ — no server
// adapter (stack decision, see docs/conventions.md).
export default defineConfig({
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
})
