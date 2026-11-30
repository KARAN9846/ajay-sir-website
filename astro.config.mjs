// @ts-check
import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { siteIndexable, siteOrigin } from './src/config/release.mjs';

export default defineConfig({
  site: siteOrigin,
  integrations: [{
    name: 'search-files',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const homepage = siteIndexable && siteOrigin ? new URL('/', siteOrigin) : undefined;
        const sitemap = homepage ? new URL('sitemap.xml', homepage) : undefined;
        const robots = 'User-agent: *\nAllow: /\n' + (sitemap ? `Sitemap: ${sitemap.href}\n` : '');
        await writeFile(new URL('robots.txt', dir), robots, 'utf8');
        if (homepage) {
          const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${homepage.href}</loc></url></urlset>\n`;
          await writeFile(new URL('sitemap.xml', dir), xml, 'utf8');
        }
      },
    },
  }],
});
