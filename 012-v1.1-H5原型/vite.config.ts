import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import pxtorem from 'postcss-pxtorem'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'

// 沿用线上 ar_wallet：Vue3 + Vite + Pinia + hash 路由 + postcss-pxtorem。
// 设计稿宽 390，1rem = 39px（线上同为 rootValue 39）。评审页样式（.rv 开头）不转 rem。
// 打包成两个单文件 HTML（原型 index.html、评审页 review.html），双击就能打开，不需要起服务。
const ENTRY = process.env.ENTRY || 'index'
export default defineConfig({
  base: './',
  plugins: [
    vue(), viteSingleFile(),
    // 打包时去掉 index.html / review.html 里「源码双击自动转到 dist」的那一段
    { name: 'strip-src-only', apply: 'build', transformIndexHtml: { order: 'pre', handler: (h: string) => h.replace(/<!-- src-only[\s\S]*?\/src-only -->\s*/, '') } },
  ],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  css: {
    postcss: { plugins: [pxtorem({ rootValue: 39, propList: ['*'], selectorBlackList: [/^\.rv/, /^\.fc/, /^\.md/, /^html/] })] },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: ENTRY === 'index',
    rollupOptions: { input: path.resolve(__dirname, `${ENTRY}.html`) },
  },
})
