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

/** Full sets keyed by case id */
export const caseGalleries: Record<string, CaseImage[]> = {
  'abel-fragrance': [
    img('abel-fragrance', 'collection', 'Abel Fragrance — Studio Almond portfolio frame', 'Published Almond case imagery (authorized reuse).'),
    img('abel-fragrance', 'pdp', 'Abel Fragrance — Studio Almond portfolio frame', 'Product template work — one contribution area.'),
    img('abel-fragrance', 'storefront-mobile', 'Abel Fragrance — Studio Almond portfolio frame', 'Mobile composition from Almond case study.'),
  ],
  'flooring-xtra': [
    img('flooring-xtra', 'collection', 'Flooring Xtra — catalog collection', 'Collection filters and SKU density.'),
    img('flooring-xtra', 'pdp', 'Flooring Xtra product page', 'Variant and product architecture on PDP.'),
    img(
      'flooring-xtra',
      'store-directory',
      'Flooring Xtra store directory',
      'Directory-related frame from Studio Almond Flooring Xtra case (authorized).',
    ),
    img('flooring-xtra', 'storefront-mobile', 'Flooring Xtra — mobile home', 'Mobile category entry points.'),
  ],
  'pointer-hound': [
    img('pointer-hound', 'pdp', 'Pointer & Hound product page', 'Breadcrumbs and product detail layout.'),
    img('pointer-hound', 'collection', 'Pointer & Hound collection', 'Collection browse with campaign landing paths.'),
  ],
};

export function galleryForCase(projectId: string): CaseImage[] {
  return caseGalleries[projectId] ?? [];
}

export function gallerySlice(projectId: string, names: string[]): CaseImage[] {
  const all = caseGalleries[projectId] ?? [];
  return all.filter((image) => names.some((n) => image.webp.includes(`/${n}.webp`)));
}