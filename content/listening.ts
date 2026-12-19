/**
 * "Listening to" card.
 *
 * This is Madhav's own YouTube Music playlist, "FL:777" on his channel
 * (@madmaxgaming129). The title and the embed URL both come from YouTube's
 * oEmbed response for the playlist URL, not from guesswork.
 *
 * Set this to null to remove the card from the site.
 */
export type Listening = {
  heading: string;
  title: string;
  note: string;
  playlistId: string;
  playlistUrl: string;
};

export const listening: Listening | null = {
  heading: "Listening to",
  title: "FL:777",
  note: "YouTube Music playlist",
  playlistId: "PLykxuQFJ-ZU1tMgSaJk3yFGp1Q2KP67jJ",
  playlistUrl:
    "https://music.youtube.com/playlist?list=PLykxuQFJ-ZU1tMgSaJk3yFGp1Q2KP67jJ",
};
