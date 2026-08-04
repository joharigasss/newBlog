import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const climateTiming = z.object({
  cold: z.string(),
  mid: z.string(),
  warm: z.string(),
});

const baseArticle = {
  title: z.string(),
  description: z.string().max(160),
  datePublished: z.coerce.date(),
  dateModified: z.coerce.date(),
  draft: z.boolean().default(false),
  pr: z.boolean().default(false),
  heroImage: z.string().optional(),
  heroAlt: z.string().optional(),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
};

const yasai = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/yasai' }),
  schema: z.object({
    ...baseArticle,
    cropName: z.string(),
    cropNameKana: z.string().optional(),
    difficulty: z.enum(['易しい', '普通', 'やや難しい', '難しい']),
    spaceNeeded: z.string(),
    planterOk: z.boolean(),
    family: z.string().optional(),
    sow: climateTiming,
    plant: climateTiming,
    harvest: climateTiming,
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    logEntries: z.array(z.string()).default([]),
    howtoLinks: z.array(z.string()).default([]),
    troubleLinks: z.array(z.string()).default([]),
    calendarMonths: z.array(z.string()).default([]),
  }),
});

const howto = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/howto' }),
  schema: z.object({
    ...baseArticle,
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
  }),
});

const trouble = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/trouble' }),
  schema: z.object({
    ...baseArticle,
    pestNote: z.boolean().default(true),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/tools' }),
  schema: z.object({
    ...baseArticle,
    pr: z.boolean().default(true),
  }),
});

const calendar = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/calendar' }),
  schema: z.object({
    ...baseArticle,
    month: z.number().min(1).max(12),
    sowCrops: z.array(z.string()).default([]),
    plantCrops: z.array(z.string()).default([]),
    harvestCrops: z.array(z.string()).default([]),
  }),
});

const log = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/log' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    datePublished: z.coerce.date(),
    dateModified: z.coerce.date().optional(),
    crop: z.string(),
    weather: z.string(),
    placeholder: z.boolean().default(false),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    datePublished: z.coerce.date(),
    dateModified: z.coerce.date(),
  }),
});

const enYasai = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/en/yasai' }),
  schema: z.object({
    ...baseArticle,
    cropName: z.string(),
    difficulty: z.string(),
    spaceNeeded: z.string(),
    planterOk: z.boolean(),
    sow: climateTiming,
    plant: climateTiming,
    harvest: climateTiming,
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
  }),
});

const enHowto = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/en/howto' }),
  schema: z.object({
    ...baseArticle,
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
  }),
});

const saibai = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ja/saibai' }),
  schema: z.object({
    ...baseArticle,
    methodName: z.string(),
    methodCluster: z.string(),
    difficulty: z.enum(['易しい', '普通', 'やや難しい', '難しい']).optional(),
    spaceNeeded: z.string().optional(),
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    relatedCrops: z.array(z.string()).default([]),
    relatedSaibai: z.array(z.string()).default([]),
  }),
});

export const collections = {
  yasai,
  howto,
  trouble,
  tools,
  calendar,
  log,
  pages,
  saibai,
  enYasai,
  enHowto,
};
