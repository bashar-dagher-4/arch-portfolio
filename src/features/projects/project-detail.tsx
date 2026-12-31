import type { Project } from "@/domain/project";
import { PHASE_KINDS } from "@/domain/project";
import { en } from "@/i18n/en";
import { Container } from "@/ui/container";
import { MediaFrame } from "@/ui/media";
import { FactList } from "./fact-list";
import { formatArea } from "./format";
import { ProjectCard } from "./project-card";

export function ProjectDetail({ project, related }: { project: Project; related: Project[] }) {
  const t = en.projects;
  // Canonical order, whatever order the content was written in.
  const phases = PHASE_KINDS.flatMap((kind) => project.phases.filter((p) => p.kind === kind));

  return (
    <Container className="pt-16 pb-24">
      <article>
        <header className="mb-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-muted">{t.sample}</p>
            <h1 className="font-serif text-4xl font-medium md:text-5xl">{project.title}</h1>
            <p className="mt-5 max-w-md text-lg">{project.summary}</p>
          </div>
          <FactList
            facts={[
              [t.fields.type, t.types[project.type]],
              [t.fields.location, project.location],
              [t.fields.area, formatArea(project.areaM2)],
              [t.fields.role, project.role],
              [t.fields.year, String(project.year)],
              [t.fields.status, t.statuses[project.status]],
              [t.fields.software, project.software.join(", ")],
            ]}
          />
        </header>
        <MediaFrame media={project.hero} priority />

        <section aria-labelledby="concept-title" className="max-w-2xl py-16">
          <h2 id="concept-title" className="font-serif text-3xl">{t.concept.title}</h2>
          <p className="mt-4 font-serif text-2xl">{project.concept.statement}</p>
          <h3 className="mt-8 font-semibold">{t.concept.context}</h3>
          <p>{project.concept.context}</p>
          <h3 className="mt-5 font-semibold">{t.concept.response}</h3>
          <p>{project.concept.response}</p>
        </section>

        <nav aria-label={t.phaseNav} className="flex flex-wrap gap-x-7 border-y border-ink">
          {phases.map((p) => (
            <a key={p.kind} href={`#phase-${p.kind}`} className="inline-flex min-h-11 items-center hover:underline">
              {t.phases[p.kind]}
            </a>
          ))}
        </nav>

        {phases.map((phase) => (
          <section key={phase.kind} id={`phase-${phase.kind}`} aria-labelledby={`phase-${phase.kind}-title`} className="border-b border-rule py-12">
            <h2 id={`phase-${phase.kind}-title`} className="mb-6 font-serif text-3xl">{t.phases[phase.kind]}</h2>
            <div className={`grid items-start gap-6 ${phase.images.length > 1 ? "md:grid-cols-2" : ""}`}>
              {phase.images.map((media) => (
                <figure key={media.alt}>
                  <MediaFrame media={media} />
                  <figcaption className="mt-2 text-muted">{media.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="pt-16">
          <h2 id="related-title" className="border-b border-ink pb-3 font-serif text-3xl">{t.related}</h2>
          {related.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </section>
      )}
    </Container>
  );
}
