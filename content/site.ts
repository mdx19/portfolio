/**
 * Site-wide facts: identity, links, metadata.
 * Everything here is either public on his resume or already on his profiles.
 */
export type NavItem = { href: string; label: string };

export const site = {
  name: "Madhav Chotaliya",
  initials: "MC",
  kicker: "Aspiring AI Engineer",
  location: "Surat, India",
  title: "Madhav Chotaliya — Aspiring AI Engineer",
  description:
    "Final-year B.Tech IT student in Surat, Gujarat. Builds RAG and LLM systems in Python: retrieval pipelines, agentic workflows, and the APIs that serve them. Smart India Hackathon 2025 grand finalist.",
  ogDescription:
    "RAG and LLM systems in Python. Selected work: RAG Arena, Neuro Trace, Policy Q&A Assistant.",
  email: "madhavchotaliya319@gmail.com",
  github: "https://github.com/mdx19",
  githubLabel: "github.com/mdx19",
  linkedin: "https://www.linkedin.com/in/madhav-chotaliya-011a66307/",
  linkedinLabel: "LinkedIn",
  /** Served from public/ — the phone-free resume PDF. */
  resumePath: "/MadhavChotaliya.pdf",
  footerNote: "Designed and built by Madhav Chotaliya",
  /** Shown for a moment after a theme switch, next to the avatar. The line
      follows the direction of the switch, so going back reads as a change. */
  themeNoteToLight: "Same site, different light.",
  themeNoteToDark: "Same site, lights off.",
} as const;

export const nav: NavItem[] = [
  { href: "/projects", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
];
