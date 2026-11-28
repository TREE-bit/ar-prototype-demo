import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const prdFile = '冻结解冻日志-产品需求.md'

function productDoc() {
  const filePath = resolve(prdFile)
  return {
    name: 'product-doc',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || '').split('?')[0])
        if (url !== `/${prdFile}`) {
          next()
          return
        }
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
        res.end(readFileSync(filePath))
      })
    },
    closeBundle() {
      const outDir = resolve('dist')
      if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
      copyFileSync(filePath, resolve(outDir, prdFile))
    },
  }
}

export default defineConfig({
  plugins: [vue(), productDoc()],
  base: process.env.PAGES_BASE || '/',
  server: {
    host: '127.0.0.1',
    port: 5191,
    strictPort: true,
  },
})
