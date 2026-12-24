"use client";

import { useEffect, useRef } from "react";

// Brushable foreground snowdrift perched softly along the very bottom of the viewport
// so it never creates a mid-page seam across the moving winter road.

type Puff = { x: number; y: number; vx: number; vy: number; r: number; life: number };

export function SnowPhysicsCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const STEP = 4;
    const H = 96;
    let w = 0;
    let dpr = 1;
    let raf = 0;
    let drift = new Float32Array(0);
    const puffs: Puff[] = [];
    let dark = document.documentElement.classList.contains("dark");

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(320, window.innerWidth);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(w / STEP) + 2;
      drift = new Float32Array(cols);
      for (let i = 0; i < cols; i++) {
        const t = i / cols;
        drift[i] = 12 + Math.sin(t * Math.PI * 3.1) * 5 + Math.cos(t * Math.PI * 7) * 2.5;
      }
    };

    const carve = (mx: number, my: number) => {
      if (my < -24 || my > H) return;
      const center = Math.floor(mx / STEP);
      for (let d = -16; d <= 16; d++) {
        const idx = center + d;
        if (idx >= 0 && idx < drift.length && drift[idx] > 1.5) {
          const falloff = Math.cos((d / 16) * (Math.PI / 2));
          const removed = Math.min(drift[idx], falloff * 5.5);
          drift[idx] -= removed;
          if (removed > 0.8 && Math.random() < 0.5) {
            puffs.push({
              x: idx * STEP,
              y: H - drift[idx] - 2,
              vx: (Math.random() - 0.4) * 4.5 + d * 0.1,
              vy: -(Math.random() * 3.8 + 1.2),
              r: 2.2,
              life: 1,
            });
          }
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      carve(e.clientX - rect.left, e.clientY - rect.top);
    };

    const onShake = () => {
      for (let i = 0; i < drift.length; i++) {
        drift[i] = Math.min(48, drift[i] + 7);
      }
    };

    const onClear = () => {
      for (let i = 0; i < drift.length; i++) {
        if (drift[i] > 3 && i % 3 === 0) {
          puffs.push({
            x: i * STEP,
            y: H - drift[i],
            vx: (Math.random() - 0.25) * 6,
            vy: -(Math.random() * 4.5 + 1.5),
            r: 2.4,
            life: 1,
          });
        }
        drift[i] = 2;
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, H);

      if (!reduced && Math.random() < 0.25 && drift.length) {
        const col = Math.floor(Math.random() * drift.length);
        if (drift[col] < 42) drift[col] += 0.35;
      }

      for (let i = 1; i < drift.length - 1; i++) {
        drift[i] += ((drift[i - 1] + drift[i] * 2 + drift[i + 1]) * 0.25 - drift[i]) * 0.14;
      }

      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let i = 0; i < drift.length; i++) {
        ctx.lineTo(i * STEP, H - drift[i]);
      }
      ctx.lineTo(w, H);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, H - 46, 0, H);
      if (dark) {
        grad.addColorStop(0, "rgba(210, 232, 255, 0.42)");
        grad.addColorStop(1, "rgba(18, 32, 64, 0.82)");
      } else {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.86)");
        grad.addColorStop(1, "rgba(232, 238, 248, 0.92)");
      }
      ctx.fillStyle = grad;
      ctx.fill();

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.life -= 0.032;
        if (p.life <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? `rgba(255,255,255,${p.life})` : `rgba(148,188,224,${p.life})`;
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(tick);
    };

    const themeObs = new MutationObserver(() => {
      dark = document.documentElement.classList.contains("dark");
      if (reduced) tick();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    setup();
    raf = requestAnimationFrame(tick);

    window.addEventListener("resize", setup);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("snow:shake", onShake);
    window.addEventListener("snow:clear", onClear);

    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      window.removeEventListener("resize", setup);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("snow:shake", onShake);
      window.removeEventListener("snow:clear", onClear);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed bottom-0 inset-x-0 z-30 h-[96px] w-full" />;
}
