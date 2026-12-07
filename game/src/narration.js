// The subtitle bar: one line at a time, in the narrator's voice or the keeper's. Every room and
// every object speaks through here, so the pacing of a scene lives in one place.

import { NARRATION_HOLD_MS } from "./config.js";

const line = document.getElementById("subtitle");
let hideTimer = null;
let sequence = 0;

/**
 * Show one line. `who` puts a name above it (Elias), `hold` keeps it up until something else
 * replaces it, and `sound` names a sound cue to play with it.
 */
export function say(text, options = {}) {
  const { who = "", hold = false, cue = null } = options;
  if (cue) playCue(cue);
  line.innerHTML =
    (who ? `<span class="who">${who}</span>` : "") + `<span class="line">${text}</span>`;
  line.classList.remove("show");
  void line.offsetWidth;
  line.classList.add("show");
  clearTimeout(hideTimer);
  if (!hold) hideTimer = setTimeout(() => line.classList.remove("show"), NARRATION_HOLD_MS);
}

/** A spoken exchange, one line after another, timed to the length of each line. */
export function script(lines) {
  const mine = ++sequence;
  let index = 0;
  const step = () => {
    if (mine !== sequence || index >= lines.length) return;
    const [who, text] = lines[index++];
    say(text, { who, cue: "voice" });
    setTimeout(step, Math.min(5200, 1500 + text.length * 42));
  };
  step();
}

/** Cut a running exchange short, as when you walk out of the room. */
export function hush() {
  sequence += 1;
}

export function clearLine() {
  clearTimeout(hideTimer);
  line.classList.remove("show");
}

// The audio module registers itself here so narration never imports it directly.
let playCue = () => {};
export function setCuePlayer(fn) {
  playCue = fn;
}
