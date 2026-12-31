import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { llmsText, sitePaths } from "@/features/seo/documents";
import { personSchema, projectSchemas, serializeJsonLd } from "@/features/seo/structured-data";

const base = new URL("https://example.com");

describe("SEO documents", () => {
  it("lists every page once", () => {
    const paths = sitePaths(projects);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain("/projects/courtyard-house");
    expect(paths).toContain("/projects/type/residential");
    expect(paths).not.toContain("/projects/type/interior");
  });

  it("flags sample content in llms.txt", () => {
    const text = llmsText({ title: "T", description: "D", base, projects, isSample: true });
    expect(text).toContain("sample data");
    expect(text).toContain("https://example.com/projects/courtyard-house");
  });
});

describe("structured data", () => {
  it("omits placeholder profile links", () => {
    const person = personSchema({ name: "N", jobTitle: "Architect", url: base, profiles: ["https://www.behance.net/"] });
    expect(person).not.toHaveProperty("sameAs");
  });

  it("builds absolute project URLs", () => {
    expect(projectSchemas(projects[0], "N", base)[0]).toHaveProperty("url", "https://example.com/projects/courtyard-house");
  });

  it("cannot break out of the script tag", () => {
    expect(serializeJsonLd({ name: "</script>" })).not.toContain("<");
  });
});
