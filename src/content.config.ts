import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A year and month, e.g. "2021-04". Ordering and display both derive from it. */
const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'expected YYYY-MM');

/** One title held at a company. `end: null` means current. */
const role = z
  .object({ title: z.string(), start: yearMonth, end: yearMonth.nullable() })
  .refine((r) => r.end === null || r.end >= r.start, { message: 'role ends before it starts' });

/** One company, with every title held there (newest first), so promotions read as a progression. */
const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    company: z.string(),
    location: z.string(),
    roles: z.array(role).min(1),
    summary: z.string(),
    highlights: z.array(z.string()).min(1),
  }),
});

const recognition = defineCollection({
  loader: file('src/data/recognition.yaml'),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    year: z.number().int().min(1990).max(2100),
    description: z.string(),
    quote: z.string().optional(),
    quoteBy: z.string().optional(),
  }),
});

const highlights = defineCollection({
  loader: file('src/data/highlights.yaml'),
  schema: z.object({
    metric: z.string(),
    text: z.string(),
    order: z.number().int(),
  }),
});

const work = defineCollection({
  loader: file('src/data/work.yaml'),
  schema: z.object({ title: z.string(), text: z.string(), order: z.number().int() }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    name: z.string(),
    text: z.string(),
    tags: z.array(z.string()).min(1),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    order: z.number().int(),
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.object({
    degree: z.string(),
    school: z.string(),
    year: z.number().int().min(1990).max(2100),
  }),
});

const certifications = defineCollection({
  loader: file('src/data/certifications.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      issuer: z.string(),
      issued: yearMonth.optional(),
      verifyUrl: z.url().optional(),
      badge: image().optional(),
      order: z.number().int(),
    }),
});

const skills = defineCollection({
  loader: file('src/data/skills.yaml'),
  schema: z.object({
    category: z.string(),
    items: z.array(z.string()).min(1),
    order: z.number().int(),
  }),
});

/** One Markdown file per post; the file name is the URL: /blog/<file name>/ */
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Used on the blog page, in search results, in link previews and in the feed. */
    description: z.string(),
    /** When work on the project began. Shown instead of `published`, and orders the blog page. `published` stays the real posting date. */
    started: z.coerce.date().optional(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { blog, experience, work, projects, highlights, education, certifications, skills, recognition };
