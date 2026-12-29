// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * DEPLOYMENT SETTINGS — change these with environment variables, not code:
 *
 *   SITE_URL   The public address of the site, e.g. https://lab.example.com
 *              (used for the sitemap, share previews and canonical links).
 *   BASE_PATH  Where the site lives under that address.
 *              "/"     → the site is at the root (e.g. a subdomain lab.example.com)
 *              "/lab"  → the site is a section of the main site (example.com/lab/)
 */
// Cloudflare sets WORKERS_CI during its builds; the old Netlify address keeps its own links until it is retired.
const SITE_URL =
  process.env.SITE_URL ||
  (process.env.WORKERS_CI ? 'https://quotestudiolab.com' : 'https://quote-studio-lab.netlify.app');
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { ar: 'ar-SA', en: 'en' } },
      filter: (page) => /\/(ar|en)\//.test(page),
    }),
  ],
  image: {
    // Large phone/camera photos are resized automatically at build time.
    responsiveStyles: false,
  },
});
