import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = z.object({
  title: z.string(),
  summary: z.string(),
  label: z.string().optional(),
  order: z.number().int(),
});

// Words In Order: one collection for every post. Files may sit in any subfolder;
// the URL comes from the file name only (/words/<file-name>/), so file names must be unique.
const writing = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/writing',
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    section: reference('sections'),
    series: reference('series').optional(),
    part: z.number().int().positive().optional(),
    // The series opener: shown at the top of the series page and first in series navigation.
    intro: z.boolean().default(false),
    // One of the series' category ids (see src/data/series.yaml). Required when the series defines categories.
    category: z.string().optional(),
    published: z.coerce.date(),
    // Revision history, newest or oldest first. The latest entry sets the version and updated date.
    // Quote versions like '1.10' so YAML keeps them as text.
    changes: z.array(z.object({
      version: z.coerce.string(),
      date: z.coerce.date(),
      note: z.string(),
    })).default([]),
    draft: z.boolean().default(false),
  }),
});

const sections = defineCollection({
  loader: file('src/data/sections.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().int(),
  }),
});

const series = defineCollection({
  loader: file('src/data/series.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: reference('sections'),
    status: z.enum(['ongoing', 'complete']).default('ongoing'),
    categories: z.array(z.object({
      id: z.string(),
      title: z.string(),
      description: z.string().optional(),
    })).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: entry.extend({ repository: z.url().optional() }),
});

const quoteLists = defineCollection({
  loader: glob({ pattern: 'quotes.md', base: './src/content' }),
  schema: z.object({
    quotes: z.array(z.object({
      text: z.string().trim().min(1),
      author: z.string().trim().min(1).optional(),
    })),
  }),
});

export const collections = { writing, sections, series, projects, quoteLists };
