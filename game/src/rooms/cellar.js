// The cellar: where the keeper is, and where the spare wicks are kept.

import { paintCellar } from "../art/cellar.js";
import { has, addItem } from "../store.js";
import { say } from "../narration.js";
import { playCue } from "../audio.js";
import { goToRoom } from "./index.js";
import { talkToElias } from "../story.js";

export const cellarRoom = {
  id: "cellar",
  title: "The Cellar",
  paint: paintCellar,
  intro: "The cellar. Your candle pushes the dark back about an arm's length.",
  hotspots: [
    {
      id: "wicktin",
      name: "tin of wicks",
      box: [298, 250, 84, 66],
      when: () => !has("wick"),
      look: "A tin of spare wicks, rolled like little cigars. You take one.",
      activate() {
        if (addItem("wick")) {
          playCue("pickup");
          say("You take a spare wick between your teeth. Dry as straw, and it smells of the lamp.");
        }
      },
    },
    {
      id: "elias",
      name: "Elias",
      box: [566, 246, 306, 218],
      look: () =>
        has("wick")
          ? "He has gone quiet. His chest goes up and down. You sit on his boot, which is the most useful thing you can think to do."
          : "The keeper. Slumped against the crates with his bad leg out in front of him, breathing like a bellows with a hole in it.",
      activate: () => talkToElias(),
    },
    {
      id: "crates",
      name: "crates",
      box: [268, 354, 160, 130],
      look: "Crates of salt, crates of tallow, one crate of somebody's whole life.",
    },
    {
      id: "up",
      name: "stairs up",
      box: [50, 30, 122, 400],
      look: "The ladder back up to the storeroom.",
      activate: () => goToRoom("storeroom"),
    },
  ],
};
