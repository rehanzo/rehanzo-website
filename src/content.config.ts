// Content collections: tells Astro where the blog posts are and what their
// front matter must look like. A post with a missing title or an unknown
// category fails the build instead of silently rendering wrong.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  // Markdown and MDX share metadata, URLs, listings, and the RSS feed.
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().trim().min(1),
    date: z.coerce.date(),
    illustration: z.string().regex(/^[^/\\]+\.(png|jpe?g|webp)$/i).optional(),
    categories: z.array(z.enum(["tech", "life", "music", "collections"])),
  }),
});

export const collections = { blog };
