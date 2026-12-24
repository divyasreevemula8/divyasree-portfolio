"use client";

import { useEffect, useRef } from "react";

// Realistic natural snowfall matching crisp varied-size, varied-opacity snow dots.
// Listens for window "snow:shake" to trigger a brief winter flurry.

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  ph: number;
  freq: number;
  amp: number;
  alpha: number;
};

export function GlobalSnowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let flurryUntil = 0;
    let windPhase = 0;
    let dark = document.documentElement.classList.contains("dark");
    const flakes: Flake[] = [];

    const seed = (count: number) => {
      while (flakes.length < count) {
        const z = Math.random();
        flakes.push({
          x: Math.random() * (w || window.innerWidth),
          y: Math.random() * (h || window.innerHeight),
          r: 0.9 + z * z * 2.4,
          vy: 0.35 + z * 0.95,
          vx: (Math.random() - 0.42) * (0.18 + z * 0.32),
          ph: Math.random() * Math.PI * 2,
          freq: 0.012 + Math.random() * 0.015,
          amp: 0.14 + z * 0.34,
          alpha: 0.24 + z * 0.72,
        });
      }
      if (flakes.length > count) flakes.length = count;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (flakes.length === 0) seed(110);
    };

    const onShake = () => {
      flurryUntil = performance.now() + 4500;
      seed(220);
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const isFlurry = now < flurryUntil;
      if (!isFlurry && flakes.length > 110) {
        flakes.length = Math.max(110, flakes.length - 1);
      }

      windPhase += 0.004;
      const gust = Math.sin(windPhase) * 0.28 + (isFlurry ? 0.8 : 0);

      for (const f of flakes) {
        f.ph += f.freq;
        f.y += f.vy * (isFlurry ? 2.0 : 1);
        f.x += (f.vx + gust * (f.r / 3)) * (isFlurry ? 1.7 : 1) + Math.sin(f.ph) * f.amp;
        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        if (f.x < -8) f.x = w + 8;
        if (f.x > w + 8) f.x = -8;

        if (!dark && f.r > 1.5) {
          ctx.fillStyle = `rgba(98, 108, 134, ${f.alpha * 0.14})`;
          ctx.beginPath();
          ctx.arc(f.x + 0.5, f.y + 0.8, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = dark ? `rgba(238, 245, 255, ${f.alpha})` : `rgba(255, 255, 255, ${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const themeObs = new MutationObserver(() => {
      dark = document.documentElement.classList.contains("dark");
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    resize();
    raf = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    window.addEventListener("snow:shake", onShake);
    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("snow:shake", onShake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}
