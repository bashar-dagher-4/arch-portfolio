import Link from "next/link";
import type { Project } from "@/domain/project";
import { ProjectCard } from "@/features/projects/project-card";
import { en } from "@/i18n/en";
import { Container } from "@/ui/container";

export function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section id="work" aria-labelledby="work-title">
      <Container className="pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-3">
          <h2 id="work-title" className="font-serif text-3xl">{en.home.selectedWork}</h2>
          <Link href="/projects" className="inline-flex min-h-11 items-center underline underline-offset-4">
            {en.home.allProjects} ({total})
          </Link>
        </div>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </Container>
    </section>
  );
}
