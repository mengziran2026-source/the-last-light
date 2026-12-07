// Soot's instinct: one useful thought at a time, always the next thing the story wants, never the
// whole answer. Asked for with the button, or the H key.

import { has, flag } from "./store.js";

const STEPS = [
  {
    when: () => !has("broom"),
    hint: "Something long and bristly leans against the wall by the tower door.",
  },
  {
    when: () => !has("poker"),
    hint: "The fireplace has a full set of tools, and one of them is a very good lever.",
  },
  {
    when: () => !has("candle"),
    hint: "There is a candle stub on the desk. The fire is still alive enough to light it.",
  },
  {
    when: () => !flag("stairsOpen"),
    hint: "That tower door is jammed. Iron pries iron — the poker will do it.",
  },
  {
    when: () => !has("rag"),
    hint: "There is a rag on a hook in the storeroom. Soot steals half a lamp's light.",
  },
  {
    when: () => !flag("oilDown"),
    hint: "The oil tin is on the top shelf. Cats are not giraffes. Use the broom.",
  },
  {
    when: () => !has("oil"),
    hint: "The tin is on the floor now. Take it.",
  },
  {
    when: () => !has("wick"),
    hint: "Go down into the cellar — but not without a lit candle. There is a tin of spare wicks by the crates.",
  },
  {
    when: () => !flag("lampOil"),
    hint: "In the lamp room, at the top of the tower: pour the oil into the reservoir.",
  },
  {
    when: () => !flag("wickSet"),
    hint: "Seat the spare wick in the burner.",
  },
  {
    when: () => !flag("lampLit"),
    hint: "Strike a match to the burner. Or touch the lit candle to it.",
  },
  {
    when: () => !flag("lensClean"),
    hint: "Clean the lens with the sooty rag, then pull the shutter lever.",
  },
  {
    when: () => !flag("clockOil"),
    hint: "The clockwork is dry. Oil the brass gears, then pull the lever again.",
  },
  {
    when: () => !flag("won"),
    hint: "Pull the shutter lever. Everything is ready now.",
  },
];

export function nextHint() {
  const step = STEPS.find((s) => s.when());
  return step ? step.hint : "There is nothing left to do but watch it turn.";
}
