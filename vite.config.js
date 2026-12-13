import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Três páginas para comparar: o mapa (index.html), a revista (revista.html) e o estúdio escuro (estudio.html).
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        revista: resolve(import.meta.dirname, 'revista.html'),
        estudio: resolve(import.meta.dirname, 'estudio.html'),
      },
    },
  },
});
