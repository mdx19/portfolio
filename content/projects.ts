/**
 * Project content.
 *
 * `tagline`, `problem`, `summary` and `stack` came from the signed-off card copy.
 * On 2026-12-19 the Neuro Trace and Policy Q&A entries were corrected against the
 * code in their repos, because the original copy claimed a Dockerfile, an XGBoost
 * fusion and a FastAPI service that are not there:
 *   - Neuro Trace: the ensemble averages the CNN and MLP probabilities when both
 *     are confident and otherwise takes the more confident branch; there is no
 *     XGBoost meta-classifier and no Dockerfile, and the API is uvicorn.
 *   - Policy Q&A: standard library only, no framework, run through run.py.
 * `howItWorks` is copy for the per-project pages, written only from the public
 * repo code and READMEs and his record.
 *
 * The `stack` array feeds both the card pills and the detail-page stack list,
 * so editing it here changes both.
 */
export type Project = {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  problem: string;
  summary: string;
  stack: string[];
  codeUrl: string;
  liveUrl?: string;
  /** Detail page: ordered steps of how the thing actually works. */
  howItWorks: string[];
};

export const projects: Project[] = [
  {
    slug: "rag-arena",
    name: "RAG Arena",
    badge: "RA",
    tagline:
      "A self-hosted playground for comparing retrieval strategies on your own documents.",
    problem:
      "Retrieval is where RAG systems fail quietly, and most demos give you one pipeline with no way to see why an answer came out the way it did.",
    summary:
      "Upload a document set and run a question through seven retrieval strategies side by side, including Naive, Hybrid, CRAG and Parent-Document. Every run exposes its pipeline trace, with the chunks it retrieved and the answer it produced, so the difference between strategies is something you read instead of guess. FastAPI and ChromaDB underneath, with pluggable LLM providers.",
    stack: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Naive RAG",
      "Hybrid RAG",
      "CRAG",
      "Parent-Document",
    ],
    codeUrl: "https://github.com/mdx19/RAG-ARENA",
    howItWorks: [
      "Upload one or more files into a named data source. PDF, DOCX, TXT, Markdown, HTML and CSV are parsed, chunked and indexed, and a single data source can hold many files.",
      "Create a pipeline by picking a retrieval strategy and attaching one or more data sources. Naive RAG chunks, embeds and runs a vector search. Hybrid RAG fuses dense and sparse retrieval. CRAG grades the retrieved documents for relevance and falls back to web search. Parent-Document retrieves small child chunks and returns the larger parent chunk for context.",
      "Bring your own provider keys: OpenAI, Anthropic, Gemini, OpenRouter, or a local Ollama model. Keys are encrypted at rest and only ever shown masked in the interface.",
      "Ask a question and read the answer next to its evidence, with the chunks that were retrieved and a step-by-step trace of the pipeline that produced it.",
      "The repo also ships vectorless BM25, rerank and contextual pipelines, so the same question can be run through every strategy over the same documents.",
    ],
  },
  {
    slug: "neuro-trace",
    name: "Neuro Trace",
    badge: "NT",
    tagline:
      "Multimodal dementia detection that reads handwriting and clinical measurements together.",
    problem:
      "Cognitive screening usually rests on one kind of evidence. This model combines two.",
    summary:
      "A CNN reads handwriting images while an MLP reads 36 clinical features, and the two predictions are fused into one: averaged when both branches are confident, and otherwise decided by the more confident branch. A FastAPI backend serves the models, and a React dashboard shows predictions as they come back.",
    stack: ["TensorFlow", "FastAPI", "React", "OpenCV"],
    codeUrl: "https://github.com/mdx19/Neuro-Trace",
    liveUrl: "https://neuro-trace-nine.vercel.app",
    howItWorks: [
      "A handwriting sample is normalised to 224×224 and passed to a CNN branch, which reads the stroke-level detail in clock-drawing and spiral tests.",
      "A second branch runs a multi-layer perceptron over 36 clinical features: age, MMSE score, BMI, sleep quality and the rest of the tabular record.",
      "The two branches meet at the end, as probabilities rather than raw pixels. When both are confident, the two probability vectors are averaged. When one is clearly more confident than the other, that branch decides on its own, and the response says which rule fired.",
      "Fusing at the output keeps the two very different inputs from washing each other out, and each branch's own prediction stays visible in the response for anyone who wants to check it.",
      "The API is a FastAPI app run with uvicorn on port 9000, pulling its model weights from Hugging Face on first load. A React dashboard shows the prediction, the confidence and both branches' individual results as they come back.",
    ],
  },
  {
    slug: "policy-qa",
    name: "Policy Q&A Assistant",
    badge: "PQ",
    tagline: "Insurance policy Q&A where every answer carries the page it came from.",
    problem:
      "Policy documents run to dozens of pages, and an answer is worth little if you cannot point to the clause behind it.",
    summary:
      "Answers questions across ten policy PDFs using BM25 retrieval over page-bounded chunks, returning the source document and page with every answer. It is a single Python command-line tool with no third-party packages, running a local Gemma model through Ollama, so policy text never leaves the machine.",
    stack: ["Python", "BM25", "Ollama", "Gemma"],
    codeUrl: "https://github.com/mdx19/policy-qa-assistant",
    howItWorks: [
      "A question is routed by product name. Naming a product limits the search to that product’s documents plus the IRDAI regulation; with no product named, only the regulation is searched.",
      "Desk rules run in code rather than in the model. Python reads the dates, picks the policy edition from the UIN’s financial year and decides whether the regulation applies, then tells the model the result instead of asking it to work that out.",
      "BM25 retrieves the top five passages. Chunks never cross a page, so every passage carries exactly one page number to cite.",
      "One Gemma call returns strict JSON: an answer, a quote and the page. The answer is kept only if its quote is actually found in a retrieved passage; otherwise the tool says the documents do not contain enough information.",
      "It ships as one command. run.py takes the corpus folder, a questions file and where to write the answers and the trace, and there is nothing to install beyond Python, because the whole tool is standard library. Everything runs locally through Ollama, so policy text never leaves the machine. On gemma3:4b it answered 5 of 6 practice questions correctly, one model call per question.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
