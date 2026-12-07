// Constants for the whole game: one place for numbers the rest of the code reads.

export const STAGE_WIDTH = 1000;
export const STAGE_HEIGHT = 600;

/** How long a line of narration stays up before it fades, in milliseconds. */
export const NARRATION_HOLD_MS = 14000;

/** The save slot. Bumping the version abandons saves from an older shape. */
export const SAVE_KEY = "cormorant-point.save.v1";

/** Sound levels, so the storm never drowns the story. */
export const MIX = {
  master: 0.85,
  rain: 0.085,
  wind: 0.11,
  drone: 0.045,
};
