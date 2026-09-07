// vite.config.ts - Otimizado para WINF OS™
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-ui': ['lucide-react', 'motion', 'framer-motion', 'clsx', 'tailwind-merge'],
          'vendor-three': ['three'],
          'vendor-charts': ['recharts', 'd3-geo'],
          'vendor-maps': ['leaflet', 'react-leaflet', 'react-simple-maps'],
          'vendor-export': ['jspdf']
        }
      }
    }
  },
  server: {
    port: 3000,
    host: '0.0.0.0'
  }
});

