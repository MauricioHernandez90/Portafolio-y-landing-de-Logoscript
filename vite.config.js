
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        demos: resolve(process.cwd(), 'logoscript-demos/index.html'),
        casaBrisa: resolve(process.cwd(), 'logoscript-demos/casa-brisa/index.html'),
        patitasFelices: resolve(process.cwd(), 'logoscript-demos/patitas-felices/index.html'),
        brisamar: resolve(process.cwd(), 'logoscript-demos/brisamar/index.html'),
        dientitosFelices: resolve(process.cwd(), 'logoscript-demos/dientitos-felices/index.html'),
      },
    },
  },
})
