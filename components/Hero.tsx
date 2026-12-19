import Link from "next/link";
import { hero } from "@/content/profile";
import { site } from "@/content/site";
import { ContactChips } from "./Chips";
import { LiveClock } from "./LiveClock";

/**
 * The masthead.
 *
 * It opens on a sentence from the writing, cited, rather than on a description
 * of him: the first thing on the page is something he made. The name and the
 * one-line stance follow, then the approved lede, then a single caption line of
 * facts someone could check. No portrait and no panel here — the avatar already
 * sits in the header, and the page carries its weight in type.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <figure className="hero-quote">
        <p className="hero-quote-text">{hero.band.quote}</p>
        <figcaption>
          <span className="hero-quote-from">{hero.band.sourceLabel}</span>
          <span className="hero-quote-dot" aria-hidden="true">
            &middot;
          </span>
          <Link className="hero-quote-src" href={hero.band.href}>
            {hero.band.sourceTitle} <span aria-hidden="true">&#8599;</span>
          </Link>
        </figcaption>
      </figure>

      <hr className="hero-rule" />

      <h1 id="hero-title">{hero.greeting}</h1>
      <p className="hero-sub">{hero.subtitle}</p>
      <p className="hero-lede">{hero.lede}</p>

      <ul className="hero-facts">
        <li>B.Tech IT, A.D. Patel Institute of Technology</li>
        <li>
          <LiveClock />
        </li>
        <li>{site.location}</li>
      </ul>

      <ContactChips />
    </section>
  );
}
