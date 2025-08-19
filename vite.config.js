// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'], // حزمة three.js منفصلة
          gsap: ['gsap'],   // حزمة gsap منفصلة
        }
      }
    },
    chunkSizeWarningLimit: 1000 // رفع الحد للتحذير فقط (اختياري)
  }
});
