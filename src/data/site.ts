export const site = {
  name: "Thomas Brandon",
  title: "Thomas Brandon - Webflow HTML website template",
  description:
    "Thomas Brandon is a bold scroll-story portfolio template for designers and founders, with case studies, ventures, notes and native Webflow animation built in.",
  email: "hello@thomasbrandon.com",
  location: "Lisbon, Portugal",
  status: "Open for new projects",
  footerStatement: "Designing calm products from Lisbon since 2016.",
  copyright: "© 2026 Thomas Brandon · Lisbon, Portugal",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "X", href: "https://x.com" },
  ],
  /** Third footer column. The original links to template-only pages. */
  extraColumn: {
    title: "Template",
    links: [
      { label: "Instructions", href: "/instructions" },
      { label: "Licenses", href: "/licenses" },
      { label: "Changelog", href: "/changelog" },
      { label: "Style Guide", href: "/style-guide" },
    ],
  },
  poweredBy: { label: "Powered by Webflow", href: "https://webflow.com" },
} as const;

export const nav = [
  { key: "work", label: "Work", href: "/work" },
  { key: "ventures", label: "Ventures", href: "/ventures" },
  { key: "notes", label: "Notes", href: "/notes" },
  { key: "contact", label: "Contact", href: "/#contact" },
] as const;

export const introCallHref = `mailto:${site.email}?subject=Intro%20call`;
