/** Visual evidence for portfolio — tier reflects ownership, not technical difficulty. */
export type VisualTier = 'primary' | 'secondary' | 'tertiary' | 'featured' | 'selected';

export type ApprovedVisual = {
  slug: string;
  title: string;
  label: string;
  href: string;
  imageWebp?: string;
  imageAvif?: string;
  alt: string;
  caption?: string;
  tier: VisualTier;
  /** No storefront/Almond image — text-led card only */
  textOnly?: boolean;
  /** `object-position` when using cover fit */
  imageFocus?: 'top' | 'center';
  /** Contain shows full capture (headers/logos) without slicing */
  imageFit?: 'cover' | 'contain';
  imageAspect?: string;
};

const base = '/assets/images/projects';

export const homeVisuals: ApprovedVisual[] = [
  {
    slug: 'abel-fragrance',
    title: 'Abel Fragrance',
    label: 'Storefront development · Shopify Plus',
    href: '/work/abel-fragrance/',
    imageWebp: `${base}/abel-fragrance/storefront-desktop.webp`,
    imageAvif: `${base}/abel-fragrance/storefront-desktop.avif`,
    alt: 'Abel Fragrance — Studio Almond portfolio imagery',
    caption: 'Shopify storefront development — international shipping modules are one highlight.',
    tier: 'primary',
  },
  {
    slug: 'flooring-xtra',
    title: 'Flooring Xtra',
    label: 'Storefront development · Flooring calculator',
    href: '/work/flooring-xtra/',
    imageWebp: `${base}/flooring-xtra/storefront-desktop.webp`,
    imageAvif: `${base}/flooring-xtra/storefront-desktop.avif`,
    alt: 'Flooring Xtra — Studio Almond portfolio imagery',
    caption: 'Complete storefront — custom flooring calculator, collections, and store directories.',
    tier: 'secondary',
    imageFit: 'contain',
    imageAspect: '16 / 11',
  },
  {
    slug: 'acorn-furniture',
    title: 'Acorn Furniture',
    label: 'Storefront development · Shopify',
    href: '/work/acorn-furniture/',
    imageWebp: `${base}/acorn-furniture/storefront-desktop.webp`,
    imageAvif: `${base}/acorn-furniture/storefront-desktop.avif`,
    alt: 'Acorn Furniture storefront reference',
    caption: 'Complete Shopify storefront development for a furniture catalog.',
    tier: 'tertiary',
    imageFit: 'contain',
    imageAspect: '16 / 11',
  },
  {
    slug: 'blunt-umbrellas',
    title: 'BLUNT Umbrellas',
    label: 'Neo PDP · Bespoke product pages',
    href: '/work/blunt-umbrellas/',
    imageWebp: `${base}/blunt-umbrellas/collection.webp`,
    imageAvif: `${base}/blunt-umbrellas/collection.avif`,
    alt: 'BLUNT Umbrellas — Studio Almond portfolio imagery',
    caption: 'Neo PDP and bespoke PDP templates on regional storefronts.',
    tier: 'featured',
  },
  {
    slug: 'woodwrights',
    title: 'Woodwrights',
    label: 'Bespoke PDPs · Materials · RRP admin',
    href: '/work/woodwrights/',
    imageWebp: `${base}/woodwrights/hero.webp`,
    imageAvif: `${base}/woodwrights/hero.avif`,
    alt: 'Woodwrights — Studio Almond portfolio imagery',
    caption: 'Product experiences and RRP admin — cover uses storefront brand imagery, not app UI.',
    tier: 'featured',
    imageFit: 'contain',
    imageAspect: '16 / 11',
  },
  {
    slug: 'baya',
    title: 'Baya',
    label: 'Commerce engineering · B2B pricing',
    href: '/work/baya-furtex-b2b/',
    alt: 'Baya — text-led (no clean public storefront capture)',
    caption: 'Trade and retail pricing on cards, PDPs, and cart lines.',
    tier: 'selected',
    textOnly: true,
  },
  {
    slug: 'furtex',
    title: 'Furtex',
    label: 'Search & catalog migration',
    href: '/work/baya-furtex-b2b/',
    alt: 'Furtex — text-led (no clean public storefront capture)',
    caption: 'B2B catalog pricing and native search migration support.',
    tier: 'featured',
    textOnly: true,
  },
  {
    slug: 'pointer-hound',
    title: 'Pointer & Hound',
    label: 'Product experience',
    href: '/work/pointer-hound/',
    alt: 'Pointer & Hound — case study',
    caption: 'Breadcrumbs, related products, and collection browse.',
    tier: 'selected',
    textOnly: true,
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
    label: 'Gadget wishlist · Storefront',
    href: '/work/halcyon/',
    imageWebp: `${base}/halcyon/hero.webp`,
    imageAvif: `${base}/halcyon/hero.avif`,
    alt: 'Halcyon — Studio Almond portfolio imagery',
    caption: 'Custom wishlist app, finish selection, and quotation-oriented theme work.',
    tier: 'featured',
  },
  {
    slug: 'heirest',
    title: 'HEIREST',
    label: 'Provenance · Ownership transfer',
    href: '/work/heirest/',
    alt: 'HEIREST — text-led custom app case (no public storefront capture)',
    caption: 'Jewellery provenance app — admin APIs, Airtable operations sync, customer account extensions.',
    tier: 'selected',
    textOnly: true,
  },
];

const allVisuals = [...homeVisuals];

const idToVisualSlug: Record<string, string> = {
  'abel-fragrance': 'abel-fragrance',
  'flooring-xtra': 'flooring-xtra',
  'acorn-furniture': 'acorn-furniture',
  'pointer-hound': 'pointer-hound',
  woodwrights: 'woodwrights',
  'windsor-hardware': 'windsor-hardware',
  halcyon: 'halcyon',
  heirest: 'heirest',
  'blunt-umbrellas': 'blunt-umbrellas',
};

export function visualHasImage(visual: ApprovedVisual): boolean {
  return Boolean(visual.imageWebp) && !visual.textOnly;
}

export function visualForProjectId(id: string): ApprovedVisual | undefined {
  if (id === 'baya-furtex-b2b') return undefined;
  const slug = idToVisualSlug[id] ?? id;
  return allVisuals.find((v) => v.slug === slug) ?? allVisuals.find((v) => v.slug === id);
}