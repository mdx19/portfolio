"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { DownloadIcon, EmailIcon, GitHubIcon, LinkedInIcon } from "./Icons";

/**
 * The contact dock: a small bar that appears once the hero has scrolled away,
 * so it never competes with the fact strip. It sits above the phone's own
 * bottom bar and carries its own background, so it never sits on top of text
 * without a surface.
 */
export function Dock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`dock${show ? " dock--in" : ""}`} aria-label="Contact" aria-hidden={!show}>
      <a href={`mailto:${site.email}`} aria-label="Email">
        <EmailIcon />
      </a>
      <a href={site.github} rel="me noopener" target="_blank" aria-label="GitHub">
        <GitHubIcon />
      </a>
      <a href={site.linkedin} rel="me noopener" target="_blank" aria-label="LinkedIn">
        <LinkedInIcon />
      </a>
      <a href={site.resumePath} download aria-label="Resume">
        <DownloadIcon />
      </a>
    </nav>
  );
}
