"use client";

import { useEffect, useState } from "react";
import { soundOn } from "@/lib/sound";

/** Mute for the site's small sounds. Remembers the choice; on by default. */
export function SoundToggle() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    setOn(soundOn());
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      window.localStorage.setItem("sound", next ? "on" : "off");
    } catch {
      /* storage blocked: the choice lasts this visit */
    }
  };

  return (
    <button
      type="button"
      className="sound-switch"
      data-on={on ? "true" : "false"}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Mute sounds" : "Unmute sounds"}
      title={on ? "Mute sounds" : "Unmute sounds"}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5v5h3l4 3.5v-12l-4 3.5H4Z" />
        {on ? (
          <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
        ) : (
          <path d="m16 9.5 4.5 5M20.5 9.5l-4.5 5" />
        )}
      </svg>
    </button>
  );
}
