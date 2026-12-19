"use client";

import { useEffect } from "react";

/**
 * The motion pass, in one place.
 *
 * Three things, all of them small:
 *  1. Sections rise and fade in once, as they come into view.
 *  2. The hero band drifts a few pixels as the page scrolls (the text above it
 *     never moves).
 *  3. Nothing here runs at all when the visitor asks for reduced motion, and
 *     it stops if they flip the setting mid-visit.
 *
 * Elements are marked with data-reveal. They are only hidden once this file
 * has run and confirmed motion is welcome, so with JavaScript off, or with
 * reduced motion on, everything is simply visible from the start.
 */
export function Motion() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const band = document.querySelector<HTMLElement>(".hero-band img");

    let observer: IntersectionObserver | null = null;
    let frame = 0;

    const clearBand = () => {
      if (band) band.style.transform = "";
    };

    const onScroll = () => {
      if (!band || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (y > window.innerHeight * 1.5) {
          clearBand();
          return;
        }
        // A few pixels only, and the image is scaled up slightly so the drift
        // never exposes an edge.
        const shift = Math.max(-2, Math.min(9, y * 0.045));
        band.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.06)`;
      });
    };

    const start = () => {
      root.classList.add("reveal-ready");

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            const parent = el.parentElement;
            const siblings = parent
              ? Array.from(parent.querySelectorAll<HTMLElement>("[data-reveal]"))
              : [];
            const index = Math.max(0, siblings.indexOf(el));
            el.style.transitionDelay = `${Math.min(index, 3) * 70}ms`;
            el.classList.add("is-in");
            observer?.unobserve(el);
          }
        },
        { threshold: 0, rootMargin: "0px 0px -10% 0px" },
      );

      for (const el of items) {
        // Anything already at or above the fold shows straight away, so a
        // reload halfway down the page never leaves a blank section.
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight * 0.92) {
          el.classList.add("is-in");
          continue;
        }
        observer.observe(el);
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    };

    const stop = () => {
      root.classList.remove("reveal-ready");
      observer?.disconnect();
      observer = null;
      window.removeEventListener("scroll", onScroll);
      for (const el of items) {
        el.style.transitionDelay = "";
        el.classList.remove("is-in");
      }
      clearBand();
    };

    if (!query.matches) start();
    const onChange = () => (query.matches ? stop() : start());
    query.addEventListener("change", onChange);

    return () => {
      query.removeEventListener("change", onChange);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
