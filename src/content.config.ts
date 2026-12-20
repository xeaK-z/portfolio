import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: file('./src/data/projects.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string()).default([]),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    order: z.number().default(0),
    // Show on the home page as well as the Projects page.
    featured: z.boolean().default(true),
    // Extra bullet points, shown on the Projects page only.
    highlights: z.array(z.string()).default([]),
    // Screenshot: a full URL, or a file in public/projects/ (e.g. "projects/my-app.png").
    image: z.string().optional(),
  }),
});

const books = defineCollection({
  loader: file('./src/data/books.yaml'),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(['reading', 'read', 'want-to-read']),
    // Either a full URL, or a path to an image you put in public/covers/ (e.g. "covers/my-book.jpg").
    cover: z.string().optional(),
    // If there's no `cover`, the ISBN is used to fetch a cover from Open Library.
    isbn: z.string().optional(),
  }),
});

// YAML dates like 2025-06 are strings; parse them as the first of that month (UTC).
const yearMonth = z
  .union([z.string(), z.date()])
  .transform((v) => (v instanceof Date ? v : new Date(`${v}${/^\d{4}-\d{2}$/.test(v) ? '-01' : ''}T00:00:00Z`)))
  .refine((d) => !Number.isNaN(d.valueOf()), { message: 'Use the format YYYY-MM' });

const experience = defineCollection({
  loader: file('./src/data/experience.yaml'),
  schema: z.object({
    role: z.string(),
    organization: z.string(),
    url: z.string().url().optional(),
    location: z.string().optional(),
    start: yearMonth,
    end: yearMonth.optional(),
    highlights: z.array(z.string()).default([]),
    tech: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects, books, experience };
