// @ts-check
import { defineConfig } from 'astro/config';

// The production canonical domain. Update if the site moves.
const SITE = 'https://pearlroof.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // The legacy WordPress site uses trailing-slash canonical URLs. Preserve them
  // exactly so existing rankings and inbound links are not broken.
  trailingSlash: 'always',
  build: {
    // Emit /path/index.html so every page serves at /path/ (with trailing slash).
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  compressHTML: true,
});
