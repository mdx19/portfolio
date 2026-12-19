"use client";

import { useEffect } from "react";

/**
 * Scroll reveals, built so the page can never end up blank.
 *
 * Nothing is hidden in the HTML or the CSS: content is visible by default.
 * This file only hides an item at the moment it decides to animate it, and it
 * has three separate ways back to visible:
 *   1. the IntersectionObserver,
 *   2. a plain scroll check, in case the observer never fires,
 *   3. a hard timer: if nothing has been revealed 1.5s after load, everything
 *      is shown at once.
 * With reduced motion, or with JavaScript off, none of this runs at all.
 */
export function Motion() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const band = document.querySelector<HTMLElement>(".hero-band img");

    const hidden = items.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
    hidden.forEach((el) => {
      el.dataset.hidden = "";
    });

    let fired = false;
    const reveal = (el: HTMLElement, delay = 0) => {
      if (!el.hasAttribute("data-hidden")) return;
      el.style.transitionDelay = `${delay}ms`;
      el.removeAttribute("data-hidden");
      el.classList.add("is-in");
      fired = true;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const siblings = el.parentElement
            ? Array.from(el.parentElement.querySelectorAll<HTMLElement>("[data-reveal]"))
            : [];
          const index = Math.max(0, siblings.indexOf(el));
          reveal(el, Math.min(index, 4) * 85);
          observer.unobserve(el);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    hidden.forEach((el) => observer.observe(el));

    const onScroll = () => {
      for (const el of hidden) {
        if (!el.hasAttribute("data-hidden")) continue;
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight * 0.94 && box.bottom > 0) reveal(el);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // The hard fallback: after 1.5s nothing that is on screen may still be
    // hidden. Everything further down is left to the observer and the scroll
    // check, so the arrival still plays as he scrolls to it.
    const failsafe = window.setTimeout(() => {
      if (fired) return;
      for (const el of hidden) {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) reveal(el);
      }
    }, 1500);

    let frame = 0;
    const onBand = () => {
      if (!band || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (y > window.innerHeight * 1.5) {
          band.style.transform = "";
          return;
        }
        const shift = Math.max(-2, Math.min(9, y * 0.045));
        band.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.06)`;
      });
    };
    window.addEventListener("scroll", onBand, { passive: true });
    onBand();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onBand);
      window.clearTimeout(failsafe);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
