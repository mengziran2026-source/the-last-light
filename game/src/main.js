// Boot: the title card, the two ways in, the buttons along the bottom, and the storm's lightning.

import { state, newGame, loadSave, hasSave, has, setFlag, addItem } from "./store.js";
import { say } from "./narration.js";
import { startAudio } from "./audio.js";
import { beginGame, revealHotspots, toggleSound, render } from "./engine.js";
import { nextHint } from "./journal.js";
import { goToRoom } from "./rooms/index.js";
import { setRestartHandler, showEnding } from "./ending.js";

const title = document.getElementById("title");

function enterGame() {
  beginGame();
  say(
    "The lamp is out. It is the only thing you are sure of. That, and that you are a cat, and that somebody has to do something.",
  );
}

document.getElementById("btnStart").addEventListener("click", () => {
  startAudio();
  newGame();
  title.classList.add("hide");
  enterGame();
  goToRoom("cottage");
});

document.getElementById("btnContinue").addEventListener("click", () => {
  startAudio();
  if (loadSave()) {
    title.classList.add("hide");
    enterGame();
    say("You are where you left off. The storm has not let up.");
  } else {
    document.getElementById("btnStart").click();
  }
});

document.getElementById("btnHint").addEventListener("click", () => {
  startAudio();
  say(`<strong>Soot's instinct:</strong> ${nextHint()}`);
});

document.getElementById("btnLook").addEventListener("click", () => {
  startAudio();
  revealHotspots();
});

document.getElementById("btnSound").addEventListener("click", () => {
  startAudio();
  toggleSound();
});

document.getElementById("btnRestart").addEventListener("click", () => {
  newGame();
  document.getElementById("ending").classList.remove("show");
  goToRoom("cottage");
});

setRestartHandler(() => {
  newGame();
  document.getElementById("ending").classList.remove("show");
  beginGame();
  goToRoom("cottage");
});

if (hasSave()) document.getElementById("btnContinue").style.display = "";

/* The storm interrupts itself now and then. */
setInterval(() => {
  if (Math.random() < 0.45) return;
  const flash = document.getElementById("flash");
  flash.classList.add("on");
  setTimeout(() => flash.classList.remove("on"), 90);
  setTimeout(() => {
    flash.classList.add("on");
    setTimeout(() => flash.classList.remove("on"), 70);
  }, 190);
}, 9000);

/* -------------------- states for the screenshots -------------------- */

// The screenshots in screenshots/ are taken from this page with ?shot=<name>, which sets the game
// up where the picture is worth taking. Nothing here is drawn for the camera: it is the game.

const shots = {
  start() {
    newGame();
    addItem("poker");
    addItem("candle");
    setFlag("candleLit");
    setFlag("readNote");
    beginGame();
    goToRoom("cottage");
    say(
      "The tower door is warped shut and the iron latch has jammed. Through the gap you can see the tongue of it, stuck fast.",
      { hold: true },
    );
    setTimeout(() => document.getElementById("stage").classList.add("showhs"), 60);
  },
  cellar() {
    newGame();
    ["poker", "candle", "broom", "oil"].forEach(addItem);
    setFlag("candleLit");
    setFlag("stairsOpen");
    setFlag("talkedElias");
    beginGame();
    goToRoom("cellar");
    say(
      "Fell on the cellar stair. Ankle's gone. Two days, maybe three. I stopped counting when the matches ran out.",
      { who: "Elias", hold: true },
    );
    setTimeout(() => document.getElementById("stage").classList.add("showhs"), 60);
  },
  lamp() {
    newGame();
    ["poker", "candle", "oil", "rag", "wick"].forEach(addItem);
    setFlag("candleLit");
    setFlag("stairsOpen");
    setFlag("lampOil");
    setFlag("wickSet");
    setFlag("lampLit");
    setFlag("lensClean");
    setFlag("clockOil");
    setFlag("talkedElias");
    setFlag("won");
    beginGame();
    goToRoom("lamp");
    say(
      "The shutter swings wide, and the lens throws the flame out — one long gold arm, sweeping the water.",
      { hold: true },
    );
    setTimeout(() => document.getElementById("stage").classList.add("showhs"), 60);
  },
  end() {
    newGame();
    ["poker", "candle", "oil", "rag", "wick"].forEach(addItem);
    ["candleLit", "stairsOpen", "lampOil", "wickSet", "lampLit", "lensClean", "clockOil", "won", "talkedElias"].forEach(
      (flag) => setFlag(flag),
    );
    beginGame();
    goToRoom("lamp");
    showEnding(true);
  },
};

const requested = new URLSearchParams(window.location.search).get("shot");
if (requested && shots[requested]) {
  startAudio();
  shots[requested]();
}
