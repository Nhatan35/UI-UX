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
          if (id.includes('/src/data/db/')) return 'data-track4-db';
          if (id.includes('/src/data/backend/')) return 'data-track5-backend';
          if (id.includes('/src/data/restapi/')) return 'data-track6-restapi';
          if (id.includes('/src/components/labs/')) return 'track1-labs';
          if (id.includes('/src/components/db/')) return 'track4-db-views';
          if (id.includes('/src/components/backend/')) return 'track5-backend-views';
          if (id.includes('/src/components/restapi/')) return 'track6-restapi-views';
        },
      },
    },
  },
});
