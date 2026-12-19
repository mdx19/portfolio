import { site } from "@/content/site";
import { ArrowUpRight, DownloadIcon, GitHubIcon, LinkedInIcon } from "./Icons";

export function ContactSection() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <h2 className="section-label" id="contact-title">
        Let&rsquo;s Talk
      </h2>
      <p className="contact-lede">
        The fastest way to reach me is email. I reply to everything.
      </p>
      <p className="contact-mail">
        <a href={`mailto:${site.email}`}>
          {site.email} <ArrowUpRight />
        </a>
      </p>
      <nav className="chips" aria-label="Contact links">
        <a className="chip" href={site.github} rel="me noopener" target="_blank">
          <GitHubIcon />
          {site.githubLabel}
        </a>
        <a className="chip" href={site.linkedin} rel="me noopener" target="_blank">
          <LinkedInIcon />
          {site.linkedinLabel}
        </a>
        <a className="chip chip--resume" href={site.resumePath} download>
          <DownloadIcon />
          Resume (PDF)
        </a>
      </nav>
    </section>
  );
}
