import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import babel from '@rollup/plugin-babel'

const root = import.meta.dirname

export default defineConfig({
  publicDir: false,
  plugins: [
    vue(),
    dts({
      outDirs: 'dist/es',
      entryRoot: 'src',
      strictOutput: true,
      tsconfigPath: './tsconfig.json',
      include: ['src/**/*.ts', 'src/**/*.vue'],
      copyDtsFiles: true,
      cleanVueFileName: true,
    }),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    // esbuild 兜底；主降级由 Babel + browserslist 完成
    target: 'es2015',
    lib: {
      entry: resolve(root, 'src/index.ts'),
      name: 'VueComponentLib',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        if (format === 'es') return 'es/index.js'
        if (format === 'cjs') return 'lib/index.cjs'
        if (format === 'umd') return 'umd/index.umd.cjs'
        return `${format}/index`
      },
    },
    rollupOptions: {
      external: ['vue'],
      plugins: [
        babel({
          babelHelpers: 'bundled',
          extensions: ['.js', '.mjs', '.ts', '.jsx', '.tsx', '.vue'],
          exclude: [/node_modules/],
        }),
      ],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue',
        },
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? ''
          if (name.endsWith('.css')) return 'style/index.css'
          return 'assets/[name][extname]'
        },
      },
    },
  },
})
