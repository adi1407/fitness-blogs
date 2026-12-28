"use client";

import { useEffect, useRef } from "react";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { CONFETTI_COLORS } from "../config";

const FIRST_SHOW_MS = 600;
const RAIN_MS = 2500;
const RAIN_STEP_MS = 90;
/** Quiet time between shows, so the navbar isn't moving constantly. */
const REST_MS = 10_000;

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Poppers from both ends of the navbar, then a short confetti fall across it. */
export default function NavbarConfettiShow() {
  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const rain = (endsAt: number) => {
      const pieces = window.innerWidth < 768 ? 2 : 5;
      for (let i = 0; i < pieces; i++) {
        confettiRef.current?.fire({
          particleCount: 1,
          angle: 270,
          spread: 50,
          startVelocity: between(1, 5),
          gravity: between(0.3, 0.55),
          drift: between(-0.4, 0.4),
          ticks: 160,
          scalar: between(0.55, 0.85),
          colors: [CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]],
          origin: { x: Math.random(), y: -0.1 },
        });
      }
      timer =
        Date.now() < endsAt
          ? setTimeout(rain, RAIN_STEP_MS, endsAt)
          : setTimeout(show, REST_MS);
    };

    const show = () => {
      if (document.visibilityState !== "visible") {
        timer = setTimeout(show, REST_MS);
        return;
      }
      const popper = {
        particleCount: window.innerWidth < 768 ? 18 : 40,
        spread: 40,
        startVelocity: window.innerWidth < 768 ? 18 : 38,
        gravity: 0.5,
        ticks: 120,
        scalar: 0.75,
        colors: CONFETTI_COLORS,
      };
      confettiRef.current?.fire({ ...popper, angle: 15, origin: { x: 0, y: 0.7 } });
      confettiRef.current?.fire({ ...popper, angle: 165, origin: { x: 1, y: 0.7 } });
      rain(Date.now() + RAIN_MS);
    };

    timer = setTimeout(show, FIRST_SHOW_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Confetti
      ref={confettiRef}
      manualstart
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
