"use client";

import { useEffect, useRef } from "react";

// Organic powdery snow mound perched right ABOVE the rounded top rim of storybook cards,
// tapering naturally at both corners.

export function SnowCapOverlay({ height = 18 }: { height?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const STEP = 4;
    let w = 320;
    let cap: number[] = [];
    let dark = document.documentElement.classList.contains("dark");

    const draw = () => {
      ctx.clearRect(0, 0, w, height);
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < cap.length; i++) {
        ctx.lineTo(i * STEP, height - cap[i]);
      }
      ctx.lineTo(w, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 0, 0, height);
      if (dark) {
        grad.addColorStop(0, "#eef5ff");
        grad.addColorStop(1, "#c8daf0");
      } else {
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(1, "#e6eef8");
      }
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.65)" : "rgba(175,196,220,0.55)";
      ctx.lineWidth = 0.9;
      ctx.stroke();
    };

    const init = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      w = Math.max(180, Math.floor(r.width - 28));
      canvas.width = w;
      canvas.height = height;
      const n = Math.ceil(w / STEP) + 1;
      cap = Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const taper = Math.sin(Math.min(1, Math.min(t, 1 - t) * 7) * (Math.PI / 2));
        const mound =
          7.5 +
          Math.sin(t * Math.PI * 5.2) * 2.1 +
          Math.sin(t * Math.PI * 13.7 + 1.2) * 1.4 +
          Math.cos(t * Math.PI * 23.1) * 0.8;
        return mound * taper;
      });
      draw();
    };

    const themeObs = new MutationObserver(() => {
      dark = document.documentElement.classList.contains("dark");
      draw();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    init();
    window.addEventListener("resize", init);
    return () => {
      themeObs.disconnect();
      window.removeEventListener("resize", init);
    };
  }, [height]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute -top-[16px] left-3.5 right-3.5 z-20"
      style={{ height, width: "calc(100% - 28px)" }}
    />
  );
}
