// The lamp room at the top of the tower: the lens, the burner, the reservoir, the clockwork, and
// the shutter lever that throws the light out over the water.

import { paintLampRoom } from "../art/lamp-room.js";
import { flag, has, setFlag } from "../store.js";
import { say } from "../narration.js";
import { playCue } from "../audio.js";
import { goToRoom } from "./index.js";
import { lightBurner, pullShutterLever } from "../story.js";

export const lampRoom = {
  id: "lamp",
  title: "The Lamp Room",
  paint: paintLampRoom,
  intro:
    "Sixty steps, and the cold gets into your paws. Then: the lamp room, and the whole black sea outside the glass.",
  hotspots: [
    {
      id: "lens",
      name: "the lens",
      box: [368, 146, 264, 196],
      look: () =>
        flag("lensClean")
          ? "Clean glass now, and cold as a winter window. Your reflection looks back at you, all ears."
          : "The great lens. A winter of soot on the glass, thick enough that the whole light would come out brown and useless.",
      use: {
        rag: () => {
          if (flag("lensClean")) {
            say("It is clean. You have done this.");
            return;
          }
          setFlag("lensClean");
          playCue("click");
          say(
            "You work the rag around the glass in circles, the way he does. It comes away black. Underneath, the lens is enormous and clear and looking at the sea.",
          );
        },
        oil: () => say("Oil on the glass would only make it worse."),
        wick: () => say("That is not a cloth."),
      },
      useDefault: () =>
        say(
          "You drag a paw across it and leave a clean stripe in the soot. You would need a proper cloth.",
        ),
    },
    {
      id: "burner",
      name: "burner",
      box: [458, 332, 84, 54],
      look: () =>
        flag("lampLit")
          ? "A good clean flame, standing up straight."
          : flag("wickSet")
            ? "A new wick, dry and waiting."
            : "The burner is choked with a wick burnt down to nothing but a black curl.",
      use: {
        wick: () => {
          if (flag("wickSet")) {
            say("The wick is already seated.");
            return;
          }
          setFlag("wickSet");
          playCue("click");
          say(
            "You seat the new wick in the burner, the way you have watched him do it a hundred times from the top of the ladder.",
          );
        },
        matches: () => lightBurner(),
        candle: () => lightBurner(),
      },
      useDefault: () => say("The burner only wants a wick and a flame."),
    },
    {
      id: "reservoir",
      name: "oil reservoir",
      box: [440, 384, 120, 62],
      look: () =>
        flag("lampOil")
          ? "The reservoir is full. It smells like the storeroom."
          : "The reservoir is dry as a bone. Not a drop in it.",
      use: {
        oil: () => {
          if (flag("lampOil")) {
            say("It is already full. Do not flood it.");
            return;
          }
          setFlag("lampOil");
          playCue("pickup");
          say(
            "You tip the can and pour until the little float rises. The oil goes down dark and patient.",
          );
        },
      },
      useDefault: () => say("It wants oil. Only oil."),
    },
    {
      id: "clockwork",
      name: "clockwork",
      box: [610, 356, 120, 108],
      look: () =>
        flag("clockOil")
          ? "The gears are wet with oil and turning smooth. The lens will sweep now, all night, on its own."
          : "Brass gears at the foot of the lens, dry and stiff with salt. Without them the light would only point one way, and one way is not enough.",
      use: {
        oil: () => {
          if (flag("clockOil")) {
            say("Oiled already. It is happy.");
            return;
          }
          setFlag("clockOil");
          playCue("gear");
          say(
            "You drip oil along the teeth of the gears. They loosen, sigh, and take up the weight of the lens.",
          );
        },
        rag: () => say("Wiping them will not make them turn."),
      },
      useDefault: () => say("It needs oil, not encouragement."),
    },
    {
      id: "lever",
      name: "shutter lever",
      box: [248, 278, 106, 142],
      look: "The iron lever that opens the shutters. It took a man's whole arm. You have four legs and a tail and no thumbs whatsoever.",
      activate: () => pullShutterLever(),
    },
    {
      id: "window",
      name: "window",
      box: [820, 88, 146, 208],
      look: "From up here you can see three lights in the bay where there should be water. They are waiting for one more.",
    },
    {
      id: "down",
      name: "stairs down",
      box: [32, 462, 154, 108],
      look: "Sixty steps down, and then sixty more to the cellar.",
      activate: () => goToRoom("cottage"),
    },
  ],
};
