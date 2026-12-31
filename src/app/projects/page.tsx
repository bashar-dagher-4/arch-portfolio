import type { Metadata } from "next";
import { projectRepository } from "@/content/repository";
import { ProjectsView } from "@/features/projects/projects-view";
import { en } from "@/i18n/en";

export const metadata: Metadata = {
  title: en.projects.title,
  description: en.projects.description,
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const [projects, counts] = await Promise.all([projectRepository.getAll(), projectRepository.getTypeCounts()]);
  return <ProjectsView projects={projects} counts={counts} />;
}
