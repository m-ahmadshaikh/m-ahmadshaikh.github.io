/** Official storefront URLs — verified in harvest scripts or live HTTPS probe. Do not guess. */
export type BrandDirectoryEntry = {
  name: string;
  category: string;
  storefrontUrl?: string;
  caseStudyPath?: string;
  verified: boolean;
};

export const brandDirectory: BrandDirectoryEntry[] = [
  {
    name: 'Abel Fragrance',
    category: 'storefront',
    storefrontUrl: 'https://www.abelfragrance.com/',
    caseStudyPath: '/work/abel-fragrance/',
    verified: true,
  },
  {
    name: 'BLUNT Umbrellas',
    category: 'storefront',
    storefrontUrl: 'https://www.bluntumbrellas.com/',
    caseStudyPath: '/work/blunt-umbrellas/',
    verified: true,
  },
  {
    name: 'Pointer & Hound',
    category: 'storefront',
    storefrontUrl: 'https://www.pointerandhound.com/',
    caseStudyPath: '/work/pointer-hound/',
    verified: true,
  },
  {
    name: 'Windsor Architectural Hardware',
    category: 'storefront',
    storefrontUrl: 'https://www.windsorhardware.co.nz/',
    caseStudyPath: '/work/windsor-hardware/',
    verified: true,
  },
  { name: 'Kōkako', category: 'storefront', verified: false },
  { name: 'Boh Runga', category: 'storefront', verified: false },
  {
    name: 'Baya',
    category: 'b2b',
    storefrontUrl: 'https://www.baya.co.nz/',
    caseStudyPath: '/work/baya-furtex-b2b/',
    verified: true,
  },
  {
    name: 'Furtex',
    category: 'b2b',
    storefrontUrl: 'https://www.furtex.com.au/',
    caseStudyPath: '/work/baya-furtex-b2b/',
    verified: true,
  },
  { name: 'Bianca Lorenne', category: 'b2b', verified: false },
  { name: 'MUSE Boutique', category: 'b2b', verified: false },
  {
    name: 'Woodwrights',
    category: 'b2b',
    storefrontUrl: 'https://woodwrights.co.nz/',
    caseStudyPath: '/work/woodwrights/',
    verified: true,
  },
  { name: 'Team Tees', category: 'b2b', verified: false },
  { name: 'RUBY', category: 'b2b', verified: false },
  { name: 'Anibou', category: 'b2b', verified: false },
  {
    name: 'Flooring Xtra',
    category: 'operations',
    storefrontUrl: 'https://www.flooringxtra.co.nz/',
    caseStudyPath: '/work/flooring-xtra/',
    verified: true,
  },
  {
    name: 'Halcyon',
    category: 'operations',
    storefrontUrl: 'https://www.halcyonlinen.com/',
    caseStudyPath: '/work/halcyon/',
    verified: true,
  },
  {
    name: 'HEIREST',
    category: 'operations',
    caseStudyPath: '/work/heirest/',
    verified: false,
  },
  {
    name: 'Acorn Furniture',
    category: 'operations',
    storefrontUrl: 'https://www.acornfurniture.co.nz/',
    caseStudyPath: '/work/acorn-furniture/',
    verified: true,
  },
  { name: 'Four Words', category: 'operations', verified: false },
];

const projectToBrandName: Record<string, string> = {
  'abel-fragrance': 'Abel Fragrance',
  'flooring-xtra': 'Flooring Xtra',
  'acorn-furniture': 'Acorn Furniture',
  'pointer-hound': 'Pointer & Hound',
  'woodwrights': 'Woodwrights',
  'windsor-hardware': 'Windsor Architectural Hardware',
  halcyon: 'Halcyon',
  'blunt-umbrellas': 'BLUNT Umbrellas',
  'baya-furtex-b2b': 'Baya',
};

export function brandEntryByName(name: string): BrandDirectoryEntry | undefined {
  return brandDirectory.find((b) => b.name === name);
}

export function storefrontUrlForProject(projectId: string): string | undefined {
  const brandName = projectToBrandName[projectId];
  if (!brandName) return undefined;
  return brandEntryByName(brandName)?.storefrontUrl;
}