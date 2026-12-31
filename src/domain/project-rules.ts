import { PROJECT_TYPES, type Project, type ProjectType } from "./project";

export const newestFirst = (projects: readonly Project[]) => [...projects].sort((a, b) => b.year - a.year);

export const featured = (projects: readonly Project[]) => newestFirst(projects).filter((p) => p.featured);

export const ofType = (projects: readonly Project[], type: ProjectType) =>
  newestFirst(projects).filter((p) => p.type === type);

/** Other projects of the same type. An unknown slug has no relatives. */
export function relatedTo(projects: readonly Project[], slug: string, limit = 3) {
  const current = projects.find((p) => p.slug === slug);
  if (!current) return [];
  return ofType(projects, current.type)
    .filter((p) => p.slug !== slug)
    .slice(0, limit);
}

/** Only types that have projects, so the filter never links to an empty page. */
export const typeCounts = (projects: readonly Project[]) =>
  PROJECT_TYPES.map((type) => ({ type, count: ofType(projects, type).length })).filter((t) => t.count > 0);
