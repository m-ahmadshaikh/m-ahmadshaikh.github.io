export type CaseImage = {
  webp: string;
  avif?: string;
  alt: string;
  caption?: string;
};

const base = '/assets/images/projects';

function img(slug: string, name: string, alt: string, caption?: string): CaseImage {
  return {
    webp: `${base}/${slug}/${name}.webp`,
    avif: `${base}/${slug}/${name}.avif`,
    alt,
    caption,
  };
}

export const caseGalleries: Record<string, CaseImage[]> = {
  'abel-fragrance': [
    img('abel-fragrance', 'storefront-desktop', 'Abel fragrance storefront — desktop home'),
    img('abel-fragrance', 'storefront-mobile', 'Abel fragrance storefront — mobile home'),
    img('abel-fragrance', 'collection', 'Abel fragrance — collection browse', 'Collection merchandising on Shopify Plus.'),
    img('abel-fragrance', 'pdp', 'Abel fragrance product page', 'PDP layout where market-specific shipping modules ship.'),
  ],
  'flooring-xtra': [
    img('flooring-xtra', 'storefront-desktop', 'Flooring Xtra storefront — desktop'),
    img('flooring-xtra', 'storefront-mobile', 'Flooring Xtra — mobile home'),
    img('flooring-xtra', 'collection', 'Flooring Xtra catalog collection', 'Complex SKU surfaces and collection templates.'),
    img('flooring-xtra', 'stores', 'Flooring Xtra store locator', 'Directory and location-aware content.'),
  ],
  'pointer-hound': [
    img('pointer-hound', 'pdp', 'Pointer & Hound product page', 'PDP with breadcrumbs and related product modules.'),
    img('pointer-hound', 'storefront-desktop', 'Pointer & Hound storefront home'),
  ],
};

export function galleryForCase(projectId: string): CaseImage[] {
  return caseGalleries[projectId] ?? [];
}