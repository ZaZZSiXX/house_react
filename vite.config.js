import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // Escuchar en todas las interfaces (0.0.0.0)
    port: 5173,        // Forzar el puerto 5173
    watch: {
      usePolling: true // Esto ayuda a que Docker detecte tus cambios en Windows
    }
  }
})