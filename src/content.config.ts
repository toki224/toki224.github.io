import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      featured: z.boolean().default(false),
      period: z.string(),
      tech: z.array(z.string()),
      image: image().optional(),
      imageAlt: z.string().optional(),
      github: z.url().optional(),
      demo: z.url().optional(),
    }),
});

export const collections = { works };
