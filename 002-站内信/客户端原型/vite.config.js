import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { inboxLink } from '../link-plugin.js'

const root = path.dirname(fileURLToPath(import.meta.url))
const prdFile = 'ARWallet-站内信产品需求.md'
const prdPath = path.resolve(root, '..', prdFile)

function rebasePublicPaths() {
  const base = process.env.PAGES_BASE || '/'
  if (base === '/') return { name: 'rebase-public' }
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base
  return {
    name: 'rebase-public',
    apply: 'build',
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'chunk' && file.type !== 'asset') continue
        const source = file.type === 'chunk' ? file.code : file.source
        if (typeof source !== 'string') continue
        const next = source.replace(/(?<=['"`(])\/(tabber|mine|home|prototype)\//g, `${prefix}/$1/`)
        if (next === source) continue
        if (file.type === 'chunk') file.code = next
        else file.source = next
      }
    },
  }
}

function productDoc() {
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
        res.setHeader('Cache-Control', 'no-store')
        res.end(readFileSync(prdPath))
      })
    },
    closeBundle() {
      const outDir = path.resolve(root, 'dist')
      if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
      copyFileSync(prdPath, path.resolve(outDir, prdFile))
    },
  }
}

export default defineConfig({
  base: process.env.PAGES_BASE || '/',
  plugins: [vue(), inboxLink(), productDoc(), rebasePublicPaths()],
  server: {
    host: '127.0.0.1',
    port: 5202,
    strictPort: true,
    fs: {
      allow: [root, path.resolve(root, '..')],
    },
  },
})
