import Link from "next/link";
import type { Project, ProjectType } from "@/domain/project";
import { en } from "@/i18n/en";
import { Container } from "@/ui/container";
import { ProjectCard } from "./project-card";

type ProjectsViewProps = {
  projects: Project[];
  counts: { type: ProjectType; count: number }[];
  active?: ProjectType;
};

export function ProjectsView({ projects, counts, active }: ProjectsViewProps) {
  const { title, filterLabel, all, types } = en.projects;
  const total = counts.reduce((sum, c) => sum + c.count, 0);
  const filters = [
    { href: "/projects", label: all, count: total, current: !active },
    ...counts.map((c) => ({
      href: `/projects/type/${c.type}`,
      label: types[c.type],
      count: c.count,
      current: c.type === active,
    })),
  ];

  return (
    <Container className="pt-16 pb-24">
      <h1 className="font-serif text-4xl font-medium md:text-5xl">{title}</h1>
      <nav aria-label={filterLabel} className="mt-8 flex flex-wrap gap-x-7 border-b border-ink">
        {filters.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            aria-current={f.current ? "page" : undefined}
            className="inline-flex min-h-11 items-center border-b-2 border-transparent aria-[current=page]:border-accent aria-[current=page]:font-semibold"
          >
            {f.label} ({f.count})
          </Link>
        ))}
      </nav>
      <h2 className="sr-only">{active ? types[active] : all}</h2>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </Container>
  );
}
