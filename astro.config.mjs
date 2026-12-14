// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';

export default defineConfig({
  // Used for canonical URLs, the sitemap, robots.txt and social share images.
  site: 'https://birdswithbackpacks.org',
  output: 'static',

  integrations: [sitemap(), robotsTxt()],

  // One font family for headings and body text (loaded once, not twice).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Libre Baskerville',
      cssVariable: '--font-body',
      weights: ['400', '500', '600', '700'],
      styles: ['normal'],
    },
  ],

  prefetch: {
    prefetchAll: true,
    // "hover" avoids downloading every linked page on mobile data plans;
    // on touch devices it triggers on touchstart.
    defaultStrategy: 'hover',
  },

  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
