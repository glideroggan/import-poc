import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/main.tsx',
      name: 'MfeReact19',
      fileName: 'mfe-react-19',
      formats: ['es']
    },
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      output: {
        globals: {
        }
      },
      treeshake: true,
      // leave importmap aliases external so the host importmap resolves them at runtime
      external: ['widget-wrapper', 'mfe-helpers', 'mfe-helpers/react', 'mfe-helpers/modal']
    }
  },
  esbuild: {
    drop: ['console', 'debugger'],
    legalComments: 'none'
  },
  define: {
    'process.env.NODE_ENV': '"production"'
  }
})
