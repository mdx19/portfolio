"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

type Pill = { left: number; width: number };

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<Pill | null>(null);
  const [sliding, setSliding] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const settled = useRef(false);

  // Measure the active pill and let the highlight move to it. The first
  // measurement places it without animating, so a hard load does not slide it
  // in from nowhere.
  useLayoutEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const active = navEl.querySelector<HTMLElement>('a[aria-current="page"]');
    if (!active) {
      setPill(null);
      return;
    }
    const measure = (animate: boolean) => {
      const r = active.getBoundingClientRect();
      const n = navEl.getBoundingClientRect();
      setSliding(animate);
      setPill({ left: Math.round(r.left - n.left), width: Math.round(r.width) });
    };
    measure(settled.current);
    settled.current = true;
    setEnhanced(true);

    const onResize = () => measure(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pathname]);

  // Reduced motion: no slide, the highlight just appears on the right pill.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSliding(false);
  }, [pathname]);

  return (
    <header className="topbar">
      <Link className="topbar-mono" href="/" aria-label="Madhav Chotaliya, back to home">
        m.
      </Link>
      <Link className="mark" href="/" aria-label="Madhav Chotaliya, back to home">
        <img src="/avatar.webp" alt="" width={40} height={40} />
      </Link>
      <nav className="topnav" aria-label="Main" ref={navRef} data-pill={enhanced ? "on" : undefined}>
        {pill ? (
          <span
            className="nav-pill"
            aria-hidden="true"
            style={{
              left: pill.left,
              width: pill.width,
              transition: sliding
                ? "left 360ms cubic-bezier(0.4, 0, 0.2, 1), width 360ms cubic-bezier(0.4, 0, 0.2, 1)"
                : "none",
            }}
          />
        ) : null}
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <a href={site.resumePath} download>
          Resume
        </a>
        <span className="nav-divider" aria-hidden="true" />
        <SoundToggle />
        <ThemeToggle />
      </nav>
    </header>
  );
}
