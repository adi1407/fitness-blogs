"use client";

import { useSyncExternalStore } from "react";
import {
  EFFECTS_STORAGE_KEY,
  MIDNIGHT_MS,
  SEASON_END_MS,
  SEASON_ID,
  SEASON_PARAM,
} from "./config";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

/* ── Is the season on? <html data-season> is the source of truth. ── */

function isSeasonOn() {
  return document.documentElement.dataset.season === SEASON_ID;
}

/** Same rules as the head script. React clears the attribute on its dev-only remount. */
export function applySeason() {
  if (window.location.pathname.startsWith("/embed/")) return;
  const param = new URLSearchParams(window.location.search).get(SEASON_PARAM);
  if (param === "off") return;
  if (param === SEASON_ID || Date.now() <= SEASON_END_MS) {
    document.documentElement.dataset.season = SEASON_ID;
    emit();
  }
}

/* ── One shared clock, running only while something is showing it. ── */

let now = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function tick() {
  const previous = now;
  now = Date.now();
  // Only on crossing the end, so a forced preview after 7 Jan stays on.
  if (previous > 0 && previous <= SEASON_END_MS && now > SEASON_END_MS) {
    delete document.documentElement.dataset.season;
  }
  emit();
  timer = setTimeout(tick, 1000 - (now % 1000) + 5);
}

function subscribeClock(listener: () => void) {
  listeners.add(listener);
  if (timer === undefined) tick();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearTimeout(timer);
      timer = undefined;
    }
  };
}

function secondsLeft() {
  if (now === 0) return null;
  return Math.max(0, Math.ceil((MIDNIGHT_MS - now) / 1000));
}

/* ── Visitor's pause choice. ── */

let paused: boolean | null = null;

function isPaused() {
  if (paused === null) {
    try {
      paused = window.localStorage.getItem(EFFECTS_STORAGE_KEY) === "off";
    } catch {
      paused = false;
    }
  }
  return paused;
}

export function setEffectsPaused(next: boolean) {
  paused = next;
  try {
    if (next) window.localStorage.setItem(EFFECTS_STORAGE_KEY, "off");
    else window.localStorage.removeItem(EFFECTS_STORAGE_KEY);
  } catch {
    // Storage blocked: the choice still holds until the page is closed.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

function subscribeReducedMotion(listener: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

/** For event handlers: may we play something the visitor didn't directly ask for? */
export function canPlayEffects() {
  return isSeasonOn() && !isPaused() && !prefersReducedMotion();
}

const yes = () => true;
const no = () => false;
const none = () => null;

/**
 * True during server render and hydration so the markup is in the HTML; CSS keeps
 * it hidden when the season is off, and components then unmount themselves.
 */
export function useSeasonActive() {
  return useSyncExternalStore(subscribe, isSeasonOn, yes);
}

export function useEffectsPaused() {
  return useSyncExternalStore(subscribe, isPaused, no);
}

/** Confetti and fireworks: season on, not paused, no reduced-motion preference. */
export function useSeasonEffects() {
  const active = useSeasonActive();
  const isOff = useEffectsPaused();
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, yes);
  return active && !isOff && !reduced;
}

/** Whole seconds until midnight IST; 0 once it is 2027, null before hydration. */
export function useSecondsLeft() {
  return useSyncExternalStore(subscribeClock, secondsLeft, none);
}

/** Like `useSecondsLeft() === 0`, but re-renders only when the year turns. */
export function useIsNewYear() {
  return useSyncExternalStore(subscribeClock, () => secondsLeft() === 0, no);
}

export function splitCountdown(seconds: number | null) {
  const pad = (n: number) => String(n).padStart(2, "0");
  if (seconds === null) return { days: "--", hours: "--", minutes: "--", seconds: "--" };
  return {
    days: String(Math.floor(seconds / 86400)),
    hours: pad(Math.floor((seconds % 86400) / 3600)),
    minutes: pad(Math.floor((seconds % 3600) / 60)),
    seconds: pad(seconds % 60),
  };
}
