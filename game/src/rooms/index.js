// The rooms, in the order the game can reach them, and the one way to walk between them.

import { state, enterRoom } from "../store.js";
import { say, hush } from "../narration.js";
import { cottageRoom } from "./cottage.js";
import { storeroomRoom } from "./storeroom.js";
import { cellarRoom } from "./cellar.js";
import { lampRoom } from "./lamp-room.js";

export const ROOMS = {
  cottage: cottageRoom,
  storeroom: storeroomRoom,
  cellar: cellarRoom,
  lamp: lampRoom,
};

/** Walk into a room: stop whatever was being said, set the scene, say where you are. */
export function goToRoom(id) {
  const room = ROOMS[id];
  if (!room) return;
  hush();
  enterRoom(id);
  if (room.intro) say(room.intro);
}

export function currentRoom() {
  return ROOMS[state.scene] || cottageRoom;
}
