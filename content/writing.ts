/**
 * Writing.
 *
 * Two posts, both about public repos:
 *   - RAG Arena: https://github.com/mdx19/RAG-ARENA
 *   - Policy Q&A Assistant: https://github.com/mdx19/policy-qa-assistant
 *
 * Every technical claim here was checked against the code in those repos: the chunk
 * sizes and per-pipeline defaults from app/rag/pipelines/*.py, the grading prompt and
 * the three CRAG branches from app/rag/pipelines/crag.py, the RRF constant from
 * app/rag/utils.py, and the rule and quote-check constants from src/policy_rules.py
 * and src/answer_generator.py. The only numbers that are results are the ones the
 * policy repo's own README records (5/6, 1/6, 5/5, 3/5, 20-25 s, 6-8 s, 11 questions).
 */

export type Block = { kind: "p" | "h"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** ISO date, used for ordering. */
  date: string;
  dateLabel: string;
  summary: string;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "four-retrieval-strategies",
    title: "Four retrieval strategies over one document set",
    date: "2026-12-19",
    dateLabel: "19 December 2026",
    summary:
      "RAG Arena runs the same question through Naive, Hybrid, CRAG and Parent-Document retrieval and keeps the trace of every run. How the four differ, what the trace shows, and what I would add next.",
    blocks: [
      {
        kind: "p",
        text: "Most RAG demos give you one pipeline and one answer. When the answer is wrong, nothing tells you whether the retriever found the wrong chunk or the model ignored the right one. I built RAG Arena so I could ask the same question of several pipelines built over the same documents and read what each one did on the way to an answer.",
      },
      {
        kind: "p",
        text: "It is a self-hosted app: FastAPI and Jinja templates, SQLite for users and chats, ChromaDB for vectors, and your own key for OpenAI, Anthropic, Gemini, OpenRouter or Ollama. You upload files into a named data source, create a pipeline by choosing a strategy and that source, then ask questions once indexing finishes.",
      },
      {
        kind: "p",
        text: "The repo has seven pipelines. This post is about four: Naive, Hybrid, CRAG and Parent-Document. The others are vectorless BM25, rerank and contextual.",
      },
      { kind: "h", text: "What every pipeline shares" },
      {
        kind: "p",
        text: "Each file is parsed to plain text, chunked by tokens with tiktoken's cl100k_base encoding, embedded, and stored in Chroma with cosine distance. Every answer comes back with its retrieved chunks and a trace, and both are saved on the chat message in SQLite, so the trace survives a reload.",
      },
      { kind: "h", text: "Naive RAG" },
      {
        kind: "p",
        text: "Chunk at 500 tokens with 50 tokens of overlap, embed each chunk, take the top five by cosine similarity, and put them in one prompt as numbered blocks. The system prompt says to answer only from that context and cite the blocks it uses.",
      },
      { kind: "h", text: "Hybrid RAG" },
      {
        kind: "p",
        text: "Dense search and BM25 each return ten candidates, then Reciprocal Rank Fusion merges them: every list adds 1/(60 + rank) for a chunk, and the fused list keeps the top five. A chunk third in both lists beats one that is first in one list and fortieth in the other. BM25 is good at exact words, product codes and error strings, embeddings are good at paraphrase, and fusion means the two scores never have to be on the same scale.",
      },
      { kind: "h", text: "CRAG" },
      {
        kind: "p",
        text: "Corrective RAG retrieves the top five, then grades every chunk with its own model call that must answer in one word: correct, incorrect or ambiguous, eight tokens at temperature 0. If any chunk is correct, only those are used. If the best it has is ambiguous, the question is rewritten into a search query and DuckDuckGo results are blended in. If everything is incorrect, the answer comes from web search alone. That grading is one extra model call per chunk, five by default, before the answer call.",
      },
      { kind: "h", text: "Parent-Document RAG" },
      {
        kind: "p",
        text: "This one indexes children of 250 tokens so matching stays precise, but returns their 1500-token parents: retrieve ten children, map each to its parent, keep the best child score per parent, take the top four. A short chunk is easy to match and hard to answer from; the parent puts back the context the child was missing.",
      },
      { kind: "h", text: "What the trace shows" },
      {
        kind: "p",
        text: "Every pipeline returns a list of steps, and the detail differs because that is where the strategies differ. Naive is three steps: embed the query, vector search, generate. Hybrid reports ten vector candidates, ten BM25 candidates and how many survived fusion. CRAG records the grade for every chunk and which branch fired. Parent-Document reports ten children resolved into four parents. Sources and trace sit behind two collapsed panels under each answer.",
      },
      { kind: "h", text: "What I took from it" },
      {
        kind: "p",
        text: "The first question when an answer is wrong is whether the right passage was retrieved at all, and the sources panel answers it without guesswork. CRAG goes further and shows the grader's opinion of every chunk, so a fallback to web search has a reason attached.",
      },
      {
        kind: "p",
        text: "Chunk size is not a neutral setting. The 500-token chunk that gives Naive enough context can bury a short specific sentence, which is the problem Parent-Document splits in two, and why the two disagree on questions the documents do answer.",
      },
      {
        kind: "p",
        text: "Fusion is also harder to explain than a similarity score. The fused number is a sum of rank terms, not a distance, and my trace records how many candidates each retriever returned rather than the two ranked lists. Keeping both lists is the next change I want, so a fused result can be read back to the chunk that produced it.",
      },
      { kind: "h", text: "What it does not do" },
      {
        kind: "p",
        text: "Files from every attached data source are joined into one string before chunking, so a chunk's source tag is the data source name, not the individual file. And Chroma needs an embedding for every record it stores, so the parent store embeds parents too, even though queries only search children.",
      },
    ],
  },
  {
    slug: "policy-qa-page-citations",
    title: "A policy Q&A tool where every answer carries a page number",
    date: "2026-12-19",
    dateLabel: "19 December 2026",
    summary:
      "The ANV take-home: routing by product name, the desk rules in Python, BM25 over page-bounded chunks, and one Gemma call that has to return a quote I can verify.",
    blocks: [
      {
        kind: "p",
        text: "ANV Fintech set a take-home. Health insurance policy PDFs, a list of questions, and one requirement that shapes everything else: every answer must name the document and the page it came from. Free tools only, Python 3.12, a CPU laptop, a small Gemma model through Ollama, and a fixed command line.",
      },
      {
        kind: "p",
        text: "It is a standard-library tool. No web framework, no vector database, nothing to pip install: the moving parts are the corpus folder, run.py and Ollama. Each PDF has a text file beside it split by page markers; the loader checks the pages run 1, 2, 3 with no gaps and repairs words extraction broke in two.",
      },
      { kind: "h", text: "Routing by product" },
      {
        kind: "p",
        text: "A question that names a product is searched against that product's documents plus the IRDAI regulation. A question with no product in it searches the regulation only, because “how long is the free look period” is a question about the rules. Product names are matched by pattern, longest match first, and the name is then removed from the query, because it is printed on every page of that product.",
      },
      { kind: "h", text: "The desk rules are code, not prompt" },
      {
        kind: "p",
        text: "Two rules decide which documents are searchable at all, and Python works both out before the model sees anything.",
      },
      {
        kind: "p",
        text: "Edition: a document's UIN ends in four digits that give the financial year it was filed in, and the edition in use when the customer bought or last renewed the policy is the one that applies. Dates are read by an ordered list of patterns into periods, not single days, because a question can say January 2023 or two years ago. When the date falls inside the year the newer edition was filed, both editions are searched and the note says either could apply.",
      },
      {
        kind: "p",
        text: "Regulation: the IRDAI regulation took effect on 1 April 2024 and the master circular on 29 May 2024, both set in code with the page they were read from. If the policy was renewed on or after that date, the regulation applies and the search takes three policy passages and two regulation passages. If not, the regulation is dropped and the answer comes from the policy wording.",
      },
      {
        kind: "p",
        text: "The outcome reaches the model as a plain sentence: the customer's edition is v2, filed 2024-25. A small model is bad at date arithmetic and fine at using a fact it is handed.",
      },
      { kind: "h", text: "Retrieval" },
      {
        kind: "p",
        text: "BM25 is written out by hand: inverse document frequency, k1 of 1.5, b of 0.75, a bonus of 5 for adjacent word pairs, top five chunks. Chunks are 800 characters with 150 of overlap and never cross a page boundary, so every chunk carries exactly one page number.",
      },
      { kind: "h", text: "One call, strict JSON, checked quote" },
      {
        kind: "p",
        text: "The model gets one prompt and must return four keys, found, quote, passage and answer, through Ollama's format parameter, at temperature 0. found comes first so the model decides whether the passages answer the question before it starts copying a sentence.",
      },
      {
        kind: "p",
        text: "The quote is checked in Python. After normalising case, punctuation and ligatures it has to appear in one of the retrieved passages. If it does not match exactly, the longest run of shared consecutive words must be at least six words and cover half the quote. Otherwise the answer is discarded and the tool says the documents do not contain enough information. When one sentence appears in both editions, both are cited.",
      },
      { kind: "h", text: "The result" },
      {
        kind: "p",
        text: "5 of 6 practice questions right on gemma3:4b, 1 of 6 on gemma3:1b. On five rule questions I wrote myself, 5 of 5 on the 4B and 3 of 5 on the 1B. About 20 to 25 seconds a question on the 4B model, 6 to 8 on the 1B, one model call each. The README keeps both columns.",
      },
      { kind: "h", text: "What still fails" },
      {
        kind: "p",
        text: "Table text is flattened on extraction, so a question whose answer sits in a table picks the wrong column. The quote check proves the page contains the words, not that the model read them correctly. The 1B model often quotes a nearby wrong sentence. The date patterns are regexes, so unusual wording is missed, and a question naming two products searches only one. It was tuned on eleven questions, which is not an evaluation set.",
      },
      { kind: "h", text: "What held up" },
      {
        kind: "p",
        text: "The parts that held up are the parts in code. Routing, the edition and regulation decisions, the page-bounded chunks and the quote check are all deterministic, and that is what makes a 4B model usable here: it only has to find a sentence in five passages and copy it.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Word count over the body, used for the reading-time label. */
export function wordCount(post: Post): number {
  return post.blocks
    .map((block) => block.text.trim().split(/\s+/).length)
    .reduce((total, n) => total + n, 0);
}

export function readingMinutes(post: Post): number {
  return Math.max(1, Math.round(wordCount(post) / 200));
}
