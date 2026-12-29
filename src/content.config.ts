import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      date: z.coerce.date(),
      category: z.enum(['projects', 'cad', 'homelab']),
      also: z.array(z.enum(['projects', 'cad', 'homelab'])).default([]), // extra tabs to list it under
      tools: z.array(z.string()).default([]),
      cover: image().optional(),
      thumb: image().optional(), // list picture, if it should differ from the cover
      model: z.string().optional(), // e.g. /models/bracket.glb
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
