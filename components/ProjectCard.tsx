import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowUpRight } from "./Icons";

/**
 * One project card. The title links to the project's own page; the Live and
 * GitHub buttons go to the real repo and demo.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card" data-reveal>
      <div className="card-head">
        <h3 className="card-title">
          <Link href={`/projects/${project.slug}`}>{project.name}</Link>
          <span className="badge" aria-hidden="true">
            {project.badge}
          </span>
        </h3>
        <div className="card-actions">
          {project.liveUrl ? (
            <a className="btn" href={project.liveUrl} target="_blank" rel="noopener">
              Live <ArrowUpRight />
            </a>
          ) : null}
          <a className="btn" href={project.codeUrl} target="_blank" rel="noopener">
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
      <p className="card-tagline">{project.tagline}</p>
      <p className="card-problem">{project.problem}</p>
      <p className="card-body">{project.summary}</p>
      <p className="tech-label">Technologies Used</p>
      <ul className="pills">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
