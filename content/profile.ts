/** Masthead copy on the home page. Approved wording — do not rewrite. */
export const hero = {
  greeting: "Hi, I’m Madhav.",
  role: "Aspiring AI Engineer",
  lede: "Final-year B.Tech IT student in Surat, 22, graduating June 2027. I work on AI systems, the kind that read a document carefully and then have to answer for what they read. Off the clock it’s kabaddi, FPS games, music on in the background. I can cook as well, and I will take any excuse to mention it.",
} as const;

/** The About page story. Every sentence is a fact from his own record. */
export const about = {
  title: "About",
  lede: "Final-year B.Tech IT student in Gujarat. I build RAG and LLM systems in Python, and I like the parts of an AI system you can inspect.",
  paragraphs: [
    "I’m in my final year of a B.Tech in Information Technology at A.D. Patel Institute of Technology (CVM University), graduating June 2027. I build RAG and LLM systems in Python: retrieval pipelines, agentic workflows, and the APIs that serve them. In 2025 I was a grand finalist at Smart India Hackathon.",
    "From May to August 2026 I was an ML Engineer Trainee at Byteztech in Surat. I built a real-time voice AI agent on LiveKit Agents: streaming speech-to-text in, a LangGraph response layer grounded in company knowledge through RAG, and text-to-speech out, with live captions delivered over WebRTC. Tuning that path for low-latency spoken replies was most of the work.",
    "The projects on this site are the part of my record I can point at: a RAG playground that runs seven retrieval strategies side by side, a multimodal dementia screen that fuses handwriting with clinical data, and a policy Q&A tool where every answer carries its page number.",
  ],
  contactCta: "Let’s Talk",
} as const;
