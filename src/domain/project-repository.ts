import type { Project, ProjectType } from "./project";

/** Port: pages depend on this, never on where the data lives. */
export interface ProjectRepository {
  getAll(): Promise<Project[]>;
  getBySlug(slug: string): Promise<Project | undefined>;
  getFeatured(): Promise<Project[]>;
  getByType(type: ProjectType): Promise<Project[]>;
  getRelated(slug: string): Promise<Project[]>;
  getTypeCounts(): Promise<{ type: ProjectType; count: number }[]>;
}
