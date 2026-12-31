import { site } from "@/config/site";
import { projectRepository } from "@/content/repository";
import { llmsText } from "@/features/seo/documents";

export const dynamic = "force-static";

export async function GET() {
  const projects = await projectRepository.getAll();
  const body = llmsText({
    title: site.title,
    description: site.description,
    base: site.url,
    projects,
    isSample: projects.some((p) => p.isSample),
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
