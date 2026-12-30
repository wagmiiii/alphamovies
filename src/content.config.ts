import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string().default(''),
    category: z.enum(['Commercial', 'Cultural Festivals', 'Weddings', 'Documentaries']),
    year: z.string().default(''),
    vertical: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    video: z.string(),
    poster: z.string(),
    description: z.string().default(''),
  }),
});

export const collections = { work };
