"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/content/site";

type Theme = "dark" | "light";

function currentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** The saved choice, falling back to the system preference. */
function preferredTheme(): Theme {
  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* storage blocked; fall through to the system preference */
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

/**
 * The theme switch in the nav, plus the one-line note that shows near the
 * avatar for a couple of seconds after a switch. The saved theme is applied
 * before paint by the inline script in the root layout, so this component
 * only reads that state and writes it back.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [note, setNote] = useState<"" | "light" | "dark">("");
  const timers = useRef<number[]>([]);

  // Hydration reconciles the html element, so re-assert the theme here. A
  // layout effect runs before the browser paints, which keeps the switch from
  // flashing even if the attribute was cleared during hydration.
  useLayoutEffect(() => {
    const next = preferredTheme();
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = currentTheme() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the switch still works for this visit */
    }
    setTheme(next);

    // Restart the note even if a switch lands mid-animation, so a second
    // switch in quick succession always reads as a fresh one.
    setNote("");
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    window.requestAnimationFrame(() => {
      setNote(next);
      timers.current = [
        window.setTimeout(() => setNote(""), 2000),
        window.setTimeout(() => setNote(""), 2400),
      ];
    });
  }, []);

  return (
    <>
      <button
        type="button"
        className="theme-switch"
        data-active={theme}
        onClick={toggle}
        aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
        aria-pressed={theme === "light"}
        title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      >
        <span className="theme-switch-half theme-switch-sun">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4.1" />
            <path d="M12 2.6v2.2M12 19.2v2.2M4.4 4.4l1.6 1.6M18 18l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.4 19.6 6 18M18 6l1.6-1.6" />
          </svg>
        </span>
        <span className="theme-switch-half theme-switch-moon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.7 8.7 0 1 0 11.1 11.1Z" />
          </svg>
        </span>
      </button>
      <span className="theme-note" data-show={note ? "true" : "false"} aria-live="polite">
        {note === "light" ? site.themeNoteToLight : note === "dark" ? site.themeNoteToDark : ""}
      </span>
    </>
  );
}
