// @ts-check
import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

// The sitemap's "last changed" date: the last commit that touched src. Cloudflare builds from a shallow clone,
// where that is always the newest commit.
const lastmod = new Date(execSync('git log -1 --format=%cI -- src').toString().trim());

// https://astro.build/config
export default defineConfig({
  site: 'https://thabetamer.com',

  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false // English at /, Arabic at /ar/
    }
  },

  integrations: [
    sitemap({
      lastmod,
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ar: 'ar'
        }
      }
    })
  ],

  image: {
    domains: ['images.unsplash.com']
  },

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: cloudflare({
    imageService: 'passthrough'
  })
});