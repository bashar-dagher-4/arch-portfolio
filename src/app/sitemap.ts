import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projectRepository } from "@/content/repository";
import { sitePaths } from "@/features/seo/documents";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return sitePaths(await projectRepository.getAll()).map((path) => ({ url: new URL(path, site.url).href }));
}
