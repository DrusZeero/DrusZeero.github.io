import { defineCollection, z } from "astro:content";

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    location: z.string().optional(),
    dateStart: z.coerce.date(),
    // A full date, a bare year ("2026", shown as is) or text such as "Present".
    dateEnd: z.union([z.string().regex(/^\d{4}$/), z.coerce.date(), z.string()]),
    hideDates: z.boolean().default(false), // true while dates are placeholders
  }),
});

// Projects live in folders: src/content/projects/<category>/<project>/index.md
// The folder decides the section; see CATEGORIES in src/consts.ts.
const projects = defineCollection({
  type: "content",
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Optional text shown instead of the year, e.g. "Feb – Jul 2027".
    period: z.string().optional(),
    // ongoing = still being worked on; closed = finished.
    status: z.enum(["ongoing", "closed"]).default("closed"),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    paperURL: z.string().optional(),
    // Reports, slides or posters, served from public/docs/. e.g. { label: "Report", href: "/docs/x/report.pdf", note: "PDF, 2 pages" }
    documents: z.array(z.object({ label: z.string(), href: z.string(), note: z.string().optional() })).default([]),
    // Picture under the title on the project page: an image next to index.md, or one of the site's illustrations.
    cover: image().optional(),
    coverAlt: z.string().optional(),
    figure: z.enum(["pose", "ergo", "inspection", "nodule", "agents", "assembly"]).optional(),
    // Optional big number on the card, e.g. { value: "98.7%", label: "defect recall" }. Real numbers only.
    metric: z.object({ value: z.string(), label: z.string() }).optional(),
    // Optional organisation tile, e.g. { short: "BBE", name: "BBE Engineering", color: "#0f4c81" }.
    org: z.object({ short: z.string(), name: z.string(), color: z.string() }).optional(),
  }),
});

export const collections = { work, projects };
