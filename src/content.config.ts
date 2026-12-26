import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * `draft` entries show in `bun dev` and are left out of the build.
 * `sample` marks the starter's example content. `bun run ship-check` fails while any is published.
 */
const flags = {
  draft: z.boolean().default(false),
  sample: z.boolean().default(false),
};

const products = defineCollection({
  loader: glob({ base: "./src/content/products", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      description: z.string().max(170),
      /** USD. 0 means free. Leave out when there is no single price. */
      price: z.number().min(0).optional(),
      priceNote: z.string().optional(),
      cta: z.object({ label: z.string(), href: z.url() }),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      facts: z.array(z.string()).default([]),
      order: z.number().default(100),
      ...flags,
    }),
});

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    ...flags,
  }),
});

const listings = defineCollection({
  loader: file("src/data/listings.json"),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    href: z.url(),
    tags: z.array(z.string()).default([]),
    ...flags,
  }),
});

export const collections = { products, posts, listings };
