import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/** 项目根目录（配置文件所在目录） */
const root = import.meta.dirname
const demoRoot = resolve(root, 'demo')

export default defineConfig({
  plugins: [vue()],
  // 源码在 demo/，配置与产物均在项目根目录
  root: demoRoot,
  publicDir: resolve(root, 'public'),
  cacheDir: resolve(root, 'node_modules/.vite-demo'),
  resolve: {
    alias: {
      '@': resolve(root, 'src'),
    },
  },
  build: {
    outDir: resolve(root, 'dist-demo'),
    emptyOutDir: true,
  },
  preview: {
    port: 4173,
  },
})
