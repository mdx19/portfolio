"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/content/site";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="topbar">
      <Link className="topbar-mono" href="/" aria-label="Madhav Chotaliya, back to home">
        m.
      </Link>
      <Link className="mark" href="/" aria-label="Madhav Chotaliya, back to home">
        <img src="/avatar.webp" alt="" width={40} height={40} />
      </Link>
      <nav className="topnav" aria-label="Main">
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
