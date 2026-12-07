# The Last Light

A small point-and-click adventure for the desktop browser, and an entry in make.fun's
*best point and click game* bounty. One storm, one dead lighthouse, one cat.

> Cormorant Point, 1897. The keeper is gone, the lamp is cold, and three ships are coming in
> blind. You are Soot, the keeper's cat. You have four good legs and no thumbs, which is the
> whole problem: the lamp wants a wick, oil, a clean lens and a turning clockwork, and none of
> them can be done the way a person would do them.

## Play it

```sh
node serve.ts            # serves game/ on http://localhost:8080
```

Any static server will do — the game is plain files with no build step and no network requests.
Open `game/index.html` through a server (ES modules do not load from `file://`).

**Mouse:** click a thing to look at it. Click an object in the strip to take it in your mouth,
then click the thing to use it there. Click empty air, or press `Esc`, to put it down.
**Keyboard:** `Tab` / arrows move between things, `Enter` touches the focused one, `1`–`9` pick
something up, `H` asks for a nudge, `L` lights up what can be touched, `M` mutes the storm.

There is one way through and no way to get stuck: nothing is ever consumed that you still need,
and the lever in the lamp room always tells you what is missing.

## How it is made

Everything is drawn as SVG in the game's own code — no images, no fonts, no audio files. The
storm, the fire and the sounds are generated at run time: `src/audio.js` makes rain from filtered
noise and every cue from oscillators, so the whole game is 24 small text files.

| path | what it does |
| --- | --- |
| `game/index.html` | the page: the stage, the subtitle bar, the strip, the two overlays |
| `game/styles.css` | the look: palette, layout, and the animations for fire, rain and the beam |
| `game/src/config.js` | numbers the rest of the code reads |
| `game/src/main.js` | boot: title card, buttons, lightning, and the `?shot=` states |
| `game/src/engine.js` | the stage: painting a room, hotspots, mouse and keyboard |
| `game/src/store.js` | the game's memory: what you carry, what you have done, the save |
| `game/src/items.js` | the seven things you can pick up, and their icons |
| `game/src/inventory.js` | the strip along the bottom |
| `game/src/narration.js` | the subtitle bar, and timing a spoken exchange |
| `game/src/audio.js` | the storm and every cue, synthesised |
| `game/src/journal.js` | Soot's instinct: one nudge at a time, never the answer |
| `game/src/story.js` | the lamp's three conditions, the keeper, and the ending |
| `game/src/ending.js` | the last card |
| `game/src/art/` | one painter per room, plus the title card and shared primitives |
| `game/src/rooms/` | one room each: its hotspots and what they do |

## Handing it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
node tools/check.mjs                                 # a practice run of the kit's gate, 15 checks
node tools/walkthrough.mjs                           # solves the game headlessly, 17 steps
```

`screenshots/` holds four real renders of the game (1280×768, taken from the running page at
`?shot=start`, `?shot=cellar`, `?shot=lamp` and `?shot=end`); the first by name is the cover.
`shots.json` records how each was reached.

`vendor/makefun-game.ts` and `serve.ts` are the kit's own files, unchanged.
`main.ts` is this entry's hand-in program.

## Licence

MIT — see `LICENSE`.
