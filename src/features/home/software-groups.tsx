import { en } from "@/i18n/en";
import { Container } from "@/ui/container";

type Group = { group: string; tools: readonly string[] };

export function SoftwareGroups({ groups }: { groups: readonly Group[] }) {
  return (
    <section aria-labelledby="software-title" className="bg-band py-20 text-on-band">
      <Container>
        <h2 id="software-title" className="font-serif text-3xl">{en.home.software}</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-3">
          {groups.map(({ group, tools }) => (
            <div key={group}>
              <h3 className="border-b border-on-band/40 pb-3 font-serif text-xl">{group}</h3>
              <ul className="mt-3 leading-loose">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
