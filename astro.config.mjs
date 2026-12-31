import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domain is not bought yet. Replace with the real domain before deploy.
export default defineConfig({
  site: 'https://alphamovies-one.vercel.app',
  output: 'static',
  integrations: [sitemap()],
});
