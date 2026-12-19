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
  lede: "Final-year B.Tech IT student in Surat, 22, graduating June 2027. I work on AI systems, the kind that read a document carefully and then have to answer for what they read. Off the clock it’s kabaddi, FPS games, music on in the background. I can cook as well, and I will take any excuse to mention it.",
} as const;

/** The two paragraphs under the hero on the home page. */
export const homeAbout = {
  paragraphs: [
    "In the summer of 2026 I was an ML Engineer Trainee at Byteztech in Surat, working on a real-time voice agent. The problem I kept coming back to was latency, because a second of delay turns a conversation into a walkie-talkie.",
    "What I took from the degree is a habit of looking at the parts of a system most people skip: the retrieval step, the eval, the mistake the model makes twice. That is usually where the answer is actually decided.",
  ],
  moreLabel: "more about me",
  moreHref: "/about",
} as const;

/** The About page story. Every sentence is a fact from his own record. */
export const about = {
  title: "About",
  lede: "I build AI systems, and I like the parts of them you can inspect.",
  paragraphs: [
    "I’m 22, from Surat, in my last year of B.Tech IT. Most of my week goes into AI systems: the kind that read a document carefully and then have to answer for what they read. Off the clock it’s kabaddi, FPS games and music, and I cook, which is the only thing I do that ends with something to eat.",
    "The degree is a B.Tech in Information Technology at A.D. Patel Institute of Technology (CVM University), finishing in June 2027. What I took from it is a habit of looking at the parts of a system most people skip: the retrieval step, the eval, the mistake the model makes twice. In 2025 I was a grand finalist at Smart India Hackathon.",
    "In the summer of 2026 I was an ML Engineer Trainee at Byteztech in Surat, working on a real-time voice agent. The problem I kept coming back to was latency, because a second of delay turns a conversation into a walkie-talkie.",
  ],
  contactCta: "Let’s Talk",
} as const;
