// Drawing helpers every painter shares: a deterministic pseudo-random number so a scene looks
// the same each time it is repainted, animated rain inside a window, and one lamp flame.

/**
 * A unit number from an integer seed (0 to 1). Deterministic on purpose: the cottage stones and
 * the storeroom jars must not shuffle when a room is repainted after you pick something up.
 */
export function hashUnit(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Rain falling inside a clipped rectangle, as SVG lines that loop at different speeds. */
export function rainLines(x, y, width, height, count, seed) {
  let marks = "";
  for (let i = 0; i < count; i++) {
    const px = x + hashUnit(seed + i) * width;
    const len = 10 + hashUnit(seed + i * 3) * 16;
    const dur = 0.75 + hashUnit(seed + i * 7) * 0.7;
    const delay = -hashUnit(seed + i * 11) * 2;
    marks += `<line class="rainline" x1="${px.toFixed(1)}" y1="${y}" x2="${(px - 6).toFixed(1)}" y2="${y + len}"
      stroke="#bcd8ee" stroke-opacity=".38" stroke-width="1.4" stroke-linecap="round"
      style="animation-duration:${dur.toFixed(2)}s;animation-delay:${delay.toFixed(2)}s"/>`;
  }
  return marks;
}

/** One flame, drawn as three nested tongues and nudged by CSS so it never sits still. */
export function flameShape(cx, cy, scale, mood) {
  return `<g transform="translate(${cx},${cy}) scale(${scale})"><g class="flame ${mood || ""}">
    <path d="M0 0 q-11 -12 -3 -26 q3 -8 3 -14 q7 9 9 20 q2 13 -9 20 z" fill="#ff8a2b" opacity=".85"/>
    <path d="M0 0 q-6 -8 -1 -16 q2 -5 2 -9 q4 6 5 12 q1 8 -6 13 z" fill="#ffd166"/>
    <path d="M0 0 q-3 -5 0 -10 q2 4 1 10 z" fill="#fff3c4"/>
  </g></g>`;
}
