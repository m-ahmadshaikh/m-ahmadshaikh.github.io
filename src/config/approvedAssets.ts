/** Visual evidence for portfolio — tier reflects ownership, not technical difficulty. */
export type VisualTier = 'primary' | 'secondary' | 'featured' | 'selected';

export type ApprovedVisual = {
  slug: string;
  title: string;
  label: string;
  href: string;
  imageWebp: string;
  imageAvif?: string;
  alt: string;
  caption?: string;
  tier: VisualTier;
};

const base = '/assets/images/projects';

export const homeVisuals: ApprovedVisual[] = [
  {
    slug: 'abel-fragrance',
    title: 'Abel Fragrance',
    label: 'Premium ecommerce · Storefront development · International commerce',
    href: '/work/abel-fragrance/',
    imageWebp: `${base}/abel-fragrance/storefront-desktop.webp`,
    imageAvif: `${base}/abel-fragrance/storefront-desktop.avif`,
    alt: 'Abel Fragrance — Studio Almond portfolio imagery',
    caption: 'Country-specific shipping and PDP systems on Shopify Plus.',
    tier: 'primary',
  },
  {
    slug: 'flooring-xtra',
    title: 'Flooring Xtra',
    label: 'Shopify development · Complex product architecture · Store directories',
    href: '/work/flooring-xtra/',
    imageWebp: `${base}/flooring-xtra/storefront-desktop.webp`,
    imageAvif: `${base}/flooring-xtra/storefront-desktop.avif`,
    alt: 'Flooring Xtra — Studio Almond portfolio imagery',
    caption: 'Structured data, recommendations, and store-directory QA.',
    tier: 'secondary',
  },
  {
    slug: 'pointer-hound',
    title: 'Pointer & Hound',
    label: 'Product experience',
    href: '/work/pointer-hound/',
    imageWebp: `${base}/pointer-hound/pdp.webp`,
    imageAvif: `${base}/pointer-hound/pdp.avif`,
    alt: 'Pointer & Hound product page — breadcrumbs and related products',
    caption: 'Product-page experience — breadcrumbs, related products, and browse UX.',
    tier: 'featured',
  },
  {
    slug: 'woodwrights',
    title: 'Woodwrights',
    label: 'Custom Shopify app',
    href: '/work/woodwrights/',
    imageWebp: `${base}/woodwrights/hero.webp`,
    imageAvif: `${base}/woodwrights/hero.avif`,
    alt: 'Woodwrights — Studio Almond case study imagery',
    caption: 'Recommended retail price admin tooling.',
    tier: 'featured',
  },
  {
    slug: 'baya',
    title: 'Baya',
    label: 'Commerce engineering',
    href: '/work/baya-furtex-b2b/',
    imageWebp: `${base}/baya/hero.webp`,
    alt: 'Baya storefront reference',
    caption: 'Trade and retail pricing — scoped theme contribution.',
    tier: 'selected',
  },
  {
    slug: 'furtex',
    title: 'Furtex',
    label: 'Search & catalog migration',
    href: '/work/baya-furtex-b2b/',
    imageWebp: `${base}/furtex/storefront-desktop.webp`,
    imageAvif: `${base}/furtex/storefront-desktop.avif`,
    alt: 'Furtex storefront reference',
    caption: 'B2B catalog pricing and native search migration support.',
    tier: 'selected',
  },
  {
    slug: 'windsor-hardware',
    title: 'Windsor Hardware',
    label: 'Product architecture',
    href: '/work/windsor-hardware/',
    imageWebp: `${base}/windsor-hardware/storefront-desktop.webp`,
    imageAvif: `${base}/windsor-hardware/storefront-desktop.avif`,
    alt: 'Windsor Architectural Hardware storefront reference',
    tier: 'selected',
  },
  {
    slug: 'halcyon',
    title: 'Halcyon',
    label: 'Storefront & accounts',
    href: '/work/halcyon/',
    imageWebp: `${base}/halcyon/hero.webp`,
    imageAvif: `${base}/halcyon/hero.avif`,
    alt: 'Halcyon — Studio Almond case study imagery',
    tier: 'selected',
  },
];

/** Case-only visuals (archive tier — not on homepage grid). */
const archiveVisuals: ApprovedVisual[] = [
  {
    slug: 'blunt-umbrellas',
    title: 'BLUNT Umbrellas',
    label: 'Regional storefront updates',
    href: '/work/blunt-umbrellas/',
    imageWebp: `${base}/blunt-umbrellas/collection.webp`,
    imageAvif: `${base}/blunt-umbrellas/collection.avif`,
    alt: 'BLUNT Umbrellas — Studio Almond portfolio imagery',
    tier: 'selected',
  },
];

const allVisuals = [...homeVisuals, ...archiveVisuals];

const idToVisualSlug: Record<string, string> = {
  'baya-furtex-b2b': 'baya',
  'abel-fragrance': 'abel-fragrance',
  'flooring-xtra': 'flooring-xtra',
  'pointer-hound': 'pointer-hound',
  'woodwrights': 'woodwrights',
  'windsor-hardware': 'windsor-hardware',
  'halcyon': 'halcyon',
  'blunt-umbrellas': 'blunt-umbrellas',
};

export function visualForProjectId(id: string): ApprovedVisual | undefined {
  const slug = idToVisualSlug[id] ?? id;
  return allVisuals.find((v) => v.slug === slug) ?? allVisuals.find((v) => v.slug === id);
}