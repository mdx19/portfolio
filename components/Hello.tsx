"use client";

import { useEffect, useState } from "react";

/**
 * A short hello before the page settles: four greetings in the site's own
 * serif, then it opens. It renders nothing on the server, so with JavaScript
 * off the page simply appears; with reduced motion it never shows. It is
 * pointer-events: none throughout, so it can never block a tap, and the whole
 * thing is capped on a timer rather than waiting on anything.
 */
const WORDS = ["namaste", "hola", "bonjour", "konnichiwa"];

let greeted = false;

export function Hello() {
  const [word, setWord] = useState<string | null>(null);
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
    WORDS.forEach((w, i) => timers.push(setTimeout(() => setWord(w), i * 150)));
    timers.push(setTimeout(() => setClosing(true), WORDS.length * 150));
    timers.push(
      setTimeout(() => {
        setWord(null);
        start();
      }, WORDS.length * 150 + 220),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!word) return null;

  return (
    <div className={`hello${closing ? " hello--closing" : ""}`} aria-hidden="true">
      <span className="hello-word">{word}</span>
    </div>
  );
}
