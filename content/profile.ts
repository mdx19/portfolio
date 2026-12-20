/** Masthead copy on the home page. Approved wording — do not rewrite. */
export const hero = {
  greeting: "Hi, I’m Madhav.",
  /** One line with a point of view, in the register of "mobile engineer with an artist's eye". */
  subtitle: "I build AI systems that show their work.",
  /** The band at the top of the page: one sentence from the writing, quoted exactly. */
  band: {
    quote:
      "When the answer is wrong, nothing tells you whether the retriever found the wrong chunk or the model ignored the right one.",
    sourceLabel: "from the writing",
    sourceTitle: "four retrieval strategies",
    href: "/writing/four-retrieval-strategies",
  },
  lede: "Final-year B.Tech IT student in Surat, 22, graduating June 2027.",
} as const;

/**
 * The home page used to repeat the about block here, in the same words. The About
 * page carries it now, so this is empty and HomeAbout renders nothing.
 */
export const homeAbout = {
  paragraphs: [] as string[],
  moreLabel: "more about me",
  moreHref: "/about",
} as const;

/** The About page story. Every sentence is a fact from his own record. */
export const about = {
  title: "About",
  lede: "I build AI systems, and I like the parts of them you can inspect.",
  paragraphs: [
    "I’m 22, from Surat, in my last year of B.Tech IT. Most of my week goes into AI systems that read a document carefully and then have to answer for what they read. Off the clock it’s kabaddi, FPS games and music. I cook too, the only thing I do that ends with something to eat.",
    "The degree is from A.D. Patel Institute of Technology (CVM University); I finish in June 2027. What I took from it is a habit of checking the parts most people skip: the retrieval step, the eval, the mistake the model makes twice. In 2025 I was a grand finalist at Smart India Hackathon.",
    "Summer 2026 I was an ML Engineer Trainee at Byteztech in Surat, on a real-time voice agent. What I kept coming back to was latency: a second of delay turns a conversation into a walkie-talkie.",
  ],
  contactCta: "Let’s Talk",
} as const;
