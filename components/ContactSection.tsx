import { site } from "@/content/site";
import { ArrowUpRight, DownloadIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function ContactSection() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <SectionLabel id="contact-title" reveal>
        Let&rsquo;s Talk
      </SectionLabel>
      <p className="contact-lede" data-reveal>
        The fastest way to reach me is email. I reply to everything.
      </p>
      <p className="contact-mail" data-reveal>
        <a href={`mailto:${site.email}`}>
          {site.email} <ArrowUpRight />
        </a>
      </p>
      <nav className="chips" aria-label="Contact links" data-reveal>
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
