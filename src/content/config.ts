import { defineCollection, z } from "astro:content";

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    location: z.string().optional(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
    hideDates: z.boolean().default(false), // true while dates are placeholders
  }),
});

// Projects live in folders: src/content/projects/<category>/<project>/index.md
// The folder decides the section; see CATEGORIES in src/consts.ts.
const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    status: z.enum(["planned", "in-progress", "done"]).default("done"),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    paperURL: z.string().optional(),
  }),
});

export const collections = { work, projects };
