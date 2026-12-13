"use client";

import { useSyncExternalStore } from "react";

// A soft generative drone, built live in the browser. No audio files.
// It starts only when the visitor turns it on (browsers block auto-play anyway).

let on = false;
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let stopFns: (() => void)[] = [];
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

const NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25]; // C pentatonic, one per companion

function start() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  void ctx.resume();
  const c = ctx;
  master = c.createGain();
  master.gain.value = 0;
  master.connect(c.destination);
  master.gain.linearRampToValueAtTime(0.5, c.currentTime + 2.5);

  [110, 164.81, 220, 277.18].forEach((f, i) => {
    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const voice = c.createGain();
    voice.gain.value = 0.05 / (i * 0.6 + 1);
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.05 + i * 0.03;
    const depth = c.createGain();
    depth.gain.value = voice.gain.value * 0.7;
    lfo.connect(depth).connect(voice.gain);
    osc.connect(voice).connect(master!);
    osc.start();
    lfo.start();
    stopFns.push(() => {
      osc.stop();
      lfo.stop();
    });
  });
  on = true;
  emit();
}

function stop() {
  if (!ctx || !master) return;
  const m = master;
  m.gain.cancelScheduledValues(ctx.currentTime);
  m.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
  const fns = stopFns;
  stopFns = [];
  setTimeout(() => {
    fns.forEach((f) => f());
    m.disconnect();
  }, 700);
  on = false;
  emit();
}

export function toggleSound() {
  if (on) stop();
  else start();
}

/** A short soft note, played when you hover a companion. Only sounds if sound is on. */
export function pluck(i: number) {
  if (!on || !ctx || !master) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = NOTES[i % NOTES.length] * 2;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + 1.3);
}

export function useSoundOn() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => {
        subs.delete(cb);
      };
    },
    () => on,
    () => false,
  );
}
