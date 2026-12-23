import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://toki224.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
