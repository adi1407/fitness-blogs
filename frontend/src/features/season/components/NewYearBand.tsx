"use client";

import Link from "next/link";
import { ArrowRight, Dumbbell, Flame, Salad } from "lucide-react";
import { GOALS_2027, SEASON_YEAR } from "../config";
import { splitCountdown, useSeasonActive, useSecondsLeft } from "../useSeason";
import { EffectsToggle } from "./EffectsToggle";
import { NewYearCalendar } from "./NewYearCalendar";
import { NewYearFireworks } from "./NewYearFireworks";
import { NewYearSnow } from "./NewYearSnow";

const GOAL_ICONS = {
  "lose-fat": Flame,
  "build-muscle": Dumbbell,
  "eat-better": Salad,
} as const;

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

/** Home page band under the hero: countdown, a next step for 2027 and a festival calendar. */
export function NewYearBand() {
  const active = useSeasonActive();
  if (!active) return null;

  return (
    <section className="ny-only ny-band" aria-labelledby="ny-band-title">
      <div className="ny-stars" aria-hidden="true" />
      <NewYearFireworks />
      <NewYearSnow />
      <div className="fk-page relative grid grid-cols-1 items-center gap-12 py-14 text-center sm:py-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:text-left">
        <div>
          <div className="ny-clock justify-center lg:justify-start">
            <Clock />
          </div>

          <h2
            id="ny-band-title"
            className="mt-8 text-3xl font-bold tracking-tight text-balance sm:text-5xl"
          >
            What&apos;s your {SEASON_YEAR} goal?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/75 sm:text-lg">
            Pick one and take the first step today.
          </p>

          <ul className="mx-auto mt-8 grid max-w-xl gap-3 text-left lg:mx-0">
            {GOALS_2027.map((goal) => {
              const Icon = GOAL_ICONS[goal.id];
              return (
                <li key={goal.id}>
                  <Link
                    href={goal.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-[#0A0A0A]/70 p-4 transition-colors hover:border-[#FF9800]"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FF9800] text-[#0A0A0A]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 text-lg font-semibold">
                        {goal.label}
                        <ArrowRight
                          className="size-4 text-[#FFD54F] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug text-white/70">
                        {goal.blurb}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <EffectsToggle className="mt-6 text-white/70 hover:text-white" />
        </div>

        <NewYearCalendar />
      </div>
    </section>
  );
}
