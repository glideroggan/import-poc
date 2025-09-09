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
    rollupOptions: {
      output: {
        globals: {
        }
      },
      // leave importmap alias 'widget-wrapper' external so runtime importmap resolves it
      external: ['widget-wrapper']
    }
  },
  define: {
    'process.env.NODE_ENV': '"production"'
  }
})
