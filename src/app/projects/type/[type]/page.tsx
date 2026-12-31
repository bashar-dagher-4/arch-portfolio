import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectRepository } from "@/content/repository";
import { PROJECT_TYPES } from "@/domain/project";
import { ProjectsView } from "@/features/projects/projects-view";
import { en } from "@/i18n/en";

type Props = { params: Promise<{ type: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await projectRepository.getTypeCounts()).map(({ type }) => ({ type }));
}

const parseType = async ({ params }: Props) => {
  const { type } = await params;
  return PROJECT_TYPES.find((t) => t === type) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const type = await parseType(props);
  return {
    title: `${en.projects.types[type]} ${en.projects.title.toLowerCase()}`,
    description: en.projects.description,
    alternates: { canonical: `/projects/type/${type}` },
  };
}

export default async function ProjectTypePage(props: Props) {
  const type = await parseType(props);
  const [projects, counts] = await Promise.all([projectRepository.getByType(type), projectRepository.getTypeCounts()]);
  return <ProjectsView projects={projects} counts={counts} active={type} />;
}
