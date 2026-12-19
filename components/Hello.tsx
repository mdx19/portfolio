"use client";

import { useEffect, useState } from "react";

/**
 * A short hello before the page settles: four greetings in the site's own
 * serif, then it opens. It renders nothing on the server, so with JavaScript
 * off the page simply appears; with reduced motion it never shows. It is
 * pointer-events: none throughout, so it can never block a tap, and the whole
 * thing is capped on a timer rather than waiting on anything.
 */
const WORDS: { text: string; gu?: boolean }[] = [
  { text: "કેમ છો", gu: true },
  { text: "namaste" },
  { text: "hola" },
  { text: "bonjour" },
  { text: "konnichiwa" },
  { text: "ciao" },
];
const STEP = 470;

let greeted = false;

export function Hello() {
  const [index, setIndex] = useState(-1);
  const [prev, setPrev] = useState(-1);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => document.documentElement.classList.add("motion-ok");
    if (reduce || greeted) {
      start();
      return;
    }
    greeted = true;
    // Hold the hero load-in until the greeting has opened.
    document.documentElement.classList.remove("motion-ok");

    const timers: ReturnType<typeof setTimeout>[] = [];
    // A tap, a scroll or a key opens the page straight away: the sequence is
    // never a wall.
    const skip = () => {
      timers.forEach(clearTimeout);
      setIndex(-1);
      setPrev(-1);
      start();
    };
    window.addEventListener("pointerdown", skip, { once: true, passive: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("touchstart", skip, { once: true, passive: true });
    WORDS.forEach((_, i) =>
      timers.push(
        setTimeout(() => {
          setIndex((old) => {
            setPrev(old);
            return i;
          });
        }, i * STEP),
      ),
    );
    timers.push(setTimeout(() => setClosing(true), WORDS.length * STEP));
    timers.push(
      setTimeout(() => {
        setIndex(-1);
        setPrev(-1);
        start();
      }, WORDS.length * STEP + 220),
    );
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, []);

  if (index < 0) return null;
  const word = WORDS[index];
  const previous = prev >= 0 && prev !== index ? WORDS[prev] : null;

  return (
    <div className={`hello${closing ? " hello--closing" : ""}`} aria-hidden="true">
      {previous ? (
        <span
          key={`out-${prev}`}
          className={`hello-word hello-word--out${previous.gu ? " hello-word--gu" : ""}`}
        >
          {previous.text}
        </span>
      ) : null}
      <span
        key={`in-${index}`}
        className={`hello-word hello-word--in${word.gu ? " hello-word--gu" : ""}`}
      >
        {word.text}
      </span>
    </div>
  );
}
