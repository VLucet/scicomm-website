/**
 * R packages listed on the Software page.
 * To add one: drop its logo in src/assets/images/software/ and add an entry below.
 */
import type { ImageMetadata } from 'astro';
import rgovcan from '../assets/images/software/rgovcan.png';
import rgeobon from '../assets/images/software/rgeobon.png';
import sspm from '../assets/images/software/sspm.png';
import rgrassdoc from '../assets/images/software/rgrassdoc.png';
import rsyncrosim from '../assets/images/software/rsyncrosim.png';

export interface Package {
  name: string;
  role: string;
  description: string;
  logo: ImageMetadata;
  repo: string; // GitHub "owner/name"
  website: string;
  status: 'Active' | 'Work in progress';
  license: string;
  coverage?: string; // Codecov page, if the package has one
}

export const packages: Package[] = [
  {
    name: 'rgovcan',
    role: 'Creator, Maintainer',
    description: 'Easy access to the Canadian Open Government Portal.',
    logo: rgovcan,
    repo: 'vlucet/rgovcan',
    website: 'https://vlucet.github.io/rgovcan/',
    status: 'Active',
    license: 'GPL-3',
    coverage: 'https://codecov.io/gh/vlucet/rgovcan',
  },
  {
    name: 'rgeobon',
    role: 'Creator, Maintainer',
    description: "The R interface to GEOBON's EBV open data portal API.",
    logo: rgeobon,
    repo: 'vlucet/rgeobon',
    website: 'https://vlucet.github.io/rgeobon/',
    status: 'Work in progress',
    license: 'MIT',
    coverage: 'https://codecov.io/gh/vlucet/rgeobon',
  },
  {
    name: 'sspm',
    role: 'Author, Maintainer',
    description: 'GAM-based Spatial Surplus Production Models.',
    logo: sspm,
    repo: 'pedersen-fisheries-lab/sspm',
    website: 'https://pedersen-fisheries-lab.github.io/sspm/',
    status: 'Work in progress',
    license: 'MIT',
    coverage: 'https://codecov.io/gh/pedersen-fisheries-lab/sspm',
  },
  {
    name: 'rgrassdoc',
    role: 'Creator, Maintainer',
    description:
      'Consult the GRASS GIS documentation in the RStudio Viewer pane or in your browser.',
    logo: rgrassdoc,
    repo: 'vlucet/rgrassdoc',
    website: 'https://vlucet.github.io/rgrassdoc/',
    status: 'Active',
    license: 'GPL-3',
    coverage: 'https://codecov.io/gh/vlucet/rgrassdoc',
  },
  {
    name: 'rsyncrosim',
    role: 'Author',
    description: 'The R interface to SyncroSim.',
    logo: rsyncrosim,
    repo: 'syncrosim/rsyncrosim',
    website: 'https://syncrosim.github.io/rsyncrosim/',
    status: 'Active',
    license: 'MIT',
  },
];
