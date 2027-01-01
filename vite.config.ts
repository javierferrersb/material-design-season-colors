import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  server: { port: 5283, strictPort: true },
  // The Material library has imports without file extensions, so Node cannot load it alone.
  test: { server: { deps: { inline: ['@material/material-color-utilities'] } } },
});
