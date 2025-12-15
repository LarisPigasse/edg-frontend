import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    host: '0.0.0.0',
    port: 5175,
    strictPort: true,
    watch: {
      usePolling: true,
      interval: 1000,
    },
    // HMR: lascia che Vite usi l'host della richiesta automaticamente
    // Funzionerà sia con localhost:5175 che con pro.edg.local:5175
    hmr: true,
    // Consenti richieste da host e gateway
    allowedHosts: ['edg.edg.local', 'edg-frontend', 'localhost', '.localhost', 'api-gateway'],
    // Header utili in dev per evitare caching
    headers: {
      'Cache-Control': 'no-cache',
    },
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, '../src'),
      '@components': path.resolve(__dirname, '../src/components'),
      '@utils': path.resolve(__dirname, '../src/utils'),
      '@types': path.resolve(__dirname, '../src/types'),
    },
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    chunkSizeWarningLimit: 1000,
  },

  preview: {
    port: 5175,
    strictPort: true,
  },
});
