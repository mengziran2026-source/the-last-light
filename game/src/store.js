// The game's memory: where you are, what you carry, what you have done. Every change runs through
// here, so the view can be told to repaint and the save can be kept in step.

import { SAVE_KEY } from "./config.js";

export const state = {
  scene: "cottage",
  carried: [],
  chosen: null,
  flags: {},
  muted: false,
  finished: false,
};

const watchers = [];

/** Ask to be told whenever anything in the game changes. */
export function onChange(fn) {
  watchers.push(fn);
}

function announce() {
  save();
  for (const fn of watchers) fn(state);
}

export function has(id) {
  return state.carried.includes(id);
}

export function flag(key) {
  return !!state.flags[key];
}

export function setFlag(key, value = true) {
  state.flags[key] = value;
  announce();
}

/** Put something in the strip. Returns false when it is already there. */
export function addItem(id) {
  if (state.carried.includes(id)) return false;
  state.carried.push(id);
  state.chosen = null;
  announce();
  return true;
}

export function chooseItem(id) {
  state.chosen = state.chosen === id ? null : id;
  announce();
}

export function clearChoice() {
  state.chosen = null;
  announce();
}

export function chosenItem() {
  return state.chosen;
}

export function enterRoom(id) {
  state.scene = id;
  state.chosen = null;
  announce();
}

export function finish() {
  state.finished = true;
  announce();
}

/* ------------------------------ saving ------------------------------ */

export function save() {
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({ scene: state.scene, carried: state.carried, flags: state.flags }),
    );
  } catch {
    // A browser with storage turned off still plays; it just forgets.
  }
}

export function hasSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    return !!(raw && raw.flags && Object.keys(raw.flags).length > 0);
  } catch {
    return false;
  }
}

export function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (!raw) return false;
    state.scene = raw.scene || "cottage";
    state.carried = Array.isArray(raw.carried) ? raw.carried : [];
    state.flags = raw.flags || {};
    state.chosen = null;
    announce();
    return true;
  } catch {
    return false;
  }
}

export function forget() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Nothing to forget.
  }
}

export function newGame() {
  forget();
  state.scene = "cottage";
  state.carried = [];
  state.flags = {};
  state.chosen = null;
  state.finished = false;
  announce();
}

export function setMuted(muted) {
  state.muted = muted;
}
