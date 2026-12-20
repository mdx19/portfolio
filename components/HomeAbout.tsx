import Link from "next/link";
import { homeAbout } from "@/content/profile";

/** The about under the hero. Empty now that the About page carries the block. */
export function HomeAbout() {
  if (homeAbout.paragraphs.length === 0) return null;

  return (
    <section className="section home-about" aria-label="About">
      {homeAbout.paragraphs.map((paragraph) => (
        <p className="home-about-p" key={paragraph} data-reveal>
          {paragraph}
        </p>
      ))}
      <Link data-reveal className="home-about-more" href={homeAbout.moreHref}>
        {homeAbout.moreLabel} <span aria-hidden="true">&#8594;</span>
      </Link>
    </section>
  );
}
