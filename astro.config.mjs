import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Reemplazá esta URL por tu dominio .com definitivo antes de subir a Hostinger
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://otterturn.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-AR',
        },
      },
    }),
  ],
  build: {
    assets: '_astro',
  },
});
