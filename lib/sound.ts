/**
 * The two small sounds. Both are generated files served from this site, both
 * are silent when the visitor mutes them in the nav, and neither ever plays
 * without a tap. A shared short cooldown keeps them from landing on top of
 * each other if two controls are hit at once.
 */
let last = 0;

export function soundOn(): boolean {
  try {
    return window.localStorage.getItem("sound") !== "off";
  } catch {
    return true;
  }
}

export function playSound(file: "luffy-laugh" | "switch", volume = 0.26) {
  if (!soundOn()) return;
  const now = Date.now();
  if (now - last < 140) return;
  last = now;
  const audio = new Audio(file === "luffy-laugh" ? "/luffy-laugh.mp3" : `/${file}.wav`);
  audio.volume = volume;
  void audio.play().catch(() => {
    /* a browser that refuses without a gesture just stays quiet */
  });
}
