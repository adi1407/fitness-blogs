"use client";

import { SEASON_YEAR } from "../config";
import { useIsNewYear, useSeasonActive } from "../useSeason";

/** One-line footer greeting. */
export function SeasonGreeting({ className = "" }: { className?: string }) {
  const active = useSeasonActive();
  const isNewYear = useIsNewYear();
  if (!active) return null;

  return (
    <p className={`ny-only text-sm font-semibold ${className}`}>
      {isNewYear
        ? `Happy New Year ${SEASON_YEAR} from fitlives.`
        : `Here's to a stronger ${SEASON_YEAR}.`}
    </p>
  );
}
