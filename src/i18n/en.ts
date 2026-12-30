/** All user-facing UI copy. An `ar.ts` with the same shape can be added later. */
export const en = {
  skipToContent: "Skip to content",
  header: {
    navLabel: "Main",
    openMenu: "Menu",
    closeMenu: "Close",
    cv: "Download CV",
    links: [
      { href: "/", label: "Home" },
      { href: "#contact", label: "Contact" },
    ],
  },
  footer: {
    title: "Contact",
    intro: "For positions and project enquiries in Qatar.",
    copy: { idle: "Copy email", done: "Copied", failed: "Select the address to copy" },
  },
  hero: {
    title: "Architecture, drawn with intent.",
    intro:
      "Architect with 6 years across residential, commercial and public projects, from concept sketches to construction documents. Open to positions in Qatar.",
    drawingLabel: "Floor plan, 4:3",
  },
} as const;
