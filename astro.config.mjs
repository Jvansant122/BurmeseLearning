// @ts-check
import cloudflare from '@astrojs/cloudflare';
import { defineConfig } from 'astro/config';

export default defineConfig({
  adapter: cloudflare({ imageService: 'passthrough' }),
  // No server sessions: progress lives only in the learner's cookie.
  session: false,
});
