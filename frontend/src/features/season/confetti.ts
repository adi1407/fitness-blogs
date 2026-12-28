import type { CreateTypes, Options } from "canvas-confetti";
import { CONFETTI_COLORS } from "./config";
import { canPlayEffects } from "./useSeason";

/** Above the header (1000), below modals (1200). The library's default of 100 is hidden. */
const Z_INDEX = 1100;

let library: Promise<CreateTypes> | null = null;

/** Fetched the first time something fires, so it costs nothing on page load. */
function load() {
  library ??= import("canvas-confetti").then(
    (mod) => mod.default as CreateTypes,
    (error) => {
      library = null;
      throw error;
    },
  );
  return library;
}

async function fire(options: Options) {
  try {
    const confetti = await load();
    void confetti({
      colors: CONFETTI_COLORS,
      zIndex: Z_INDEX,
      disableForReducedMotion: true,
      ...options,
    });
  } catch {
    // Decoration only: a failed download must never surface to the visitor.
  }
}

function centreOf(el: Element) {
  const box = el.getBoundingClientRect();
  return {
    x: (box.left + box.width / 2) / window.innerWidth,
    y: (box.top + box.height / 2) / window.innerHeight,
  };
}

/** Small celebration for a saved calculator result. */
export function celebrateFrom(el: Element | null) {
  if (!el || !canPlayEffects()) return;
  void fire({
    origin: centreOf(el),
    angle: 90,
    spread: 65,
    startVelocity: 28,
    particleCount: 45,
    ticks: 130,
  });
}

/** About six seconds of fireworks. Returns a function that stops them early. */
export function playFireworks(durationMs = 6000) {
  const endsAt = Date.now() + durationMs;
  const burst = () => {
    if (Date.now() >= endsAt) {
      clearInterval(timer);
      return;
    }
    void fire({
      origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 },
      spread: 360,
      startVelocity: 26,
      particleCount: 55,
      gravity: 0.7,
      ticks: 90,
      scalar: 0.9,
    });
  };
  const timer = setInterval(burst, 450);
  burst();

  return () => {
    clearInterval(timer);
    void library?.then((confetti) => confetti.reset()).catch(() => {});
  };
}
