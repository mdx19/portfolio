/**
 * One retrieval trace from RAG Lab, in the site's own type.
 *
 * Layout preview only: there is no run behind this yet, so every content slot
 * is a bar. Nothing here is a number, a document name or an answer, and the
 * component renders nothing but bars until it is given a real record.
 */
export function TraceStrip({ variant = "card" }: { variant?: "card" | "strip" }) {
  return (
    <figure className={`trace-strip trace-strip--${variant}`} aria-label="Retrieval trace, layout preview with no data">
      <div className="trace-strip-head">
        <span className="trace-kicker">trace</span>
        <span className="trace-strip-label">pipeline</span>
      </div>
      <div className="trace-strip-rows">
        <div className="trace-strip-row">
          <span className="trace-strip-label">question</span>
          <span className="trace-strip-value">
            <span className="bar bar--80" />
            <span className="bar bar--50" />
          </span>
        </div>
        <div className="trace-strip-row">
          <span className="trace-strip-label">retrieved</span>
          <span className="trace-strip-value">
            <span className="bar bar--60" />
            <span className="bar bar--30" />
          </span>
        </div>
        <div className="trace-strip-row">
          <span className="trace-strip-label">chunk</span>
          <span className="trace-strip-value">
            <span className="bar bar--95" />
            <span className="bar bar--85" />
            <span className="bar bar--55" />
          </span>
        </div>
        <div className="trace-strip-row">
          <span className="trace-strip-label">answer</span>
          <span className="trace-strip-value">
            <span className="bar bar--90" />
            <span className="bar bar--70" />
          </span>
        </div>
      </div>
      <figcaption className="trace-strip-cap">layout preview, no data</figcaption>
    </figure>
  );
}
