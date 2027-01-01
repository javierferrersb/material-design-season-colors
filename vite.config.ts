import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  server: { port: 4517, strictPort: true },
  // The Material library has imports without file extensions, so Node cannot load it alone.
  test: { server: { deps: { inline: ['@material/material-color-utilities'] } } },
});
