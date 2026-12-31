import type { Metadata } from "next";
import { profile } from "@/config/profile";
import { site } from "@/config/site";
import { about } from "@/content/about";
import { projectRepository } from "@/content/repository";
import { AboutSection } from "@/features/home/about-section";
import { Hero } from "@/features/home/hero";
import { SelectedWork } from "@/features/home/selected-work";
import { SoftwareGroups } from "@/features/home/software-groups";
import { JsonLd } from "@/features/seo/json-ld";
import { personSchema } from "@/features/seo/structured-data";
import { en } from "@/i18n/en";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [featured, all] = await Promise.all([projectRepository.getFeatured(), projectRepository.getAll()]);

  return (
    <>
      <JsonLd
        data={personSchema({
          name: site.name,
          jobTitle: "Architect",
          url: site.url,
          profiles: profile.social.map((item) => item.href),
        })}
      />
      <Hero {...en.hero} />
      <SelectedWork projects={featured} total={all.length} />
      <SoftwareGroups groups={about.software} />
      <AboutSection data={about} />
    </>
  );
}
