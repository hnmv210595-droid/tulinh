import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    menuLabel: z.string(),
    metaTitle: z.string().max(70),
    metaDescription: z.string().max(170),
    keyword: z.string(),
    serviceType: z.string(),
    summary: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    order: z.number().default(99),
    main: z.boolean().default(false),
    faq,
    relatedPosts: z.array(z.string()).default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().max(70),
    metaDescription: z.string().max(170),
    keyword: z.string(),
    category: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string(),
    imageAlt: z.string(),
    excerpt: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    faq,
    relatedServices: z.array(z.string()).default([]),
    relatedPosts: z.array(z.string()).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().max(70),
    metaDescription: z.string().max(170),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categories' }),
  schema: z.object({ name: z.string(), description: z.string(), order: z.number().default(99) }),
});

export const collections = { services, posts, pages, categories };
