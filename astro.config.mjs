// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves a project site from a folder named after the repository.
export default defineConfig({
  site: 'https://jvansant122.github.io',
  base: '/BurmeseLearning',
  trailingSlash: 'always',
});
