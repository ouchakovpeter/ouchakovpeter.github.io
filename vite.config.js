import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkPlantUML from '@akebifiky/remark-simple-plantuml'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    { enforce: 'pre', ...mdx({ remarkPlugins: [remarkGfm, remarkPlantUML] }) },
    react(),
  ],
  base: "/"
})

// https://vite.dev/config/