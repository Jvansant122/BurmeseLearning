import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'burmese-learning',
    compatibilityDate: '2026-12-17',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    assets: { notFoundHandling: '404-page' },
    env: { ASSETS: bindings.assets() },
  },
});
