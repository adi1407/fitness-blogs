"use client";

import { Pause, Play } from "lucide-react";
import { setEffectsPaused, useEffectsPaused, useSeasonActive } from "../useSeason";

/** Pauses the navbar confetti, snow, fireworks and calendar tour, and remembers the choice. */
export function EffectsToggle({ className = "" }: { className?: string }) {
  const active = useSeasonActive();
  const paused = useEffectsPaused();
  if (!active) return null;

  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      onClick={() => setEffectsPaused(!paused)}
      className={`ny-only ny-motion-only inline-flex h-9 items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline ${className}`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {paused ? "Resume New Year effects" : "Pause New Year effects"}
    </button>
  );
}
