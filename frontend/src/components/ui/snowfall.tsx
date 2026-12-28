"use client";

// The snow layer of "Snow Effect Hero Section" by Faisal-wahiduzzaman (21st.dev),
// without its photo slideshow and overlay.
import * as React from "react";

export interface SnowfallProps {
  /** Number of snowflakes. */
  count?: number;
  /** Fall speed multiplier. */
  speed?: number;
  /** Sideways drift. Negative blows left. */
  wind?: number;
  /** Snow follows the pointer in 3D. */
  parallax?: boolean;
}

/**
 * Snow that fills its positioned parent, and rests while that parent is off-screen.
 * Don't render it for visitors who prefer reduced motion.
 */
export function Snowfall({
  count = 400,
  speed = 0.6,
  wind = 0,
  parallax = true,
}: SnowfallProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    // Draw one soft flake once, then stamp it for every particle
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sctx = sprite.getContext("2d")!;
    const gradient = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.4, "rgba(255,255,255,0.8)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    sctx.fillStyle = gradient;
    sctx.fillRect(0, 0, 64, 64);

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;
    const wrap = (v: number) => ((((v + 1000) % 2000) + 2000) % 2000) - 1000;

    const flakes = Array.from({ length: count }, () => ({
      x: rand(-1000, 1000),
      y: rand(-1000, 1000),
      z: rand(-1000, 1000),
      vx: rand(-1.5, 1.5),
      vy: rand(3, 7),
      vz: rand(-1.5, 1.5),
      size: rand(6, 14),
    }));

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const pointer = { x: 0, y: 0 };
    const camera = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left - rect.width / 2;
      pointer.y = e.clientY - rect.top - rect.height / 2;
    };
    if (parallax) host.addEventListener("pointermove", onMove);

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      // 1 = one frame at 60fps, so speed is the same on 120Hz screens
      const dt = Math.min((now - last) / (1000 / 60), 3);
      last = now;

      const ease = 1 - Math.pow(0.95, dt);
      camera.x += (pointer.x - camera.x) * ease;
      camera.y += (pointer.y - camera.y) * ease;

      ctx.clearRect(0, 0, width, height);
      const focal = height * 0.65;

      for (const f of flakes) {
        f.x = wrap(f.x + (f.vx + wind) * speed * dt);
        f.y = wrap(f.y + f.vy * speed * dt);
        f.z = wrap(f.z + f.vz * speed * dt);

        const depth = 1000 - f.z;
        if (depth < 50) continue;
        const scale = focal / depth;
        // Near flakes shift more than far ones
        const shift = 1 - depth / 1000;
        const px = width / 2 + f.x * scale + camera.x * shift * 0.3;
        const py = height / 2 + f.y * scale + camera.y * shift * 0.3;
        const size = Math.min(f.size * scale, 24);

        ctx.globalAlpha = Math.min(1, Math.max(0.2, scale * 1.2));
        ctx.drawImage(sprite, px - size / 2, py - size / 2, size, size);
      }

      frame = requestAnimationFrame(draw);
    };

    // Only animate while visible on screen
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    visibility.observe(host);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", onMove);
      ctx.clearRect(0, 0, width, height);
    };
  }, [count, speed, wind, parallax]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export default Snowfall;
