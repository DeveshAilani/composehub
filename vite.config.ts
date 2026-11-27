import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
export default defineConfig({
  base: './',
  plugins: [
    { enforce:'pre', ...mdx({ remarkPlugins:[remarkGfm], providerImportSource: '@mdx-js/react' }) },
    react({ include: /\.(mdx|tsx)$/ }),
  ],
})
