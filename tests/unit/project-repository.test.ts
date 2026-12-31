import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { createStaticProjectRepository } from "@/content/static-project-repository";
import { PHASE_KINDS } from "@/domain/project";

const repository = createStaticProjectRepository(projects);

describe("ProjectRepository", () => {
  it("returns every project, newest first", async () => {
    const years = (await repository.getAll()).map((p) => p.year);
    expect(years).toEqual([2025, 2024, 2023, 2022]);
  });

  it("finds by slug and returns undefined for unknown ones", async () => {
    expect((await repository.getBySlug("courtyard-house"))?.title).toBe("Courtyard House");
    expect(await repository.getBySlug("missing")).toBeUndefined();
  });

  it("relates projects of the same type, excluding the current one", async () => {
    expect((await repository.getRelated("courtyard-house")).map((p) => p.slug)).toEqual(["terrace-apartments"]);
    expect(await repository.getRelated("missing")).toEqual([]);
  });

  it("filters by type and counts only used types", async () => {
    expect(await repository.getByType("interior")).toEqual([]);
    expect(await repository.getTypeCounts()).toEqual([
      { type: "residential", count: 2 },
      { type: "commercial", count: 1 },
      { type: "public", count: 1 },
    ]);
  });

  it("has complete sample content", async () => {
    expect(await repository.getFeatured()).toHaveLength(3);
    for (const p of projects) expect(p.phases.map((x) => x.kind)).toEqual([...PHASE_KINDS]);
  });
});

describe("content validation", () => {
  const [first] = projects;

  it.each([
    ["a duplicate slug", [first, first]],
    ["an empty title", [{ ...first, title: " " }]],
    ["no images in a phase", [{ ...first, phases: [{ kind: "plans", images: [] }] }]],
    ["too many featured", [1, 2, 3, 4].map((n) => ({ ...first, slug: `p-${n}` }))],
  ])("rejects %s", (_, data) => {
    expect(() => createStaticProjectRepository(data)).toThrow();
  });
});
