// The strip along the bottom: what Soot is carrying, and which of it is in her mouth. Click an
// object to pick it up, click the world to use it there.

import { state, chooseItem, chosenItem, has } from "./store.js";
import { ITEMS, itemIcon, itemName } from "./items.js";
import { say } from "./narration.js";
import { playCue } from "./audio.js";

const strip = document.getElementById("inventory");

const candleLit = () => !!state.flags.candleLit;

export function renderInventory() {
  strip.innerHTML = state.carried
    .map(
      (id) => `<button class="slot${state.chosen === id ? " chosen" : ""}" data-item="${id}"
        aria-label="${itemName(id, candleLit())}" title="${itemName(id, candleLit())}">
        ${itemIcon(id, candleLit())}</button>`,
    )
    .join("");
}

/** The name of the object in hand, or an empty string. */
export function heldName() {
  const id = chosenItem();
  return id ? itemName(id, candleLit()) : "";
}

export function describeHeld() {
  const id = chosenItem();
  if (!id) return "";
  return ITEMS[id] ? ITEMS[id].held : "";
}

strip.addEventListener("click", (event) => {
  const slot = event.target.closest(".slot");
  if (!slot) return;
  const id = slot.dataset.item;
  playCue("click");
  chooseItem(id);
  if (has(id) && chosenItem() === id) {
    say(`You take the ${itemName(id, candleLit())} in your mouth. Now: on what?`, {
      cue: "pickup",
    });
  }
});
