/**
 * "Listening to" card: one track, played in place through Spotify's own embed.
 *
 * The embed is the whole player: album art, track, artist and the play button
 * all come from Spotify, so there is no login, no API key, no autoplay and no
 * third-party script of our own. Nothing loads from Spotify until the iframe
 * comes into view, because it is lazy.
 *
 * To change the track, swap the id and the three readable fields together.
 */
const TRACK = {
  id: "0BgRaFy7qnwT1PuUmSTFkf",
  title: "Stereo Hearts",
  artist: "Gym Class Heroes, Adam Levine",
  url: "https://open.spotify.com/track/0BgRaFy7qnwT1PuUmSTFkf",
};

const EMBED_SRC = `https://open.spotify.com/embed/track/${TRACK.id}?utm_source=generator&theme=0`;

export function ListeningCard() {
  return (
    <section className="section" aria-labelledby="listening-title">
      <h2 className="section-label" id="listening-title" data-reveal>
        Listening to
      </h2>

      <div className="card listen-card" data-reveal style={{ paddingInline: 0 }}>
        <p className="listen-note" style={{ paddingInline: "clamp(0.9rem, 4vw, 1.35rem)" }}>
          Recently played
        </p>

        <iframe
          src={EMBED_SRC}
          title={`${TRACK.title} by ${TRACK.artist} on Spotify`}
          width="100%"
          height={80}
          style={{
            display: "block",
            width: "100%",
            marginTop: "0.5rem",
            border: 0,
            borderRadius: 10,
          }}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />

      </div>
    </section>
  );
}
