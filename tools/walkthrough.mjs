// A headless walkthrough: solves the game the way a player would — taking each thing, using it in
// the right place, and pulling the lever last — and fails loudly if any step does not do what the
// story says it does. Run it before submitting:
//
//   node tools/walkthrough.mjs
//
// It stubs just enough browser to let the game's own modules run under Node: no shortcuts, the
// same room objects and hotspot actions the browser calls.

const stub = () => ({
  classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  style: {},
  dataset: {},
  innerHTML: "",
  textContent: "",
  children: [],
  offsetWidth: 0,
  addEventListener() {},
  getBoundingClientRect: () => ({ left: 0, top: 0 }),
});

globalThis.document = {
  getElementById: stub,
  querySelector: stub,
  querySelectorAll: () => [],
  addEventListener() {},
  body: stub(),
};
globalThis.window = { addEventListener() {}, location: { search: "", reload() {} } };
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };

const { state, has, flag, newGame } = await import("../game/src/store.js");
const { goToRoom, ROOMS } = await import("../game/src/rooms/index.js");

const problems = [];
const expect = (what, ok) => {
  if (!ok) problems.push(what);
  console.log(`${ok ? "ok  " : "FAIL"}  ${what}`);
};

const spot = (room, id) => {
  const found = ROOMS[room].hotspots.find((h) => h.id === id);
  if (!found) throw new Error(`no hotspot ${room}.${id}`);
  return found;
};
const take = (room, id) => spot(room, id).activate();
const use = (room, id, item) => {
  const action = spot(room, id).use?.[item];
  if (!action) throw new Error(`no use of ${item} on ${room}.${id}`);
  action();
};

newGame();

// the cottage
take("cottage", "matches");
take("cottage", "poker");
take("cottage", "candle");
take("cottage", "broom");
expect("four things taken from the cottage", ["matches", "poker", "candle", "broom"].every(has));

expect("the cellar is refused in the dark", (() => { goToRoom("storeroom"); spot("storeroom", "trapdoor").activate(); return state.scene === "storeroom"; })());

use("cottage", "fire", "candle");
expect("the candle lights at the fire", flag("candleLit"));

use("cottage", "stairdoor", "poker");
expect("the poker opens the tower door", flag("stairsOpen"));

// the storeroom
goToRoom("storeroom");
use("storeroom", "oilcan", "broom");
expect("the broom knocks the oil tin down", flag("oilDown"));
take("storeroom", "oilfloor");
take("storeroom", "rag");
expect("oil and rag carried", has("oil") && has("rag"));

// the cellar
spot("storeroom", "trapdoor").activate();
expect("the lit candle gets you into the cellar", state.scene === "cellar");
take("cellar", "wicktin");
spot("cellar", "elias").activate();
expect("the wick is taken and the keeper spoken to", has("wick") && flag("talkedElias"));

// the lamp room, in the wrong order first
goToRoom("lamp");
spot("lamp", "lever").activate();
expect("the lever does nothing with a cold lamp", !flag("won"));

use("lamp", "burner", "wick");
expect("the spare wick seats without oil", flag("wickSet") && !flag("lampLit"));
use("lamp", "burner", "matches");
expect("a dry wick will not stay lit", !flag("lampLit"));

use("lamp", "reservoir", "oil");
use("lamp", "burner", "matches");
expect("oil and wick make a flame", flag("lampLit"));

spot("lamp", "lever").activate();
expect("a sooty lens stops the light", !flag("won"));
use("lamp", "lens", "rag");
expect("the lens is cleaned", flag("lensClean"));

spot("lamp", "lever").activate();
expect("dry clockwork stops the light", !flag("won"));
use("lamp", "clockwork", "oil");
expect("the clockwork is oiled", flag("clockOil"));

spot("lamp", "lever").activate();
expect("the shutter opens and the light turns", flag("won"));

console.log(`\n${problems.length === 0 ? "the walkthrough finishes" : `${problems.length} step(s) wrong`}`);
if (problems.length > 0) process.exitCode = 1;
