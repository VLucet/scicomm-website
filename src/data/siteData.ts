/**
 * Contact details, links and navigation used across the site.
 */

export const siteData = {
  name: 'Birds with Backpacks',
  url: 'https://birdswithbackpacks.org',

  // ── Contact ──────────────────────────────────────────────────────────────
  email: 'val@birdswithbackpacks.org',
  address: {
    lineOne: 'Concordia University',
    lineTwo: 'Department of Biology',
    city: 'Montreal',
    state: 'QC',
    zip: 'H4B 1R6',
    country: 'CA',
    mapLink: 'https://maps.app.goo.gl/AaMbDn95nQY6NmLz5',
  },

  // ── Profiles (set to an empty string to hide a link) ─────────────────────
  socials: {
    scholar: 'https://scholar.google.com/citations?user=cIHIw5IAAAAJ&view_op=list_works',
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Research', href: '/research' },
    { label: 'Teaching', href: '/teaching' },
  ],

  // ── About page ───────────────────────────────────────────────────────────
  about: {
    story: [
      'As an ecologist and ornithologist, I am interested in bird movement through changing environments and in how anthropogenic forces shape avian populations.',
      'Passionate about open and reproducible science, I develop tools for researchers and managers, and teach computational methods.',
    ],
  },
} as const;

export type SiteData = typeof siteData;
