import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

function mdRawPlugin() {
  return {
    name: 'md-raw',
    transform(code: string, id: string) {
      if (id.endsWith('.md')) {
        return `export default ${JSON.stringify(code)}`
      }
    },
  }
}

export default defineConfig({
  plugins: [vue(), mdRawPlugin()],
  base: '/learning-journal/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
