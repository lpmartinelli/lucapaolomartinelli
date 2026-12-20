// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://lucapaolomartinelli.it',
  // Script sempre in file separati: la CSP in public/_headers blocca quelli inline.
  vite: { build: { assetsInlineLimit: 0 } },
});
