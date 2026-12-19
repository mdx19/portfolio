"use client";

import { useEffect, useState } from "react";

/**
 * Live Surat clock in the footer. Renders the plain location on the server so
 * the first paint matches, then swaps in the current time after hydration.
 */
export function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return <span>{time ? `Surat, ${time}` : "Surat, India"}</span>;
}
