import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Keep these in step with src/data/categories.json
export const CATEGORY_IDS = [
  'cybersecurity',
  'homelab',
  'software',
  'engineering',
  'game-dev',
  '3d-printing',
  'hardware',
] as const;

export const STATUS_IDS = ['completed', 'in-progress', 'experimental', 'planned'] as const;

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    // One sentence. Shown on cards and in search results.
    summary: z.string().max(220),
    category: z.enum(CATEGORY_IDS),
    // Extra categories this project should also appear under.
    alsoIn: z.array(z.enum(CATEGORY_IDS)).default([]),
    status: z.enum(STATUS_IDS),
    // "YYYY-MM" or "YYYY". When the work started.
    started: z.string().regex(/^\d{4}(-\d{2})?$/),
    // Date the entry was last checked against real evidence.
    verified: z.coerce.date(),
    tech: z.array(z.string()).default([]),
    // What I personally did. Required: every entry must say it.
    role: z.string(),
    team: z.string().optional(),
    // True when AI coding or design assistants wrote a large share of the code or files.
    aiAssisted: z.boolean().default(false),
    // Third-party code, models or firmware the project builds on.
    builtOn: z.array(z.string()).default([]),
    challenges: z.array(z.string()).default([]),
    results: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    // Include on the generated resume.
    resume: z.boolean().default(false),
    order: z.number().default(100),
    // Drafts build locally with `npm run dev` but never ship. Name them *.draft.md so git ignores them too.
    draft: z.boolean().default(false),
  }),
});

const writeups = defineCollection({
  loader: glob({ base: './src/content/writeups', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(260),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    kind: z.enum(['writeup', 'research', 'ctf', 'notes']).default('writeup'),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writeups };
