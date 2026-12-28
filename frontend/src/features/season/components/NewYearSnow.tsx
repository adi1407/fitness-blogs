"use client";

import { Snowfall } from "@/components/ui/snowfall";
import { useSeasonEffects } from "../useSeason";

/** Snow over the home band's night sky, lighter where the columns stack. */
export function NewYearSnow() {
  // False on the server and while hydrating, so `window` is safe below.
  const effects = useSeasonEffects();
  if (!effects) return null;

  const twoColumns = window.matchMedia("(min-width: 1024px)").matches;
  return <Snowfall count={twoColumns ? 220 : 110} speed={0.45} />;
}
