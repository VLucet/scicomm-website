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
    github: 'https://github.com/VLucet',
    bluesky: 'https://bsky.app/profile/vlucet.bsky.social',
    orcid: 'https://orcid.org/0000-0003-0268-818X',
    ebird: 'https://ebird.org/profile/MTM4Mzc5NA/world',
    storygraph: 'https://app.thestorygraph.com/profile/vlucet',
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Research', href: '/research' },
    { label: 'Software', href: '/software' },
    { label: 'Teaching', href: '/teaching' },
  ],

  // ── About page ───────────────────────────────────────────────────────────
  about: {
    story: [
      'As an ecologist and ornithologist, I am interested in bird movement through changing environments and in how anthropogenic forces shape avian populations.',
      'Passionate about open and reproducible science, I develop tools for researchers and managers, and teach computational methods.',
      'I hold a B.Sc. (Hons) and an M.Sc., both in Biology, from McGill University.',
    ],
    outsideScience:
      'When I am not doing science, I am probably birding or photographing the world around me.',
  },
} as const;

export type SiteData = typeof siteData;
