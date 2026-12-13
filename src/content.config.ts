import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = z.object({
  title: z.string(),
  summary: z.string(),
  label: z.string().optional(),
  order: z.number().int(),
});

const cover = z.object({
  src: z.string().refine((src) => /^\/(?!\/)|^https:\/\//.test(src), 'Use a local path or HTTPS URL'),
  alt: z.string(),
}).optional();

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
    featured: z.boolean().default(false),
    section: reference('sections'),
    series: reference('series').optional(),
    part: z.number().int().positive().optional(),
    // Legacy series introduction. It can appear in the article list without a category.
    intro: z.boolean().default(false),
    // One of the series' category ids (see src/data/series.yaml). Required when the series defines categories.
    category: z.string().optional(),
    cover,
    status: z.enum(['authoring', 'building', 'testing', 'shipped']).optional(),
    published: z.coerce.date().optional(),
    created: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    version: z.string().regex(/^\d+\.\d+(?:\.\d+)?$/).optional(),
    // Revision history, newest or oldest first. The latest entry sets the version and updated date.
    // Quote versions like '1.10' so YAML keeps them as text.
    changes: z.array(z.object({
      version: z.coerce.string(),
      date: z.coerce.date(),
      note: z.string(),
    })).default([]),
    draft: z.boolean().default(false),
  }).superRefine((post, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message });
    const status = post.status ?? (post.draft ? 'authoring' : 'shipped');
    if (status === 'shipped') {
      if (!post.published) issue('published', 'Shipped posts need a publication date.');
      if (post.draft) issue('draft', 'A shipped post cannot be a draft.');
      return;
    }
    if (!post.created && !(post.draft && post.published)) issue('created', 'Unshipped posts need a creation date.');
    if (post.status && post.published) issue('published', 'Only shipped posts have a publication date.');
    if (post.version && !post.version.startsWith('0.')) issue('version', 'Use a 0.x version before shipping.');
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
    cover,
    categories: z.array(z.object({
      id: z.string(),
      title: z.string(),
      description: z.string().optional(),
    })).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: entry.extend({
    featured: z.boolean().default(false),
    repository: z.url().optional(),
  }),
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
