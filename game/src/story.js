// The lamp, and the keeper: the three things that have to be true at once before the light will
// turn, the conversation in the cellar, and the four seconds after the shutter opens.

import { flag, setFlag, has, finish } from "./store.js";
import { say, script } from "./narration.js";
import { playCue } from "./audio.js";
import { showEnding } from "./ending.js";

/** A flame needs a wick, and a wick needs oil. Soot will not stop it burning, only shining. */
export function lightBurner() {
  if (flag("lampLit")) {
    say("It is lit. Leave it be.");
    return;
  }
  if (!flag("wickSet")) {
    playCue("no");
    say("There is no wick in it. A flame needs something to hold on to.");
    return;
  }
  if (!flag("lampOil")) {
    playCue("no");
    say(
      "The wick catches — and burns dry, and dies. It needs oil in the reservoir first. Of course it does.",
    );
    return;
  }
  setFlag("lampLit");
  playCue("flame");
  say(
    "The flame takes, blue at the root and gold at the tip. The lens gathers it up and holds it, and the whole room goes the colour of butter.",
  );
}

/**
 * The lever is the honesty of the puzzle: each pull shows you the next thing missing, in the
 * order the keeper's note gave, and the last one gives you the ending.
 */
export function pullShutterLever() {
  if (flag("won")) {
    say("The light is already out there, sweeping. Nothing left to do but watch it.");
    return;
  }
  if (!flag("lampLit")) {
    playCue("no");
    say(
      "You throw your weight on the lever. The shutters open on darkness. There is nothing inside to shine.",
    );
    return;
  }
  if (!flag("lensClean")) {
    playCue("no");
    say(
      "The shutters bang open — and the light that comes out is a brown, sickly smear that dies before it reaches the water. Soot. He warned you about the soot.",
    );
    return;
  }
  if (!flag("clockOil")) {
    playCue("no");
    say(
      "The shutters open and the light leaps out across the bay — and stops. Dead still. The clockwork groans, grinds, and refuses. Dry as a bone. A light that does not turn is a light that says <em>here I am, come and get it.</em>",
    );
    return;
  }
  openTheShutter();
}

function openTheShutter() {
  setFlag("won");
  playCue("win");
  setTimeout(() => {
    finish();
    showEnding(has("wick") && flag("talkedElias"));
  }, 4200);
}

/** Elias, in the cellar. He remembers whether you have already been, and what you are carrying. */
export function talkToElias() {
  if (flag("talkedElias")) {
    if (flag("won")) {
      say("He stirs when you headbutt his hand. \u201CStill here,\u201D he says, to no one in particular.");
      return;
    }
    if (has("wick")) {
      setFlag("talkedElias");
      script([
        ["Elias", "You found them, then. Good girl."],
        ["Elias", "Go on up. I will be down here, being useless and grateful."],
      ]);
      return;
    }
    say("He stirs when you headbutt his hand. \u201CStill here,\u201D he says, to no one in particular.");
    return;
  }

  setFlag("talkedElias");
  script([
    ["Elias", "Soot? ...Thought I'd dreamed you."],
    ["Elias", "Fell on the cellar stair. Ankle's gone. Two days, maybe three. I stopped counting when the matches ran out."],
    ["Elias", "The lamp's out. There's ships out there, girl. Three of them, coming in blind."],
    ["Elias", "Listen to me. Upstairs — the reservoir, and a wick, there's a tin of them by the crates here. And the clockwork wants oil or the lens won't turn. It has to turn."],
    ["Elias", "Go on. You're the only one of us with four good legs."],
  ]);
  setTimeout(() => {
    playCue("voice");
    say("You press your head into his hand. He smells of pipe smoke and cold iron. Then you go.");
  }, 12500);
}
