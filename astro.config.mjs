import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

const siteUrl = (process.env.SITE_URL || 'https://unitedinfracore.com').replace(/\/+$/, '');

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/clients') &&
        !page.includes('/contact-us') &&
        !page.includes('/api/'),
      serialize(item) {
        if (item.url === `${siteUrl}/` || item.url === siteUrl) {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/services/')) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/company-overview') || item.url.includes('/key-clients')) {
          item.priority = 0.85;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/blogs')) {
          item.priority = 0.85;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/contact')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/privacy-policy') || item.url.includes('/terms-of-service')) {
          item.priority = 0.3;
          item.changefreq = 'yearly';
        } else {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        }
        item.lastmod = new Date();
        return item;
      }
    })
  ],
  adapter: cloudflare({
    imageService: 'passthrough'
  })
});
