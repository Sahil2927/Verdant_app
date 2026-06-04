import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          ionic: ['@ionic/react', '@ionic/react-router'],
          vendor: ['react', 'react-dom', 'react-router', 'react-router-dom'],
          query: ['@tanstack/react-query'],
        },
      },
    },
  },
});
