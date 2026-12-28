import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      category: z.enum(['projects', 'cad', 'homelab']),
      tools: z.array(z.string()).default([]),
      cover: image().optional(),
      model: z.string().optional(), // e.g. /models/bracket.glb
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
