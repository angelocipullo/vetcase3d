import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// docs/BIBLIOGRAFIA.md si rigenera da src/sim/bibliography.ts in dev e in build
import { bibliographyPlugin } from './scripts/bibliografia.mjs';

export default defineConfig({
  plugins: [react(), bibliographyPlugin()],
  base: './',
  build: {
    chunkSizeWarningLimit: 1500,
  },
});
