/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

const root = import.meta.dirname

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(root, './src'),
      '@/components': path.resolve(root, './src/components'),
      '@/hooks': path.resolve(root, './src/hooks'),
      '@/utils': path.resolve(root, './src/utils'),
      '@/types': path.resolve(root, './src/types'),
      '@/content': path.resolve(root, './src/content'),
      '@/lib': path.resolve(root, './src/lib')
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80
        }
      }
    }
  }
})

