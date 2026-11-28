import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts: add a Markdown file to src/content/insights/ to publish.
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.enum(['Fabric', 'AI', 'Migration', 'Governance', 'Analytics']),
    author: z.string().default('DataNinjas'),
    readMinutes: z.number().optional(),
    cta: z.enum(['fabric-readiness-assessment', 'data-migration', 'talk-to-your-data', 'managed-fabric']).optional(),
    draft: z.boolean().default(false),
  }),
});

// Case studies: add a Markdown file to src/content/case-studies/ to publish.
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    sector: z.string(),
    service: z.enum(['platform', 'migration', 'ai']),
    serviceLabel: z.string(),
    year: z.string(),
    result: z.string(),
    summary: z.string(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    quote: z.object({ text: z.string(), name: z.string(), role: z.string() }).optional(),
    tech: z.array(z.string()).default([]),
    offer: z.enum(['fabric-readiness-assessment', 'data-migration', 'talk-to-your-data', 'managed-fabric']).optional(),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights, 'case-studies': caseStudies };
