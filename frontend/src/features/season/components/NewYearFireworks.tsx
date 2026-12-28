"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import type { FireworksHandle } from "@/components/ui/fancy-fireworks-hdr";
import { FIREWORK_COLORS } from "../config";
import { useSeasonEffects } from "../useSeason";

// Browser only (WebGPU, else WebGL2). A device with neither just shows the starry band.
const FireworksHdr = dynamic(() => import("@/components/ui/fancy-fireworks-hdr"), { ssr: false });

/** Fractions of the sky where the heading and goals sit: no bursts, dimmer sparks. */
const TEXT_AREA_DESKTOP = { x0: 0, y0: 0.27, x1: 0.5, y1: 1 };
const TEXT_AREA_STACKED = { x0: 0, y0: 0.45, x1: 1, y1: 1 };

function keepTextClear(handle: FireworksHandle) {
  const twoColumns = window.matchMedia("(min-width: 1024px)").matches;
  handle.setKeepClear(twoColumns ? TEXT_AREA_DESKTOP : TEXT_AREA_STACKED);
}

/**
 * The home band's sky. Fires by itself and wherever the band is tapped. Downloads
 * as it nears the screen, sleeps off-screen, and unmounts when effects are paused.
 */
export function NewYearFireworks() {
  const skyRef = useRef<HTMLDivElement>(null);
  const isNear = useInView(skyRef, { once: true, margin: "300px" });
  const effects = useSeasonEffects();

  return (
    <div ref={skyRef} className="ny-sky" aria-hidden="true">
      {isNear && effects ? (
        <FireworksHdr palette={FIREWORK_COLORS} ambientIntensity={0.6} onReady={keepTextClear} />
      ) : null}
    </div>
  );
}
