import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'vendor-react';
            if (id.includes('lucide-react') || id.includes('react-qr-code')) return 'vendor-ui';
            return 'vendor-misc';
          }
          if (id.includes('/src/admin/')) return 'portal-admin';
          if (id.includes('/src/hospital/')) return 'portal-hospital';
          if (id.includes('/src/doctor/')) return 'portal-doctor';
          if (id.includes('/src/diagnostic/')) return 'portal-diagnostic';
          if (id.includes('/src/pharmacy/')) return 'portal-pharmacy';
          if (id.includes('/src/blood/')) return 'portal-blood';
          if (id.includes('/src/portal/')) return 'portal-patient';
          if (id.includes('/src/ai/')) return 'ai-engine';
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      // Proxy all frontend /api/* calls to Node.js Express + MongoDB Atlas backend
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
