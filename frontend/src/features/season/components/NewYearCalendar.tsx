"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import { useSeasonEffects } from "../useSeason";

// Client only: it renders today's date, which a cached server page would get wrong.
const MagicCalendar = dynamic(() => import("@/components/ui/magic-calendar"), { ssr: false });

/**
 * Festival calendar for the home band. Downloads as it nears the screen, inside a
 * box of its final height. Sound stays off; the tour runs only while effects are on.
 */
export function NewYearCalendar() {
  const boxRef = useRef<HTMLDivElement>(null);
  const isNear = useInView(boxRef, { once: true, margin: "600px" });
  const effects = useSeasonEffects();

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <div ref={boxRef} className="min-h-[499px] text-left">
        {isNear ? (
          // The key remounts it on pause, which also clears an effect in progress.
          <MagicCalendar
            key={effects ? "live" : "still"}
            autoplay={effects}
            birthday={null}
            sound={false}
          />
        ) : null}
      </div>
      <p className="mt-4 text-center text-sm text-white/70">Tap a marked date to celebrate it.</p>
    </div>
  );
}
