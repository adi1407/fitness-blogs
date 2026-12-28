"use client";

import { SEASON_YEAR } from "../config";
import { splitCountdown, useSeasonActive, useSecondsLeft } from "../useSeason";
import { EffectsToggle } from "./EffectsToggle";
import { NewYearCalendar } from "./NewYearCalendar";
import { NewYearFireworks } from "./NewYearFireworks";
import { NewYearSnow } from "./NewYearSnow";

function Clock() {
  const left = useSecondsLeft();

  if (left === 0) {
    return (
      <p className="text-5xl font-bold tracking-tighter text-[#FFD54F] sm:text-7xl">
        Happy {SEASON_YEAR}
      </p>
    );
  }

  const parts = splitCountdown(left);
  const units = [
    { label: "Days", value: parts.days },
    { label: "Hours", value: parts.hours },
    { label: "Minutes", value: parts.minutes },
    { label: "Seconds", value: parts.seconds },
  ];

  return (
    <div
      role="timer"
      aria-label={`Countdown to midnight IST, 1 January ${SEASON_YEAR}`}
      className="grid w-full max-w-md grid-cols-4 gap-2 sm:max-w-xl sm:gap-4"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-2xl border border-white/15 bg-[#0A0A0A]/70 px-1 py-3 text-center sm:py-4"
        >
          <span className="block text-3xl leading-none font-bold text-[#FFD54F] tabular-nums sm:text-5xl">
            {unit.value}
          </span>
          <span className="mt-2 block text-[11px] font-medium text-white/70 sm:text-xs">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Home page band under the hero: a countdown beside a festival calendar. */
export function NewYearBand() {
  const active = useSeasonActive();
  if (!active) return null;

  return (
    <section className="ny-only ny-band" aria-labelledby="ny-band-title">
      <div className="ny-stars" aria-hidden="true" />
      <NewYearFireworks />
      <NewYearSnow />
      <div className="fk-page relative grid grid-cols-1 items-center gap-8 py-10 text-center sm:py-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:text-left">
        <div>
          <h2 id="ny-band-title" className="text-lg font-semibold text-white/85 sm:text-xl">
            New Year {SEASON_YEAR}
          </h2>
          <div className="ny-clock justify-center lg:justify-start">
            <Clock />
          </div>
          <EffectsToggle className="text-white/70 hover:text-white" />
        </div>

        <NewYearCalendar />
      </div>
    </section>
  );
}
