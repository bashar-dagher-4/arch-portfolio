import type { about } from "@/content/about";
import { FactList } from "@/features/projects/fact-list";
import { en } from "@/i18n/en";
import { Container } from "@/ui/container";

export function AboutSection({ data }: { data: typeof about }) {
  const t = en.about;

  return (
    <section id="about" aria-labelledby="about-title">
      <Container className="grid gap-12 py-24 md:grid-cols-2">
        <div>
          <h2 id="about-title" className="font-serif text-3xl">{en.home.about}</h2>
          <p className="mt-5 font-serif text-2xl">{data.statement}</p>
        </div>
        <FactList
          facts={[
            [t.experience, data.experience.map((e) => `${e.role}, ${e.company}, ${e.city}, ${e.period}`).join("; ")],
            [t.education, data.education.map((e) => `${e.degree}, ${e.school}, ${e.year}`).join("; ")],
            [t.languages, data.languages.join(", ")],
          ]}
        />
      </Container>
    </section>
  );
}
