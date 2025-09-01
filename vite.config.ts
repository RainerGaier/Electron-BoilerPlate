import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig(({ mode }) => ({
    plugins: [react()],
    root: path.resolve(__dirname, 'src/renderer'),
    server: {
        port: 5173,
        strictPort: true
    },
    base: mode === 'development' ? '/' : './',
    build: {
        outDir: path.resolve(__dirname, 'dist/renderer'),
        emptyOutDir: true
    },
    resolve: {
        alias: {
            electron: 'electron'
        }
    },
    optimizeDeps: {
        exclude: ['electron']
    }
}))

