import { defineConfig } from 'astro/config';

// Keep Hostie's existing .html URLs and asset paths in the static output.
export default defineConfig({
  build: { format: 'preserve' },
});
