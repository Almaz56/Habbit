import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Оптимизация React: быстрая рефреш и оптимизация HMR
      fastRefresh: true
    })
  ],
  server: {
    host: '0.0.0.0', // Разрешает доступ из локальной сети
    port: 5173, // Стандартный порт Vite (или можно использовать 3002)
    strictPort: false, // Если порт занят, использовать следующий доступный
    open: false // Не открывать автоматически в браузере
  },
  build: {
    // Оптимизация сборки
    target: 'esnext',
    minify: 'esbuild', // Быстрый минификатор
    cssMinify: true,
    sourcemap: false, // Отключаем sourcemaps для production (быстрее)
    rollupOptions: {
      output: {
        // Разделение кода на чанки для лучшего кэширования
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
          'date-fns': ['date-fns'],
          'lucide-react': ['lucide-react']
        },
        // Оптимизация имен файлов
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },
    // Увеличиваем лимит предупреждений для больших бандлов
    chunkSizeWarningLimit: 1000,
    // Story 1.9: Copy service worker to dist
    copyPublicDir: true
  },
  optimizeDeps: {
    // Предварительная оптимизация зависимостей
    include: [
      'react',
      'react-dom',
      'framer-motion',
      'date-fns',
      'lucide-react'
    ],
    // Исключаем из оптимизации (если нужно)
    exclude: []
  }
})
