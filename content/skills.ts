export type SkillRow = { key: string; value: string };

/** Four rows, approved wording. Keep it short; this is not a keyword dump. */
export const skills: SkillRow[] = [
  { key: "Languages", value: "Python, C++, SQL, JavaScript" },
  {
    key: "ML & LLMs",
    value: "RAG, prompt engineering, PyTorch, TensorFlow, scikit-learn, XGBoost, ChromaDB",
  },
  {
    key: "Agents & serving",
    value: "LangGraph, LangChain, MCP, FastAPI, React, Streamlit",
  },
  { key: "Data & tooling", value: "PostgreSQL, MongoDB, Docker, Git" },
];
