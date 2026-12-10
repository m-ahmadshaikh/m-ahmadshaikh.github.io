import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const involvementType = z.enum([
  'storefront-development',
  'substantial-feature',
  'custom-app',
  'product-experience',
  'ad-hoc',
  'investigation',
]);

const homeTier = z.enum(['primary', 'secondary', 'featured', 'selected', 'archive']);

const work = defineCollection({
  loader: glob({ pattern: '*/index.{md,mdx}', base: './src/content/work' }),
  schema: () =>
    z.object({
      title: z.string(),
      summary: z.string(),
      cardLine: z.string(),
      involvementType: involvementType,
      homeTier: homeTier,
      verifiedStaging: z.boolean().default(false),
      deploymentStatus: z.enum(['deployed', 'staging', 'investigation']).default('staging'),
      role: z.string(),
      context: z.string(),
      coverPhoto: z.string().optional(),
      coverCaption: z.string().optional(),
      coverAlt: z.string().optional(),
      tint: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/)
        .default('#e8e4dc'),
      order: z.number().default(100),
      featured: z.boolean().default(false),
      homepageFeatured: z.boolean().default(false),
      flagship: z.boolean().default(false),
      draft: z.boolean().default(false),
      walkthroughUrl: z.string().url().optional(),
      codeUrl: z.string().url().optional(),
    }),
});

export const collections = { work };