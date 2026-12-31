import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Featured "real weddings" & sessions — one markdown file each. Photos live in src/assets/photos/<group>/.
const featured = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/featured" }),
  schema: z.object({
    title: z.string(),
    couple: z.string().optional(),          // e.g. "Emily + John" — fill in when the couple is happy to be named
    kind: z.enum(["Wedding", "Engagement", "Proposal", "Elopement", "Couples"]),
    location: z.string(),                   // town / venue line shown on the card
    date: z.coerce.date(),
    group: z.string(),                      // photo folder name
    cover: z.number().default(1),           // which photo (1-based) is the cover
    also: z.array(z.string()).optional(),   // more photo folders from the same couple, added after the main group
    only: z.array(z.number()).optional(),   // photo numbers in the group that belong to this story (default: all)
    description: z.string(),
    film: z.string().optional(),            // YouTube id of the wedding film
    vendors: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

// Local SEO landing pages ("Clear Lake wedding photographer", …)
const locations = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/locations" }),
  schema: z.object({
    town: z.string(),
    title: z.string(),                      // <title> / H1 keyword phrase
    description: z.string(),
    intro: z.string(),
    spots: z.array(z.object({ name: z.string(), note: z.string() })).default([]),
    nearby: z.array(z.string()).default([]),
    heroGroup: z.string().default("wedding"),
    heroPhoto: z.number().default(1),
    order: z.number().default(50),
  }),
});

// Reviews from couples & families. Only real, approved quotes — files starting with "_" are ignored.
const testimonials = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/testimonials" }),
  schema: z.object({
    names: z.string(),                      // "Kylie + Zack"
    pull: z.string(),                       // short headline quote
    kind: z.enum(["Wedding", "Engagement", "Senior", "Family"]).default("Wedding"),
    rating: z.number().min(1).max(5).default(5),
    group: z.string().optional(),
    photo: z.number().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { featured, locations, testimonials };
