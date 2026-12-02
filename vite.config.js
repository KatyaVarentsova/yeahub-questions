import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,        // Изменение порта сервера
    open: true         // Автоматическое открытие браузера
  },
  build: {
    outDir: 'build',   // Изменение выходной директории
    sourcemap: true    // Создание source maps для отладки
  }
})
