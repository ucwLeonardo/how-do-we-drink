import { defineConfig } from 'vite';

export default defineConfig({
  root: __dirname,
  base: './',
  server: {
    host: '0.0.0.0',
  },
  build: {
    outDir: '../dist/renderer',
    emptyOutDir: true,
  },
});
