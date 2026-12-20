"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "./Icons";
import { SectionLabel } from "./SectionLabel";

/**
 * Selected work, type-led, no images.
 *
 * The projects outrank the prose around them by size and rhythm instead of
 * pictures: numbered rules, the name set at display size, the tagline carrying
 * more weight than body copy anywhere else on the page, and a wide measure for
 * the summary. Nothing here is drawn or faked; it is the signed-off copy, given
 * the hierarchy it should have had.
 *
 * A row answers the pointer: the name steps a few pixels to the right and a
 * hairline draws across the row's own rule, left to right. On a phone that
 * state is held for half a second after the finger lifts, so a tap reads as a
 * response rather than a flicker. Nothing here animates on its own.
 */
export function WorkB() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lit: HTMLElement | null = null;
    let timer = 0;

    const clear = () => {
      if (lit) lit.removeAttribute("data-live");
      lit = null;
    };

    const onDown = (event: PointerEvent) => {
      // A mouse already has hover; this is for the thumb and the pen.
      if (event.pointerType === "mouse") return;
      const row = (event.target as Element | null)?.closest<HTMLElement>(".wb-row");
      if (!row || !el.contains(row)) return;
      window.clearTimeout(timer);
      if (lit && lit !== row) clear();
      lit = row;
      row.setAttribute("data-live", "");
    };

    const onUp = () => {
      if (!lit) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(clear, 520);
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onUp);

    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onUp);
    };
  }, []);

  return (
    <section className="section work-b" id="work" aria-labelledby="work-title">
      <SectionLabel id="work-title">Selected Work</SectionLabel>
      <ol className="wb-list" ref={list}>
        {projects.map((project, i) => (
          <li className="wb-row" key={project.slug} data-reveal>
            <div className="wb-left">
              <div className="wb-head">
                <span className="wb-index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="wb-name">
                  <Link href={`/projects/${project.slug}`}>
                    {project.name}
                    <span className="wb-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </Link>
                </h3>
              </div>
              <p className="wb-tagline">{project.tagline}</p>
            </div>
            <div className="wb-body">
              <p className="wb-summary">{project.summary}</p>
              <ul className="pills">
                {project.stack.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {/* The card and the detail page already link the repo; the home
                  list is where a reader decides whether to look, so the code
                  is reachable from here too without leaving the page. */}
              <div className="wb-links">
                <a
                  className="wb-code"
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} source code on GitHub`}
                >
                  Code <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
