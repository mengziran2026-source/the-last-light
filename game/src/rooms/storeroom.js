// The storeroom: shelves of things, a barrel nobody can open, and the hatch down to the cellar.

import { paintStoreroom } from "../art/storeroom.js";
import { flag, has, addItem, setFlag } from "../store.js";
import { say } from "../narration.js";
import { playCue } from "../audio.js";
import { goToRoom } from "./index.js";

export const storeroomRoom = {
  id: "storeroom",
  title: "The Storeroom",
  paint: paintStoreroom,
  intro: "The storeroom. Cold, and smelling of oil and mice.",
  hotspots: [
    {
      id: "oilcan",
      name: "oil can",
      box: [262, 72, 76, 62],
      when: () => !flag("oilDown"),
      look: "A tin of lamp oil on the top shelf, pushed right to the back. Far too high. You are a cat, not a giraffe.",
      use: {
        broom: () => {
          setFlag("oilDown");
          playCue("iron");
          say(
            "You hook the broom head behind the tin and drag. It tips, hangs, and falls — a hollow clang, then the smell of oil, sharp and good.",
          );
        },
        poker: () =>
          say("The poker is too short to reach, and you would only knock it somewhere worse."),
        matches: () => say("Setting fire to the oil is the opposite of the plan."),
      },
      useDefault: () => say("Too high. You need something long."),
    },
    {
      id: "oilfloor",
      name: "oil can",
      box: [218, 486, 96, 66],
      when: () => flag("oilDown") && !has("oil"),
      look: "The tin, on its side in the dust. Still more than half full.",
      activate() {
        if (addItem("oil")) {
          playCue("pickup");
          say("You take the oil can by the handle. It swings and glugs and is heavier than you expected.");
        }
      },
    },
    {
      id: "rag",
      name: "rag",
      box: [404, 204, 70, 82],
      when: () => !has("rag"),
      look: "A rag on a hook, gone grey with soot and lampblack.",
      activate() {
        if (addItem("rag")) {
          playCue("pickup");
          say("You pull the rag down off its hook. It smells of soot and, faintly, of him.");
        }
      },
    },
    {
      id: "barrel",
      name: "barrel",
      box: [462, 364, 140, 124],
      look: "The big oil barrel, tapped and rusted shut. Plenty inside, none of it coming out tonight.",
    },
    {
      id: "trapdoor",
      name: "cellar hatch",
      box: [614, 466, 222, 96],
      look: () =>
        flag("candleLit")
          ? "The cellar hatch is open on blackness and a smell of wet stone."
          : "An open hatch to the cellar. The dark in it is total — thick as the inside of a pocket.",
      activate() {
        if (!flag("candleLit")) {
          playCue("no");
          say(
            "You put one paw into the dark and take it back out. There is something down there. You are not going down without a light.",
          );
          return;
        }
        goToRoom("cellar");
      },
    },
    {
      id: "porthole",
      name: "porthole",
      box: [666, 66, 120, 120],
      look: "Through the salt glass: the sea standing up on its hind legs. The wind has a voice tonight.",
    },
    {
      id: "back",
      name: "the cottage",
      box: [860, 132, 132, 368],
      look: "Back to the warm room.",
      activate: () => goToRoom("cottage"),
    },
  ],
};
