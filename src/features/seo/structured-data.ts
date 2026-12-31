import type { Project } from "@/domain/project";

type Person = { name: string; jobTitle: string; url: URL; profiles: readonly string[] };

export function personSchema({ name, jobTitle, url, profiles }: Person) {
  // A bare network home page is a placeholder, not this person's profile.
  const sameAs = profiles.filter((href) => new URL(href).pathname !== "/");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    url: url.href,
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function projectSchemas(project: Project, author: string, base: URL) {
  const url = new URL(`/projects/${project.slug}`, base).href;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary,
      url,
      dateCreated: String(project.year),
      locationCreated: { "@type": "Place", name: project.location },
      creator: { "@type": "Person", name: author },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Projects", item: new URL("/projects", base).href },
        { "@type": "ListItem", position: 2, name: project.title, item: url },
      ],
    },
  ];
}

/** Escapes "<" so content can never close the script tag. */
export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
