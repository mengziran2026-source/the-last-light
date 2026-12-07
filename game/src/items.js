// Everything you can carry: a name, a description the narration can use, and a small icon
// drawn in the same flat shapes as the rooms.

export const ITEMS = {
  poker: { name: "iron poker", held: "Cold iron, worn smooth at the handle.", icon: `<svg viewBox="0 0 40 40"><path d="M9 34.5 L27.5 9" stroke="#a9b2b8" stroke-width="3.2" stroke-linecap="round"/><path d="M27.5 9 q7.5 -1.5 7 6" fill="none" stroke="#a9b2b8" stroke-width="3.2" stroke-linecap="round"/><circle cx="9" cy="34.5" r="2.1" fill="#8e979d"/></svg>` },
  broom: { name: "broom", held: "Longer than you and twice as awkward.", icon: `<svg viewBox="0 0 40 40"><path d="M22 6 L16.5 26" stroke="#8a6440" stroke-width="3.6" stroke-linecap="round"/><path d="M16.5 24 L9 35 L24 35 Z" fill="#c2a06a"/><path d="M12.5 28 L20.5 28 M11 32 L22 32" stroke="#8a6a42" stroke-width="1.1"/><rect x="14.4" y="22" width="5" height="4" rx="1" fill="#6b4a2e"/></svg>` },
  candle: { name: "candle", held: "A stub in a brass dish, and a wick that still wants to burn.", icon: `<svg viewBox="0 0 40 40"><rect x="15" y="16" width="10" height="19" rx="2" fill="#f0e4c8"/><rect x="15" y="16" width="4" height="19" fill="#fff8e6" opacity=".7"/><path d="M20 16 v-3" stroke="#3a2f22" stroke-width="1.6"/><ellipse cx="20" cy="36" rx="8" ry="2.4" fill="#8a6a42"/></svg>` },
  oil: { name: "oil can", held: "It swings and glugs. Heavier than you expected.", icon: `<svg viewBox="0 0 40 40"><path d="M8 18 h18 v13 a3 3 0 0 1 -3 3 h-12 a3 3 0 0 1 -3 -3 z" fill="#5c6b48"/><rect x="11" y="13" width="12" height="6" rx="2" fill="#6d7d55"/><path d="M26 20 L35 12 l1.6 2.2 L28 22" fill="#8d9a6e"/><path d="M12 22 h10" stroke="#95a37c" stroke-width="1.4" opacity=".7"/><path d="M13 30 q6 3 10 0" stroke="#3d4a2e" stroke-width="1.6" fill="none"/></svg>` },
  rag: { name: "sooty rag", held: "Grey with lampblack, and faintly of pipe smoke.", icon: `<svg viewBox="0 0 40 40"><path d="M9 13 l9 -3 6 4 7 -1 1 9 -5 4 1 8 -9 1 -3 -5 -7 2 -2 -9 4 -4 z" fill="#8d8578"/><path d="M14 18 q6 4 12 1" stroke="#6b6459" stroke-width="1.4" fill="none"/><circle cx="22" cy="27" r="2" fill="#5b544a" opacity=".6"/></svg>` },
  wick: { name: "spare wick", held: "Dry as straw, and it smells of the lamp.", icon: `<svg viewBox="0 0 40 40"><path d="M14 34 q-3 -8 4 -12 q7 -4 5 -12" stroke="#d8c9a6" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M14 34 q-3 -8 4 -12 q7 -4 5 -12" stroke="#a89572" stroke-width="1" fill="none" stroke-dasharray="2 3"/></svg>` },
  matches: { name: "matchbox", held: "Three matches left, maybe. You will be careful.", icon: `<svg viewBox="0 0 40 40"><rect x="7" y="15" width="26" height="15" rx="2" fill="#b4462f"/><rect x="7" y="15" width="26" height="5" rx="2" fill="#d2604a"/><path d="M12 16 v-6 M18 16 v-7 M24 16 v-5" stroke="#e6d8b8" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="9.5" r="1.9" fill="#7a2a1c"/><circle cx="18" cy="8.5" r="1.9" fill="#7a2a1c"/><circle cx="24" cy="10.5" r="1.9" fill="#7a2a1c"/></svg>` },
};

/** The name shown in the strip and in sentences: a lit candle is a different object to hold. */
export function itemName(id, isCandleLit) {
  if (id === "candle") return isCandleLit ? "lit candle" : "candle";
  return ITEMS[id] ? ITEMS[id].name : id;
}

/** The icon for the strip, with the candle's flame once it is lit. */
export function itemIcon(id, isCandleLit) {
  if (id === "candle" && isCandleLit) {
    return `<svg viewBox="0 0 40 40"><rect x="15" y="16" width="10" height="19" rx="2" fill="#f0e4c8"/><path d="M20 13 q4.5 -5 0 -8 q-4.5 3 0 8" fill="#ffb347"/><path d="M20 14 q2.6 -3 0 -5.2 q-2.6 2.2 0 5.2" fill="#fff0b8"/><ellipse cx="20" cy="36" rx="8" ry="2.4" fill="#8a6a42"/></svg>`;
  }
  return ITEMS[id] ? ITEMS[id].icon : "";
}
