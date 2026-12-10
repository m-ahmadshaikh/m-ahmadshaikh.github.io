import Figure from './Figure.astro';
import Stats from './Stats.astro';
import CaseGallerySlice from '@/components/work/CaseGallerySlice.astro';

/** Components available in every case study without an import. */
export const mdxComponents = { Figure, Stats, CaseGallerySlice };
