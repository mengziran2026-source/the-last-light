// The keeper's cottage: the room you wake in, and everything in it that answers back.

import { paintCottage } from "../art/cottage.js";
import { flag, has, addItem, setFlag } from "../store.js";
import { say } from "../narration.js";
import { playCue } from "../audio.js";
import { goToRoom } from "./index.js";

export const cottageRoom = {
  id: "cottage",
  title: "The Keeper's Cottage",
  paint: paintCottage,
  intro:
    "The cottage. Rain on the glass, the fire down to embers, and no keeper. Out past the point, three lights where there should be none.",
  hotspots: [
    {
      id: "matches",
      name: "matchbox",
      box: [226, 186, 56, 38],
      when: () => !has("matches"),
      look: "A tin matchbox on the mantel, gone soft with damp. Three matches left, maybe.",
      activate() {
        if (addItem("matches")) {
          playCue("pickup");
          say("You nose the matchbox off the mantel and catch it. Three matches. You will be careful.");
        }
      },
    },
    {
      id: "fire",
      name: "fireplace",
      box: [76, 258, 162, 214],
      look: () =>
        flag("candleLit")
          ? "The last of the fire sits low and orange, like a cat deciding whether to move."
          : "Embers in the grate, banked for the night. Not dead. Not quite.",
      use: {
        candle: () => {
          if (flag("candleLit")) {
            say("It is already lit, and very pleased about it.");
            return;
          }
          setFlag("candleLit");
          playCue("flame");
          say(
            "You dip the wick into the embers until it catches. The cottage gets a little bigger.",
          );
        },
        matches: () => say("No need. There is still fire here, if you are patient with it."),
        wick: () =>
          say("You are not going to set the spare wick alight. That one is for upstairs."),
      },
      useDefault: () => say("The fire does not want your help."),
    },
    {
      id: "poker",
      name: "iron poker",
      box: [300, 336, 50, 160],
      when: () => !has("poker"),
      look: "A poker, leaning where he always leaves it. Cold iron, worn smooth at the handle.",
      activate() {
        if (addItem("poker")) {
          playCue("iron");
          say(
            "You get your teeth around the handle and drag the poker off the stand. It is heavier than it looks.",
          );
        }
      },
    },
    {
      id: "window",
      name: "window",
      box: [336, 60, 240, 176],
      look: "Rain going sideways. Beyond the glass the bay is all white water and no moon, and out past the point there are lights that should not be there. Ships, coming in blind.",
    },
    {
      id: "note",
      name: "note",
      box: [500, 360, 96, 54],
      look: "His writing, gone shaky at the end.",
      activate() {
        setFlag("readNote");
        say(
          "A note in a keeper's careful hand: <em>Soot — if I am not back by dark, the lamp needs three things. A wick, and oil, and the clockwork turning. The order matters. And do not let the glass foul with soot; it steals half the light.</em>",
        );
      },
    },
    {
      id: "candle",
      name: "candle",
      box: [392, 330, 56, 62],
      when: () => !has("candle"),
      look: "A stub of candle in a brass dish.",
      activate() {
        if (addItem("candle")) {
          playCue("pickup");
          say("You take the candle stub gently in your mouth. Wax, and old smoke.");
        }
      },
    },
    {
      id: "broom",
      name: "broom",
      box: [640, 292, 56, 232],
      when: () => !has("broom"),
      look: "A broom leaning in the corner, bristles splayed from years of the same floor.",
      activate() {
        if (addItem("broom")) {
          playCue("pickup");
          say("You drag the broom down. It is longer than you and twice as awkward.");
        }
      },
    },
    {
      id: "stairdoor",
      name: "tower door",
      box: [698, 128, 118, 374],
      look: () =>
        flag("stairsOpen")
          ? "The door stands open on sixty steps of cold iron."
          : "The tower door is warped shut and the iron latch has dropped and jammed. Through the gap you can see the tongue of it, stuck fast. No paw will ever turn that.",
      use: {
        poker: () => {
          if (flag("stairsOpen")) {
            say("It is already open.");
            return;
          }
          setFlag("stairsOpen");
          playCue("iron");
          say(
            "You wedge the poker into the gap and lean with everything you have. The latch gives with a sound like a curse, and the door swings in on the dark.",
          );
        },
        broom: () => say("The broom is too thick and too soft. Iron, you need iron."),
        matches: () => say("Burning the door down is not a plan. It is barely a thought."),
      },
      useDefault: () => say("That will not budge a jammed iron latch."),
      activate: () => {
        if (flag("stairsOpen")) goToRoom("lamp");
        else say("Shut fast. You would need something iron to pry the latch.");
      },
    },
    {
      id: "storeroom",
      name: "storeroom",
      box: [846, 118, 148, 382],
      look: "The storeroom door stands open. It smells of salt and oil and mice.",
      activate: () => goToRoom("storeroom"),
    },
    {
      id: "soot",
      name: "Soot",
      box: [230, 396, 84, 76],
      look: "You. Black cat, white whisker, four good legs. Keeper's cat since the winter he found you in the coal scuttle. Somebody has to do something about that lamp, and it looks like it is going to be you.",
    },
  ],
};
