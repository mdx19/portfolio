/**
 * A trace record as src/answer_generator.py writes it to trace.jsonl.
 *
 * Kept in the repo's own shape so the panel can be fed a real record without a
 * translation layer: passages carry the document, page and BM25 score, `rules`
 * is what the desk rules decided before the search, and the quote check says
 * which passage the answer was verified against.
 */
export type TraceRecord = {
  id: string;
  question?: string;
  passages: { doc: string; page: number; score: number; text?: string }[];
  rules?: { searched: string[]; regulation_applies: boolean; notes?: string[] };
  verified: boolean;
  reason?: string;
  quotes?: { passage: number; quote: string; match: string }[];
};

function docName(doc: string) {
  return doc.replace(/\.pdf$/i, "");
}

export function TracePanel({ trace }: { trace: TraceRecord }) {
  const quote = trace.quotes?.[0];
  return (
    <figure className="trace">
      <div className="trace-head">
        <span className="trace-kicker">trace</span>
        <span className="trace-id">{trace.id}</span>
        <span className={trace.verified ? "trace-ok" : "trace-no"}>
          {trace.verified ? "quote verified" : trace.reason ?? "not verified"}
        </span>
      </div>

      {trace.question ? <p className="trace-question">{trace.question}</p> : null}

      {trace.rules ? (
        <div className="trace-row">
          <span className="trace-key">rules</span>
          <span className="trace-val">
            {trace.rules.regulation_applies
              ? "regulation applies"
              : "no regulation"}{" "}
            &middot; {trace.rules.searched.length} docs
          </span>
        </div>
      ) : null}

      <div className="trace-row">
        <span className="trace-key">passages</span>
        <span className="trace-val">
          <ol className="trace-passages">
            {trace.passages.map((p) => (
              <li key={`${p.doc}-${p.page}`}>
                <span className="trace-doc">{docName(p.doc)}</span>
                <span className="trace-page">p.{p.page}</span>
                <span className="trace-score">{p.score.toFixed(2)}</span>
              </li>
            ))}
          </ol>
        </span>
      </div>

      {quote ? (
        <div className="trace-row">
          <span className="trace-key">quote</span>
          <span className="trace-val">
            <span className="trace-quote">&ldquo;{quote.quote}&rdquo;</span>
            <span className="trace-match">
              passage {quote.passage} &middot; {quote.match} match
            </span>
          </span>
        </div>
      ) : null}
    </figure>
  );
}
