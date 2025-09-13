import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/main.tsx',
      name: 'MfeReact17',
      fileName: 'mfe-react-17',
      formats: ['es']
    },
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      treeshake: true,
      // keep shared helpers external; bundle react/react-dom for isolation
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
