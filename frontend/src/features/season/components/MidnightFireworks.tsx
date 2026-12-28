"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { MIDNIGHT_MS } from "../config";
import { playFireworks } from "../confetti";
import { applySeason, useIsNewYear, useSeasonEffects } from "../useSeason";

/** A laptop that wakes up hours later has missed the moment. */
const GRACE_MS = 30_000;

/**
 * Mounted once in the root layout. Plays fireworks for anyone watching as the
 * clock hits zero; arriving or reloading after midnight doesn't replay them.
 */
export function MidnightFireworks() {
  const isNewYear = useIsNewYear();
  const effects = useSeasonEffects();
  const sawOldYear = useRef(false);

  // React's dev-only remount clears the attribute the head script set. No-op in production.
  useLayoutEffect(applySeason, []);

  useEffect(() => {
    if (!isNewYear) {
      // `isNewYear` is also false during hydration, so check the clock itself.
      sawOldYear.current = Date.now() < MIDNIGHT_MS;
      return;
    }
    if (!sawOldYear.current) return;
    sawOldYear.current = false;

    const onTime = Date.now() - MIDNIGHT_MS < GRACE_MS;
    if (!effects || !onTime || document.visibilityState !== "visible") return;
    return playFireworks();
  }, [isNewYear, effects]);

  return null;
}
