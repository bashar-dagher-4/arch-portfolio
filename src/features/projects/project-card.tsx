import Link from "next/link";
import type { Project } from "@/domain/project";
import { en } from "@/i18n/en";
import { MediaFrame } from "@/ui/media";
import { FactList } from "./fact-list";
import { formatArea } from "./format";

export function ProjectCard({ project }: { project: Project }) {
  const { fields, types } = en.projects;

  return (
    <article className="grid gap-6 border-b border-rule py-10 md:grid-cols-[1fr_3fr] md:gap-10">
      <div>
        <h3 className="mb-5 font-serif text-2xl">
          <Link href={`/projects/${project.slug}`} className="hover:underline">
            {project.title}
          </Link>
        </h3>
        <FactList
          facts={[
            [fields.type, types[project.type]],
            [fields.location, project.location],
            [fields.area, formatArea(project.areaM2)],
            [fields.role, project.role],
            [fields.year, String(project.year)],
          ]}
        />
      </div>
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true">
        <MediaFrame media={project.hero} />
      </Link>
    </article>
  );
}
