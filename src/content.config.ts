import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sectionSchema = z.object({
  heading: z.string().optional(),
  text: z.string().optional(),
  image: z.string().nullable().optional(),
  imageUrl: z.string().nullable().optional(),
  layout: z.enum(['full-width', 'text-left', 'text-right']).default('full-width'),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    year: z.number().int(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().nullable().optional(),
    coverImageUrl: z.string().nullable().optional(),
    contentSections: z.array(sectionSchema).default([]),
  }),
});

const artworks = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/artworks' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    year: z.number().int(),
    tags: z.array(z.string()).default([]),
    image: z.string().nullable().optional(),
    imageUrl: z.string().nullable().optional(),
  }),
});

export const collections = { projects, artworks };
