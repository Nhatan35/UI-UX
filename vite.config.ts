import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          if (id.includes('/src/data/chapters/')) return 'data-track1-chapters';
          if (id.includes('/src/data/ux101/')) return 'data-track2-ux101';
          if (id.includes('/src/data/figma/')) return 'data-track3-figma';
          if (id.includes('/src/components/labs/')) return 'track1-labs';
        },
      },
    },
  },
});
