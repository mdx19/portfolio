"use client";

import { useEffect, useState } from "react";

/**
 * The local time in Surat, in the hero facts row. Renders an em dash on the
 * server so the first paint cannot disagree with the browser, then swaps in
 * the real time and weekday after hydration.
 */
export function LiveClock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const time = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const day = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
    });
    const tick = () => {
      const d = new Date();
      setNow(`${time.format(d).toLowerCase()} · ${day.format(d).toLowerCase()}`);
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return <span>{now ?? "—"}</span>;
}
