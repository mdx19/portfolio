import Link from "next/link";
import { hero } from "@/content/profile";
import { site } from "@/content/site";
import { ContactChips } from "./Chips";
import { HeroPortrait } from "./HeroPortrait";
import { LiveClock } from "./LiveClock";

/**
 * The masthead.
 *
 * The name is the biggest thing on the page. Under it: the one-line stance, the
 * approved lede, the quoted line from his writing as a margin note, then one
 * full-width line of checkable facts and the contact chips. Above 60rem the
 * lede and the note sit in two columns so the composition uses a wide screen;
 * below that it is a single column, name first.
 *
 * The right column is also where a real trace from the policy Q&A tool goes
 * (see TracePanel.tsx). It holds the note for now because there is no real
 * trace to show, and nothing here is invented to fill the space.
 */
export type HeroMark = "solid" | "outline" | "accent";

export function Hero({ mark }: { mark?: HeroMark }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {mark ? (
        <span className={`hero-mark hero-mark--${mark}`} aria-hidden="true">
          M
          {mark === "accent" ? <i className="hero-mark-dot" /> : null}
        </span>
      ) : null}
      <figure className="hero-band">
        <img src="/band.jpg" alt="" />
      </figure>

      <div className="hero-head">
        <HeroPortrait src="/portrait.jpg" alt="Madhav Chotaliya" />
        <h1 id="hero-title">{hero.greeting}</h1>
        <p className="hero-sub">{hero.subtitle}</p>
      </div>

      <div className="hero-body">
        <p className="hero-lede">{hero.lede}</p>
      </div>

      <aside className="hero-note">
        <p className="hero-quote-line">
          <span className="hero-quote-text">&ldquo;{hero.band.quote}&rdquo;</span>{" "}
          <span className="hero-quote-cite">
            {hero.band.sourceLabel}{" "}
            <Link className="hero-quote-src" href={hero.band.href}>
              {hero.band.sourceTitle} <span aria-hidden="true">&#8599;</span>
            </Link>
          </span>
        </p>
      </aside>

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
