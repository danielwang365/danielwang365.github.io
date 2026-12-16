import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const entries = defineCollection({
  loader: glob({ base: './src/content', pattern: '{projects,writing,creative}/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    date: z.coerce.date().optional(),
    year: z.number().optional(),
    byline: z.string().optional(),
    preview: z.enum(["stalc", "brain", "traces", "ssvep"]).optional(),
    figure: z.string().optional(),
    caption: z.string().optional(),
    order: z.number().optional(),
    links: z.record(z.string()).default({}),
    draft: z.boolean().default(false),
  }),
});

export const collections = { entries };
