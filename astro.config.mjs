import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dataninjas.co',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/fabric-checklist/download') })],
});
