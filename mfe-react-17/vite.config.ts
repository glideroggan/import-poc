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
    rollupOptions: {
      // keep widget-wrapper external but bundle react/react-dom for isolation
      external: ['widget-wrapper']
    }
  },
  define: {
    'process.env.NODE_ENV': '"production"'
  }
})
