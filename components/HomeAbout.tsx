import Link from "next/link";
import { homeAbout } from "@/content/profile";

/** The two-paragraph about under the hero, with the link to the full page. */
export function HomeAbout() {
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
