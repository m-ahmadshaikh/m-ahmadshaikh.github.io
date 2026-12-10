import Figure from './Figure.astro';
import VideoFigure from './VideoFigure.astro';
import Stats from './Stats.astro';
import CaseGallerySlice from '@/components/work/CaseGallerySlice.astro';

/** Components available in every case study without an import. */
export const mdxComponents = { Figure, VideoFigure, Stats, CaseGallerySlice };
