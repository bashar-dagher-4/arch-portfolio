import type { Project } from "@/domain/project";

export function sitePaths(projects: readonly Project[]) {
  const types = [...new Set(projects.map((p) => p.type))];
  return [
    "/",
    "/projects",
    ...types.map((type) => `/projects/type/${type}`),
    ...projects.map((p) => `/projects/${p.slug}`),
  ];
}

type LlmsInput = { title: string; description: string; base: URL; projects: readonly Project[]; isSample: boolean };

export function llmsText({ title, description, base, projects, isSample }: LlmsInput) {
  const lines = projects.map(
    (p) => `- [${p.title}](${new URL(`/projects/${p.slug}`, base).href}): ${p.summary} ${p.location}, ${p.year}.`,
  );
  const notice = isSample ? ["", "Note: this site currently shows sample data, not real work."] : [];
  return [`# ${title}`, "", `> ${description}`, ...notice, "", "## Projects", "", ...lines, ""].join("\n");
}
