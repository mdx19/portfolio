"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Page transitions.
 *
 * A click on an internal link fades the current page out over 140ms, then the
 * new page rises 10px as it fades back in over 220ms, so the whole swap stays
 * under 400ms and reads as one site. The header and footer sit outside this
 * wrapper, so they stay put and only the page body moves.
 *
 * Everything here is progressive: with JavaScript off, or with reduced motion
 * set, links behave exactly as plain links and nothing is ever hidden. The
 * content is visible by default; it is only dimmed while a swap is running.
 *
 * The greeting is not touched: it lives in Hello.tsx and a module-level flag
 * already keeps it to one play per page load, so client-side navigation never
 * replays it.
 */

const OUT_MS = 140;
const IN_MS = 220;

type Phase = "idle" | "enter" | "exit";

function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const first = useRef(true);
  const busy = useRef(false);

  // Rise in when the route changes. Skipped on the very first paint so a hard
  // load is not animated on top of the hero load-in.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reducedMotion()) return;
    setPhase("enter");
    const id = window.setTimeout(() => {
      setPhase("idle");
      busy.current = false;
    }, IN_MS);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      if (anchor.getAttribute("target") === "_blank" || anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      // Same page (including a hash link): leave it to the browser.
      if (url.pathname === window.location.pathname) return;
      if (reducedMotion()) return;
      if (busy.current) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      busy.current = true;
      setPhase("exit");
      window.setTimeout(() => router.push(href), OUT_MS);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return (
    <div
      style={{
        opacity: phase === "idle" ? 1 : 0,
        transform: phase === "enter" ? "translateY(10px)" : phase === "exit" ? "translateY(-4px)" : "none",
        transition:
          phase === "exit"
            ? `opacity ${OUT_MS}ms ease-in, transform ${OUT_MS}ms ease-in`
            : `opacity ${IN_MS}ms ease-out, transform ${IN_MS}ms ease-out`,
      }}
    >
      {children}
    </div>
  );
}
