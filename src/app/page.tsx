import type { Metadata } from "next";
import { about } from "@/content/about";
import { projectRepository } from "@/content/repository";
import { AboutSection } from "@/features/home/about-section";
import { Hero } from "@/features/home/hero";
import { SelectedWork } from "@/features/home/selected-work";
import { SoftwareGroups } from "@/features/home/software-groups";
import { en } from "@/i18n/en";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [featured, all] = await Promise.all([projectRepository.getFeatured(), projectRepository.getAll()]);

  return (
    <>
      <Hero {...en.hero} />
      <SelectedWork projects={featured} total={all.length} />
      <SoftwareGroups groups={about.software} />
      <AboutSection data={about} />
    </>
  );
}
