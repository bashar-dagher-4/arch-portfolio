import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/features/projects/project-card";

afterEach(cleanup);

describe("ProjectCard", () => {
  it("keeps one field order for every project", () => {
    const { container } = render(<ProjectCard project={projects[1]} />);
    const terms = [...container.querySelectorAll("dt")].map((t) => t.textContent);
    expect(terms).toEqual(["Type", "Location", "Area", "Role", "Year"]);
    expect(screen.getByText("2,400 m²")).toBeTruthy();
  });

  it("links the title to the project page", () => {
    render(<ProjectCard project={projects[0]} />);
    expect(screen.getByRole("link", { name: projects[0].title }).getAttribute("href")).toBe("/projects/courtyard-house");
  });
});
