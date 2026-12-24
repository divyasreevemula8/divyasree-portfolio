"use client";

// Original 3/4 Winter Orchestral Waltz (Web Audio API: 100% original & copyright-free).
// Combines sparkling piano/celesta twinkling notes in waltz rhythm over warm swelling strings.

type Listener = (playing: boolean) => void;

type WaltzBar = {
  bass: number;
  pad: number[];
  melody: [number, number, number];
  spark: number;
};

// 8-bar cozy winter waltz progression (Dmaj7 -> Bm7 -> Gmaj7 -> A6 -> Dmaj7 -> F#m7 -> Em7 -> A7sus4)
const WALTZ_BARS: WaltzBar[] = [
  { bass: 146.83, pad: [293.66, 369.99, 440.0, 554.37], melody: [587.33, 880.0, 1174.66], spark: 1479.98 },
  { bass: 123.47, pad: [246.94, 293.66, 369.99, 440.0], melody: [739.99, 987.77, 1174.66], spark: 1479.98 },
  { bass: 196.0, pad: [246.94, 293.66, 369.99, 493.88], melody: [987.77, 1174.66, 1479.98], spark: 1760.0 },
  { bass: 220.0, pad: [277.18, 329.63, 440.0, 554.37], melody: [1318.51, 1174.66, 880.0], spark: 1318.51 },
  { bass: 146.83, pad: [293.66, 369.99, 440.0, 587.33], melody: [739.99, 880.0, 1479.98], spark: 1760.0 },
  { bass: 185.0, pad: [220.0, 277.18, 369.99, 440.0], melody: [1318.51, 1108.73, 880.0], spark: 1479.98 },
  { bass: 164.81, pad: [246.94, 293.66, 329.63, 493.88], melody: [987.77, 1174.66, 1318.51], spark: 1975.53 },
  { bass: 220.0, pad: [293.66, 329.63, 440.0, 554.37], melody: [1174.66, 987.77, 880.0], spark: 1318.51 },
];

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let playing = false;
let timerId: number | null = null;
let waltzBeat = 0;
const listeners = new Set<Listener>();

function notify() {
  for (const fn of listeners) fn(playing);
}

function playStringChord(freqs: number[], bassFreq: number, durSec: number) {
  if (!audioCtx || !masterGain || !playing) return;
  const now = audioCtx.currentTime;

  const lp = audioCtx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(640, now);
  lp.Q.value = 0.7;

  const env = audioCtx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.068, now + 0.55);
  env.gain.setValueAtTime(0.06, now + durSec * 0.65);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.55);

  lp.connect(env);
  env.connect(masterGain);

  [bassFreq, ...freqs].forEach((f, idx) => {
    if (!audioCtx) return;
    const o1 = audioCtx.createOscillator();
    const o2 = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o1.type = idx === 0 ? "triangle" : "sawtooth";
    o2.type = "triangle";
    o1.frequency.setValueAtTime(f, now);
    o2.frequency.setValueAtTime(f * 1.0035, now);
    g.gain.value = idx === 0 ? 0.42 : 0.16;
    o1.connect(g);
    o2.connect(g);
    g.connect(lp);
    o1.start(now);
    o2.start(now);
    o1.stop(now + durSec + 0.65);
    o2.stop(now + durSec + 0.65);
  });
}

function playTwinklePiano(freq: number, delayOffset = 0, vol = 0.1) {
  if (!audioCtx || !masterGain || !playing) return;
  const now = audioCtx.currentTime + delayOffset;

  const osc = audioCtx.createOscillator();
  const bell = audioCtx.createOscillator();
  const bellGain = audioCtx.createGain();
  const env = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  bell.type = "triangle";
  bell.frequency.setValueAtTime(freq * 2, now);
  bellGain.gain.setValueAtTime(0.18, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);

  osc.connect(env);
  bell.connect(bellGain);
  bellGain.connect(env);
  env.connect(masterGain);

  osc.start(now);
  bell.start(now);
  osc.stop(now + 2.4);
  bell.stop(now + 2.4);
}

function scheduleWaltzBeat() {
  if (!playing) return;
  const barIdx = Math.floor(waltzBeat / 3) % WALTZ_BARS.length;
  const beatInBar = waltzBeat % 3;
  const bar = WALTZ_BARS[barIdx];
  const beatSec = 0.62;

  if (beatInBar === 0) {
    playStringChord(bar.pad, bar.bass, beatSec * 3);
    playTwinklePiano(bar.melody[0], 0, 0.115);
  } else if (beatInBar === 1) {
    playTwinklePiano(bar.melody[1], 0, 0.088);
  } else {
    playTwinklePiano(bar.melody[2], 0, 0.095);
    playTwinklePiano(bar.spark, 0.22, 0.048);
  }

  waltzBeat++;
  timerId = window.setTimeout(scheduleWaltzBeat, Math.round(beatSec * 1000));
}

export function isWinterMusicPlaying() {
  return playing;
}

export function subscribeWinterMusic(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function toggleWinterMusic() {
  if (typeof window === "undefined") return false;

  if (!playing) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);

      const delay = audioCtx.createDelay();
      delay.delayTime.value = 0.42;
      const fb = audioCtx.createGain();
      fb.gain.value = 0.32;
      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1900;

      masterGain.connect(audioCtx.destination);
      masterGain.connect(delay);
      delay.connect(lp);
      lp.connect(fb);
      fb.connect(delay);
      lp.connect(audioCtx.destination);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    playing = true;
    if (masterGain && audioCtx) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.78, audioCtx.currentTime, 0.35);
    }
    scheduleWaltzBeat();
  } else {
    playing = false;
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
    if (audioCtx && masterGain) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
    }
  }

  notify();
  return playing;
}
