import { site } from "@/content/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { LiveClock } from "./LiveClock";

/**
 * The fact strip under the tagline: what he is, where, when, and how to reach
 * him, in one small mono block. Only things that are true and checkable: no
 * "open to", no aspirations, nothing he does not have.
 */
export function HeroFactsStrip() {
  return (
    <div className="factstrip">
      <p className="factstrip-role">AI/ML engineer</p>
      <ul className="factstrip-facts">
        <li>
          <LiveClock />
        </li>
        <li>{site.location}</li>
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
      </ul>
      <nav className="factstrip-links" aria-label="Contact">
        <a href={site.linkedin} rel="me noopener" target="_blank">
          <LinkedInIcon />
          LinkedIn
        </a>
        <a href={site.github} rel="me noopener" target="_blank">
          <GitHubIcon />
          GitHub
        </a>
        <a href={site.resumePath} download>
          <DownloadIcon />
          Resume
        </a>
      </nav>
    </div>
  );
}
