"use client";

import { useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/sound";

/**
 * His photo in the circle. Clicking it pops one short word out of the circle
 * and lets it fade. Nothing moves in the layout, there is no sound, and a
 * second click inside the cooldown is ignored so fast tapping cannot spam it.
 */
export function HeroPortrait({ src, alt, shape = "circle" }: { src: string; alt: string; shape?: "circle" | "square" }) {
  const [count, setCount] = useState(0);
  const lastPop = useRef(0);
  const clear = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (clear.current) clearTimeout(clear.current);
    };
  }, []);

  const pop = () => {
    const now = Date.now();
    if (now - lastPop.current < 900) return;
    lastPop.current = now;
    playSound("luffy-laugh", 0.5);
    setCount((n) => n + 1);
    if (clear.current) clearTimeout(clear.current);
    clear.current = setTimeout(() => setCount(0), 1700);
  };

  return (
    <div className={`hero-portrait hero-portrait--${shape}`} onClick={pop}>
      <img src={src} alt={alt} />
      {count > 0 ? (
        <span className="hero-pop" key={count} aria-hidden="true">
          shishishi
        </span>
      ) : null}
    </div>
  );
}
