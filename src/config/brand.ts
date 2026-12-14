/**
 * Site identity used by layouts, components, and SEO metadata.
 * Colors, radius and type scale live in src/styles/theme.css.
 * Fonts are configured in astro.config.mjs.
 */

export const brand = {
  name: 'Birds with Backpacks',
  author: 'Val Lucet',
  tagline: 'Birds are on the move. What is shaping their journeys?',
  description:
    'Val Lucet, PhD student at Concordia University, studies the movement ecology of songbirds migrating through cities using miniaturized tracking tags and community science data.',
  url: 'https://birdswithbackpacks.org',
  locale: 'en_US',
} as const;

export type Brand = typeof brand;
