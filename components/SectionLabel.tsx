"use client";

import { useEffect, useId, useRef } from "react";

/**
 * A section tag: the small dashed mono label that opens a section.
 *
 * The border is a real CSS border, so the tag is complete before any script
 * runs. When motion is welcome the border is handed to an SVG copy of itself
 * with the same geometry, colour and dash pattern, and the dashes are drawn on
 * as the tag comes into view: a mask sweeps once around the outline and the
 * dashes appear behind it, over half a second, starting at the top-left corner
 * the way a box gets sketched.
 *
 * The draw starts when the tag is about two thirds down the screen, not at the
 * bottom edge, so it happens where a reader is already looking. A tag that is
 * that far up when the page loads keeps its drawn outline; only a tag the
 * reader has not reached yet is worth sketching, so the effect never plays
 * under a thumb that is already there. It runs once and never replays. With
 * reduced motion the SVG is never shown and the CSS border stands as it always
 * did.
 */
type Props = {
  id?: string;
  /** Matches the reveal attribute the surrounding page already uses. */
  reveal?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function SectionLabel({ id, reveal, className, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  // One mask per tag: an id has to be unique on the page for the mask to bind.
  const maskId = `tag-sketch-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wipe = el.querySelector<SVGRectElement>(".tag-sketch-wipe");
    if (!wipe) return;

    // Two thirds down the screen: high enough that the reader is already
    // looking at the tag when its outline starts to draw.
    const trigger = window.innerHeight * 0.68;

    const box = el.getBoundingClientRect();
    if (box.top < trigger && box.bottom > 0) return;

    // Held shut until the tag is reached. No transition is declared in this
    // state, so closing it happens off screen and without a flicker.
    el.setAttribute("data-sketch", "wait");

    let fired = false;
    const draw = () => {
      el.setAttribute("data-sketch", "draw");
      fired = true;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          draw();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -32% 0px" },
    );
    observer.observe(el);

    // The same fallback the reveal pass carries: if the observer never fires,
    // a tag that is on screen still gets its outline.
    const failsafe = window.setTimeout(() => {
      if (fired) return;
      const now = el.getBoundingClientRect();
      if (now.top < trigger && now.bottom > 0) {
        draw();
        observer.disconnect();
      }
    }, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <h2
      className={className ? `section-label ${className}` : "section-label"}
      id={id}
      data-reveal={reveal ? "" : undefined}
      ref={ref}
    >
      {children}
      <svg className="tag-sketch" aria-hidden="true" focusable="false">
        <mask id={maskId}>
          <rect className="tag-sketch-wipe" width="100%" height="100%" rx="5.5" pathLength="100" />
        </mask>
        <rect
          className="tag-sketch-line"
          width="100%"
          height="100%"
          rx="5.5"
          mask={`url(#${maskId})`}
        />
      </svg>
    </h2>
  );
}
