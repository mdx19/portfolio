import { site } from "@/content/site";
import { DownloadIcon, EmailIcon, GitHubIcon, LinkedInIcon } from "./Icons";

/**
 * Masthead links. The facts row above carries what is checkable about him; the
 * ways to reach him live here, in one row.
 */
export function ContactChips() {
  return (
    <nav className="chips" aria-label="Contact">
      <a className="chip" href={site.linkedin} rel="me noopener" target="_blank">
        <LinkedInIcon />
        LinkedIn
      </a>
      <a className="chip" href={site.github} rel="me noopener" target="_blank">
        <GitHubIcon />
        GitHub
      </a>
      <a className="chip" href={`mailto:${site.email}`}>
        <EmailIcon />
        Email
      </a>
      <a className="chip chip--resume" href={site.resumePath} download>
        <DownloadIcon />
        Resume
      </a>
    </nav>
  );
}
