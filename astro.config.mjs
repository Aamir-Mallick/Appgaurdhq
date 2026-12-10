// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const sitemapPaths = new Set(['/', '/privacy/']);

export default defineConfig({
  site: 'https://appguardhq.com',
  integrations: [
    sitemap({
      filter: (page) => sitemapPaths.has(new URL(page).pathname),
    }),
  ],
});
