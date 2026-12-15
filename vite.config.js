import { defineConfig } from 'vite';

// Página única (index.html). Os arquivos de public/ são servidos a partir da raiz.
// legalComments: mantém no build os avisos de licença /*! ... */ (os efeitos do React Bits exigem).
export default defineConfig({
  esbuild: { legalComments: 'inline' },
});
