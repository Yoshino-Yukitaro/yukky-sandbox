import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/post" }),
  schema: z.object({
    title: z.string(),
    createdAt: z.iso.date(),
    description: z.string(),
    link: z.string(),
    pubDate: z.iso.date(),
    tags: z.array(z.string()).optional().default([]),
  }),
});

const careersCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/careers" }),
  schema: z.object({
    period: z.string(),
    title: z.string(),
    company: z.string().optional(), // Added company field as optional for backward compatibility
    badgeColor: z.enum(["orange", "amber", "yellow"]),
    description: z.string(),
    isFirst: z.boolean().optional(),
    isLast: z.boolean().optional(),
  }),
});

export const collections = {
  post: blogCollection,
  careers: careersCollection,
};
