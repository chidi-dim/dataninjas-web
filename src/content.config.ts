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
    // Optional call-to-action shown inside the article, e.g. { href: '/services/data-migration', label: 'Data migration' }
    cta: z.object({ href: z.string(), label: z.string() }).optional(),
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
    year: z.string().optional(),
    result: z.string(),
    summary: z.string(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    quote: z.object({ text: z.string(), name: z.string(), role: z.string() }).optional(),
    tech: z.array(z.string()).default([]),
    // Page this project relates to, e.g. '/services/data-migration' or '/microsoft-fabric/migration'
    related: z.object({ href: z.string(), label: z.string() }).optional(),
    // Fabric offer slug, if the project used one (links the case study from that offer page)
    offer: z.enum(['readiness-assessment', 'migration', 'data-agents', 'managed']).optional(),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights, 'case-studies': caseStudies };
