// The stage: paints the room, lays the hotspots over it, and turns a click, a tap or a key into
// an action. Mouse and keyboard both drive the same three verbs — look, take, use.

import { state, onChange, chosenItem, chooseItem, clearChoice } from "./store.js";
import { say, setCuePlayer } from "./narration.js";
import { playCue, startAudio, applyVolume } from "./audio.js";
import { itemName } from "./items.js";
import { currentRoom } from "./rooms/index.js";
import { renderInventory } from "./inventory.js";
import { nextHint } from "./journal.js";

const sceneLayer = document.getElementById("scene");
const hoverLabel = document.getElementById("hover");
const heldChip = document.getElementById("heldChip");
const stage = document.getElementById("stage");

let focusIndex = 0;
let playing = false;

const candleLit = () => !!state.flags.candleLit;

/* ------------------------------ painting ------------------------------ */

export function visibleHotspots() {
  return currentRoom().hotspots.filter((spot) => !spot.when || spot.when());
}

function hotspotMarkup() {
  return visibleHotspots()
    .map((spot, index) => {
      const [x, y, width, height] = spot.box;
      return `<g class="hs${index === focusIndex ? " focused" : ""}" data-id="${spot.id}">
        <rect class="hsr" x="${x}" y="${y}" width="${width}" height="${height}" rx="8"/>
      </g>`;
    })
    .join("");
}

export function renderScene() {
  const room = currentRoom();
  const svg = room.paint();
  sceneLayer.innerHTML = svg.replace(/<\/svg>\s*$/, `${hotspotMarkup()}</svg>`);
  document.getElementById("roomname").textContent = room.title;
  const spots = visibleHotspots();
  if (focusIndex >= spots.length) focusIndex = 0;
}

export function render() {
  renderScene();
  renderInventory();
  const held = chosenItem();
  heldChip.textContent = held ? itemName(held, candleLit()) : "";
  heldChip.classList.toggle("show", !!held);
}

/* ------------------------------ acting ------------------------------ */

function lookAt(spot) {
  const text = typeof spot.look === "function" ? spot.look() : spot.look;
  if (text) say(text);
  playCue("click");
}

function useOn(spot, item) {
  const name = itemName(item, candleLit());
  if (spot.use && spot.use[item]) {
    spot.use[item]();
    return;
  }
  if (spot.useDefault) {
    spot.useDefault(item);
    return;
  }
  playCue("no");
  say(`The ${name} does nothing to the ${spot.name}.`);
}

function interact(spot) {
  if (!spot) return;
  const held = chosenItem();
  if (held) {
    useOn(spot, held);
    clearChoice();
    return;
  }
  if (spot.activate) {
    spot.activate();
    return;
  }
  lookAt(spot);
}

/* ------------------------------ pointer ------------------------------ */

function spotFromEvent(event) {
  const group = event.target.closest ? event.target.closest(".hs") : null;
  if (!group) return null;
  return visibleHotspots().find((spot) => spot.id === group.dataset.id) || null;
}

sceneLayer.addEventListener("click", (event) => {
  startAudio();
  const spot = spotFromEvent(event);
  if (!spot) return;
  interact(spot);
  updateCursor(null);
});

sceneLayer.addEventListener("mousemove", (event) => {
  const spot = spotFromEvent(event);
  if (spot) {
    showHover(spot, event);
    updateCursor(spot);
  } else {
    hideHover();
    updateCursor(null);
  }
});

sceneLayer.addEventListener("mouseleave", hideHover);

function showHover(spot, event) {
  const rect = stage.getBoundingClientRect();
  hoverLabel.textContent = spot.name;
  hoverLabel.style.left = `${event.clientX - rect.left}px`;
  hoverLabel.style.top = `${event.clientY - rect.top}px`;
  hoverLabel.classList.add("show");
}

function hideHover() {
  hoverLabel.classList.remove("show");
}

/** The cursor is part of the conversation: it says whether this thing is walked to, looked at, or used. */
function updateCursor(spot) {
  const held = chosenItem();
  stage.dataset.verb = !spot ? (held ? "use" : "walk") : held ? "use" : spot.activate ? "go" : "look";
}

/* ------------------------------ keyboard ------------------------------ */

window.addEventListener("keydown", (event) => {
  if (!playing) return;
  const spots = visibleHotspots();
  const key = event.key;

  if (key === "Tab" || key === "ArrowRight" || key === "ArrowDown") {
    event.preventDefault();
    focusIndex = (focusIndex + 1) % Math.max(1, spots.length);
    renderScene();
    const spot = spots[focusIndex];
    if (spot) say(spot.name, { hold: true });
    return;
  }
  if (key === "ArrowLeft" || key === "ArrowUp") {
    event.preventDefault();
    focusIndex = (focusIndex - 1 + spots.length) % Math.max(1, spots.length);
    renderScene();
    const spot = spots[focusIndex];
    if (spot) say(spot.name, { hold: true });
    return;
  }
  if (key === "Enter") {
    event.preventDefault();
    startAudio();
    interact(spots[focusIndex]);
    return;
  }
  if (key === "Escape") {
    if (state.chosen) clearChoice();
    return;
  }
  if (key === "l" || key === "L") {
    revealHotspots();
    return;
  }
  if (key === "h" || key === "H") {
    say(`<strong>Soot's instinct:</strong> ${nextHint()}`);
    return;
  }
  if (key === "m" || key === "M") {
    toggleSound();
    return;
  }
  if (/^[1-9]$/.test(key)) {
    const id = state.carried[Number(key) - 1];
    if (id) chooseItem(id);
  }
});

/* ------------------------------ controls ------------------------------ */

export function revealHotspots() {
  stage.classList.add("showhs");
  clearTimeout(revealHotspots.timer);
  revealHotspots.timer = setTimeout(() => stage.classList.remove("showhs"), 2600);
}

export function toggleSound() {
  state.muted = !state.muted;
  applyVolume();
  const button = document.getElementById("btnSound");
  button.textContent = state.muted ? "Muted" : "Sound";
  button.classList.toggle("on", state.muted);
}

export function setPlaying(value) {
  playing = value;
}

export function focusFirstHotspot() {
  focusIndex = 0;
}

export function beginGame() {
  stage.classList.add("playing");
  playing = true;
  document.getElementById("title").classList.add("hide");
  render();
}

onChange(() => {
  if (playing) render();
});

setCuePlayer(playCue);
