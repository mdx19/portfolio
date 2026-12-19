"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The wide band across the top of the hero.
 *
 * On the home page it is the masthead and goes nowhere, so it stays a plain
 * figure. Anywhere else it is the way back to the home page, so it becomes a
 * link with a real label, a pointer cursor and a visible focus ring. The laugh
 * stays on the portrait, which is a separate element, so tapping the band never
 * fires it.
 */
export function HeroBand({ src }: { src: string }) {
  const pathname = (usePathname() ?? "/").replace(/\/+$/, "") || "/";

  if (pathname === "/") {
    return (
      <figure className="hero-band">
        <img src={src} alt="" />
      </figure>
    );
  }

  return (
    <Link className="hero-band hero-band--link" href="/" aria-label="Back to home">
      <img src={src} alt="" />
    </Link>
  );
}
