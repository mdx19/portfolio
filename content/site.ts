/**
 * Site-wide facts: identity, links, metadata.
 * Everything here is either public on his resume or already on his profiles.
 */
export type NavItem = { href: string; label: string };

export const site = {
  name: "Madhav Chotaliya",
  initials: "MC",
  kicker: "AI engineer",
  location: "Surat, India",
  title: "Madhav Chotaliya — AI engineer",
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

/** Absolute site URL. Share images and canonical links need an absolute URL;
    a relative /og.png is ignored by most previewers. */
export const siteUrl = "https://madhav-chotaliya.vercel.app";

/** The share card in public/og.png: 1200x630, the size LinkedIn and WhatsApp
    both crop from. Rendered from the site's own type and art. */
export const shareImage = {
  url: `${siteUrl}/og.png`,
  width: 1200,
  height: 630,
  alt: "Madhav Chotaliya, AI/ML engineer in Surat, India",
};

/**
 * Open Graph and Twitter fields every page repeats. Next replaces a parent's
 * whole openGraph object when a child sets one, so a page that only sets a
 * title would otherwise lose the card; passing both here keeps og:image,
 * og:title, og:description and twitter:card on every page.
 */
export function shareMeta(title: string, description: string) {
  return {
    openGraph: {
      type: "website" as const,
      title,
      description,
      siteName: site.name,
      locale: "en_IN",
      url: siteUrl,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [shareImage.url],
    },
  };
}
