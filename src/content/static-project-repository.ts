import { projectListSchema } from "@/domain/project";
import type { ProjectRepository } from "@/domain/project-repository";
import { featured, newestFirst, ofType, relatedTo, typeCounts } from "@/domain/project-rules";

/** Validates on creation, so invalid content fails loudly instead of rendering. */
export function createStaticProjectRepository(data: unknown): ProjectRepository {
  const projects = projectListSchema.parse(data);

  return {
    getAll: async () => newestFirst(projects),
    getBySlug: async (slug) => projects.find((p) => p.slug === slug),
    getFeatured: async () => featured(projects),
    getByType: async (type) => ofType(projects, type),
    getRelated: async (slug) => relatedTo(projects, slug),
    getTypeCounts: async () => typeCounts(projects),
  };
}
