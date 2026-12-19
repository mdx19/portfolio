"use client";

import { useState } from "react";
import { listening } from "@/content/listening";
import { ArrowUpRight } from "./Icons";

/**
 * "Listening to" card.
 *
 * Lazy on purpose: the page ships no YouTube request until someone presses
 * Play. Clicking swaps the card's own button for the player, so the first
 * paint stays fast and the site sets no third-party cookies on its own.
 */
export function ListeningCard() {
  const [playing, setPlaying] = useState(false);

  if (!listening) return null;

  const embedSrc = `https://www.youtube.com/embed/videoseries?list=${listening.playlistId}&autoplay=1&rel=0`;

  return (
    <section className="section" aria-labelledby="listening-title">
      <h2 className="section-label" id="listening-title" data-reveal>
        {listening.heading}
      </h2>

      <div className="card listen-card" data-reveal>
        <div className="listen-head">
          <div className="listen-meta">
            <p className="listen-title">{listening.title}</p>
            <p className="listen-note">{listening.note}</p>
          </div>

          {playing ? (
            <a
              className="btn listen-open"
              href={listening.playlistUrl}
              target="_blank"
              rel="noopener"
            >
              Open in YouTube Music <ArrowUpRight />
            </a>
          ) : (
            <button
              type="button"
              className="btn listen-play"
              onClick={() => setPlaying(true)}
              aria-label={`Play the playlist ${listening.title}`}
            >
              <span className="listen-play-icon" aria-hidden="true">
                &#9654;
              </span>
              Play playlist
            </button>
          )}
        </div>

        {playing ? (
          <div className="listen-frame">
            <iframe
              src={embedSrc}
              title={`${listening.title} on YouTube Music`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
