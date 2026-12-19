import Link from "next/link";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "./Icons";

/**
 * Selected work, type-led, no images.
 *
 * The projects outrank the prose around them by size and rhythm instead of
 * pictures: numbered rules, the name set at display size, the tagline carrying
 * more weight than body copy anywhere else on the page, and a wide measure for
 * the summary. Nothing here is drawn or faked; it is the signed-off copy, given
 * the hierarchy it should have had.
 */
export function WorkB() {
  return (
    <section className="section work-b" id="work" aria-labelledby="work-title">
      <h2 className="section-label" id="work-title">
        Selected Work
      </h2>
      <ol className="wb-list">
        {projects.map((project, i) => (
          <li className="wb-row" key={project.slug} data-reveal>
            <div className="wb-left">
              <div className="wb-head">
                <span className="wb-index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="wb-name">
                  <Link href={`/projects/${project.slug}`}>
                    {project.name}
                    <span className="wb-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </Link>
                </h3>
              </div>
              <p className="wb-tagline">{project.tagline}</p>
            </div>
            <div className="wb-body">
              <p className="wb-summary">{project.summary}</p>
              <ul className="pills">
                {project.stack.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
