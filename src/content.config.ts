import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*/index.{md,mdx}', base: './src/content/work' }),
  schema: () =>
    z.object({
      title: z.string(),
      summary: z.string(),
      cardLine: z.string(),
      verifiedStaging: z.boolean().default(false),
      role: z.string(),
      context: z.string(),
      coverId: z.enum(['b2b-pricing', 'product-nav', 'fragrance-shipping']),
      coverPhoto: z.string().optional(),
      coverCaption: z.string().optional(),
      coverAlt: z.string(),
      tint: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/)
        .default('#e8e4dc'),
      order: z.number().default(100),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      walkthroughUrl: z.string().url().optional(),
      codeUrl: z.string().url().optional(),
    }),
});

export const collections = { work };