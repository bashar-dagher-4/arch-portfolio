import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectRepository } from "@/content/repository";
import { ProjectDetail } from "@/features/projects/project-detail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await projectRepository.getAll()).map(({ slug }) => ({ slug }));
}

const findProject = async ({ params }: Props) =>
  (await projectRepository.getBySlug((await params).slug)) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await findProject(props);
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  return <ProjectDetail project={project} related={await projectRepository.getRelated(project.slug)} />;
}
