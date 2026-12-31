import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel redirects the apex domain to www.
export default defineConfig({
  site: 'https://www.alphamovies.ng',
  output: 'static',
  integrations: [sitemap()],
});
