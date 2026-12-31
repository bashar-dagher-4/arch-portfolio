import { projects } from "./projects";
import { createStaticProjectRepository } from "./static-project-repository";

/** Composition point: swap the data source here only. */
export const projectRepository = createStaticProjectRepository(projects);
