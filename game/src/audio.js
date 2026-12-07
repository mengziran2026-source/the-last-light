// Sound, made from nothing but oscillators and filtered noise: rain on the glass, wind around the
// tower, and the small noises of iron, matches and brass. No files, no network, no music library.

import { MIX } from "./config.js";
import { state } from "./store.js";

let ctx = null;
let master = null;
let ready = false;

/** Browsers only allow audio after a gesture, so the first click or key press calls this. */
export function startAudio() {
  if (ctx) {
    if (ctx.state === "suspended") ctx.resume();
    return;
  }
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    ctx = new Ctx();
  } catch {
    return; // no audio device: the game plays silently
  }
  master = ctx.createGain();
  master.gain.value = state.muted ? 0 : MIX.master;
  master.connect(ctx.destination);
  startStorm();
  ready = true;
}

export function isReady() {
  return ready;
}

export function applyVolume() {
  if (master) master.gain.value = state.muted ? 0 : MIX.master;
}

/** Brown-ish noise, the raw material of rain and wind. */
function noiseBuffer(seconds) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  return buffer;
}

function startStorm() {
  // Rain: noise through a band pass, hissing at the top of the mix.
  const rain = ctx.createBufferSource();
  rain.buffer = noiseBuffer(3);
  rain.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1500;
  band.Q.value = 0.4;
  const air = ctx.createBiquadFilter();
  air.type = "highpass";
  air.frequency.value = 420;
  const rainGain = ctx.createGain();
  rainGain.gain.value = MIX.rain;
  rain.connect(band).connect(air).connect(rainGain).connect(master);
  rain.start();

  // Wind: the same noise, low and slow, breathing through a filter.
  const wind = ctx.createBufferSource();
  wind.buffer = noiseBuffer(4);
  wind.loop = true;
  const low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 380;
  low.Q.value = 2;
  const windGain = ctx.createGain();
  windGain.gain.value = MIX.wind;
  const breath = ctx.createOscillator();
  breath.frequency.value = 0.07;
  const breathDepth = ctx.createGain();
  breathDepth.gain.value = 190;
  breath.connect(breathDepth).connect(low.frequency);
  wind.connect(low).connect(windGain).connect(master);
  wind.start();
  breath.start();

  // A low drone under everything, two notes a fifth apart.
  [55, 82.5].forEach((hertz, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = hertz;
    const gain = ctx.createGain();
    gain.gain.value = i ? MIX.drone * 0.6 : MIX.drone;
    osc.connect(gain).connect(master);
    osc.start();
  });
}

function tone(frequency, duration, type = "sine", volume = 0.08, delay = 0, glideTo = 0) {
  if (!ctx || state.muted) return;
  const at = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, at);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, at + duration);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + duration + 0.05);
}

function noiseBurst(volume, duration, frequency = 2200, q = 1.1) {
  if (!ctx || state.muted) return;
  const at = ctx.currentTime;
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer(0.4);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  source.connect(filter).connect(gain).connect(master);
  source.start(at);
  source.stop(at + duration + 0.05);
}

/** Every sound in the game, by name. Rooms ask for a cue, never for a note. */
export function playCue(name) {
  if (!ctx || state.muted) return;
  switch (name) {
    case "pickup":
      tone(560, 0.1, "sine", 0.1);
      tone(840, 0.14, "sine", 0.07, 0.06);
      break;
    case "click":
      tone(320, 0.06, "triangle", 0.05);
      break;
    case "no":
      tone(190, 0.16, "sawtooth", 0.045, 0, 140);
      break;
    case "iron":
      tone(150, 0.35, "square", 0.05, 0, 90);
      noiseBurst(0.08, 0.2, 900, 2);
      break;
    case "match":
      noiseBurst(0.16, 0.28, 3200, 0.8);
      tone(1200, 0.12, "sine", 0.04, 0.05);
      break;
    case "flame":
      tone(420, 0.5, "sine", 0.06, 0, 620);
      noiseBurst(0.05, 0.4, 1400, 1);
      break;
    case "gear":
      tone(240, 0.1, "square", 0.035);
      tone(180, 0.12, "square", 0.03, 0.1);
      break;
    case "voice":
      tone(150, 0.05, "sine", 0.02);
      break;
    case "win":
      [261.6, 329.6, 392, 523.3, 659.3].forEach((hertz, i) =>
        tone(hertz, 3.2, "sine", 0.055, i * 0.16),
      );
      break;
    default:
      break;
  }
}
