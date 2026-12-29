/** Site-wide settings. The only module that reads deployment environment variables. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Rami Sample",
  title: "Rami Sample, Architect",
  description:
    "Architecture portfolio: residential, commercial and public projects. Open to positions in Qatar.",
  url: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  ),
  /** Keep false while the content is sample data, so search engines do not index it. */
  isIndexable: false,
} as const;
