/** SAMPLE DATA for the About and Software sections. */
export const about = {
  statement: "Design that answers the site, the climate and the people who will use it.",
  experience: [{ company: "Sample Studio", city: "Damascus", period: "2020 to 2026", role: "Architect" }],
  education: [{ degree: "B.Arch", school: "Sample University", year: 2020 }],
  languages: ["Arabic", "English"],
  software: [
    { group: "BIM & Drafting", tools: ["Autodesk Revit", "AutoCAD", "Navisworks", "Civil 3D"] },
    { group: "3D & Visualization", tools: ["SketchUp", "3ds Max", "Lumion", "V-Ray", "Enscape"] },
    { group: "Graphics & Management", tools: ["Photoshop", "InDesign", "Illustrator", "MS Project"] },
  ],
} as const;
