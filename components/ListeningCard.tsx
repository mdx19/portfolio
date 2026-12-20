/**
 * "Listening to" card: one track, built in the page's own design.
 *
 * The whole card is the link. Album art comes from Spotify's oEmbed response
 * for this track and is stored in /public, so the page never calls out to
 * Spotify to render. There is no iframe, no embed chrome and no autoplay.
 */
import { SectionLabel } from "./SectionLabel";

const TRACK = {
  title: "Stereo Hearts",
  // The card shows the lead artist so the line stays on one row on a phone;
  // the full credit is in the link's label.
  artist: "Gym Class Heroes",
  credit: "Gym Class Heroes, Adam Levine",
  url: "https://open.spotify.com/track/0BgRaFy7qnwT1PuUmSTFkf",
  art: "/spotify-stereo-hearts.jpg",
};

function SpotifyMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.1" />
      <path
        d="M7.4 9.3c3.1-.8 6.3-.5 9 1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8.1 12.2c2.5-.6 5.1-.4 7.3.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.7 14.9c1.9-.4 3.8-.3 5.5.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ListeningCard() {
  return (
    <section className="section" aria-labelledby="listening-title">
      <SectionLabel id="listening-title" reveal>
        Listening to
      </SectionLabel>

      <a
        className="card listen-card"
        href={TRACK.url}
        target="_blank"
        rel="noopener"
        aria-label={`${TRACK.title} by ${TRACK.credit}, opens on Spotify`}
        data-reveal
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.9rem",
          padding: "0.8rem",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        <img
          src={TRACK.art}
          alt=""
          width={72}
          height={72}
          style={{
            flex: "none",
            display: "block",
            width: 72,
            height: 72,
            borderRadius: 8,
            border: "1px solid var(--line)",
          }}
        />

        <span style={{ display: "grid", gap: "0.2rem", minWidth: 0, flex: "1 1 auto" }}>
          <span className="listen-title">{TRACK.title}</span>
          <span className="listen-note" style={{ margin: 0 }}>
            {TRACK.artist}
          </span>
        </span>

        <span
          aria-hidden="true"
          style={{ flex: "none", display: "inline-flex", alignItems: "center", color: "var(--muted)" }}
        >
          <SpotifyMark />
        </span>
      </a>
    </section>
  );
}
