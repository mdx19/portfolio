import { hero } from "@/content/profile";
import { ContactChips } from "./Chips";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">{hero.greeting}</h1>
      <p className="hero-role">
        {hero.role} <span aria-hidden="true">&bull;</span> Surat, India
      </p>
      <p className="hero-lede">{hero.lede}</p>
      <p className="hero-avail">{hero.availability}</p>
      <ContactChips />
    </section>
  );
}
