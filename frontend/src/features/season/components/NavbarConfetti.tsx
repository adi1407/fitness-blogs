"use client";

import dynamic from "next/dynamic";
import { useSeasonEffects } from "../useSeason";

// Separate chunk: nothing is downloaded out of season, when paused or with reduced motion.
const NavbarConfettiShow = dynamic(() => import("./NavbarConfettiShow"), { ssr: false });

/** Automatic confetti inside the navbar while the New Year season is on. */
export function NavbarConfetti() {
  return useSeasonEffects() ? <NavbarConfettiShow /> : null;
}
