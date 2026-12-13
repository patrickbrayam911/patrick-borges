import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Duas páginas: a versão do mapa (index.html) e o modelo da revista (revista.html).
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        revista: resolve(import.meta.dirname, 'revista.html'),
      },
    },
  },
});
