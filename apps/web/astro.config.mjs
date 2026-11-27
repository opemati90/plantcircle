import { defineConfig } from 'astro/config';

// Static marketing site. Shared Plan and invite links (/p, /c) stay on the app's web build.
export default defineConfig({
  site: 'https://plantcircle.app',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
