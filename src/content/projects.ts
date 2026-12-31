/** SAMPLE DATA. Every name, place and figure here is invented. */
import type { Media, Project } from "@/domain/project";

const photo = (alt: string, caption: string): Media => ({ alt, caption, width: 1600, height: 1000, fit: "cover" });
const drawing = (alt: string, caption: string): Media => ({ alt, caption, width: 1600, height: 1200, fit: "contain" });

const phasesFor = (name: string): Project["phases"] => [
  { kind: "concept", images: [drawing(`${name}: concept sketch`, "First massing and orientation study")] },
  {
    kind: "plans",
    images: [
      drawing(`${name}: ground floor plan`, "Ground floor plan"),
      drawing(`${name}: upper floor plan`, "Upper floor plan"),
    ],
  },
  { kind: "sections", images: [drawing(`${name}: section and elevation`, "Section and main elevation")] },
  { kind: "visualization", images: [photo(`${name}: exterior rendering`, "Exterior view in afternoon light")] },
  { kind: "construction", images: [photo(`${name}: construction site`, "Structure during construction")] },
  { kind: "photography", images: [photo(`${name}: finished building`, "Completed building")] },
];

type Seed = Omit<Project, "hero" | "phases" | "isSample">;

const project = (seed: Seed): Project => ({
  ...seed,
  hero: photo(`${seed.title}: main view`, seed.summary),
  phases: phasesFor(seed.title),
  isSample: true,
});

export const projects: Project[] = [
  project({
    slug: "courtyard-house", title: "Courtyard House", type: "residential", status: "built",
    year: 2025, location: "Homs", areaM2: 320, role: "Design architect", software: ["Revit", "Lumion"],
    summary: "A family house arranged around a shaded courtyard.",
    concept: {
      statement: "The courtyard is the main room of the house.",
      context: "A narrow urban plot with hot summers and close neighbours.",
      response: "Rooms open inward, which brings daylight and cross ventilation while keeping privacy.",
    },
    featured: true,
  }),
  project({
    slug: "olive-market-hall", title: "Olive Market Hall", type: "commercial", status: "under-construction",
    year: 2024, location: "Damascus", areaM2: 2400, role: "Project architect", software: ["Revit", "Navisworks", "Enscape"],
    summary: "A covered market with a ventilated timber roof.",
    concept: {
      statement: "One roof shelters many small traders.",
      context: "An open street market exposed to sun and rain.",
      response: "A raised roof on a regular grid lets hot air escape and keeps stalls flexible.",
    },
    featured: true,
  }),
  project({
    slug: "neighbourhood-library", title: "Neighbourhood Library", type: "public", status: "concept",
    year: 2023, location: "Aleppo", areaM2: 1150, role: "Concept designer", software: ["SketchUp", "V-Ray"],
    summary: "A small library with a reading garden.",
    concept: {
      statement: "Reading should be visible from the street.",
      context: "A dense district with few public indoor spaces.",
      response: "A glazed ground floor faces a planted garden, with quiet rooms above.",
    },
    featured: true,
  }),
  project({
    slug: "terrace-apartments", title: "Terrace Apartments", type: "residential", status: "built",
    year: 2022, location: "Latakia", areaM2: 3800, role: "BIM coordinator", software: ["Revit", "AutoCAD", "Navisworks"],
    summary: "Stepped apartments that follow a coastal slope.",
    concept: {
      statement: "Every home gets an outdoor room.",
      context: "A steep site facing the sea.",
      response: "Stepping each floor back turns the roof below into a terrace.",
    },
    featured: false,
  }),
];
