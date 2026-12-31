import { z } from "zod";

export const PROJECT_TYPES = ["residential", "commercial", "public", "interior", "mixed-use"] as const;
export const PHASE_KINDS = ["concept", "plans", "sections", "visualization", "construction", "photography"] as const;
export const PROJECT_STATUSES = ["built", "under-construction", "concept"] as const;
export const MAX_FEATURED = 3;

const text = z.string().trim().min(1);

/** An image without `src` is rendered as a placeholder. */
export const mediaSchema = z.object({
  src: z.string().startsWith("/").optional(),
  alt: text,
  caption: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  fit: z.enum(["cover", "contain"]),
});

const phaseSchema = z.object({
  kind: z.enum(PHASE_KINDS),
  images: z.array(mediaSchema).min(1),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .refine((slug) => slug !== "type", "Reserved by the /projects/type route"),
  title: text,
  type: z.enum(PROJECT_TYPES),
  status: z.enum(PROJECT_STATUSES),
  year: z.number().int().min(1990).max(2100),
  location: text,
  areaM2: z.number().positive(),
  role: text,
  software: z.array(text).min(1),
  summary: text,
  concept: z.object({ statement: text, context: text, response: text }),
  hero: mediaSchema,
  phases: z
    .array(phaseSchema)
    .min(1)
    .refine((phases) => new Set(phases.map((p) => p.kind)).size === phases.length, "Duplicate phase"),
  featured: z.boolean(),
  isSample: z.boolean(),
});

export const projectListSchema = z
  .array(projectSchema)
  .refine((list) => new Set(list.map((p) => p.slug)).size === list.length, "Duplicate slug")
  .refine((list) => list.filter((p) => p.featured).length <= MAX_FEATURED, "Too many featured projects");

export type Media = z.infer<typeof mediaSchema>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectType = Project["type"];
