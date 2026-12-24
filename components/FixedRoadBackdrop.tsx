"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

// Zero-blur 3-Scene Studio-Ghibli watercolor scroll journey:
// Scene 1: Snowy Pine Trailhead (Hero)
// Scene 2: Winding Snowy Village with Cottages, Firewood & Lantern (Middle Sections)
// Scene 3: Cozy Glowing Winter Cabin & Firewood Clearing (My Toolkit -> Let's Talk)

export function FixedRoadBackdrop() {
  const s1Ref = useRef<HTMLDivElement>(null);
  const s2Ref = useRef<HTMLDivElement>(null);
  const s3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const s1Op = Math.max(0, Math.min(1, 1 - (p - 0.04) / 0.1));
      const s2In = Math.max(0, Math.min(1, (p - 0.04) / 0.1));
      const s2Out = Math.max(0, Math.min(1, 1 - (p - 0.78) / 0.1));
      const s2Op = Math.min(s2In, s2Out);
      const s3Op = Math.max(0, Math.min(1, (p - 0.78) / 0.1));

      if (s1Ref.current) {
        s1Ref.current.style.opacity = s1Op.toFixed(3);
        s1Ref.current.style.visibility = s1Op > 0.001 ? "visible" : "hidden";
        if (!reduced && s1Op > 0.001) {
          s1Ref.current.style.transform = `scale3d(${(1 + Math.min(0.2, p) * 0.45).toFixed(4)}, ${(1 + Math.min(0.2, p) * 0.45).toFixed(4)}, 1)`;
        }
      }

      if (s2Ref.current) {
        s2Ref.current.style.opacity = s2Op.toFixed(3);
        s2Ref.current.style.visibility = s2Op > 0.001 ? "visible" : "hidden";
        if (!reduced && s2Op > 0.001) {
          const p2 = Math.max(0, Math.min(1, (p - 0.04) / 0.84));
          const sc = (1 + p2 * 0.08).toFixed(4);
          s2Ref.current.style.transform = `scale3d(${sc}, ${sc}, 1) translate3d(0, ${(-p2 * 1.8).toFixed(2)}%, 0)`;
        }
      }

      if (s3Ref.current) {
        s3Ref.current.style.opacity = s3Op.toFixed(3);
        s3Ref.current.style.visibility = s3Op > 0.001 ? "visible" : "hidden";
        if (!reduced && s3Op > 0.001) {
          const p3 = Math.max(0, Math.min(1, (p - 0.78) / 0.22));
          const sc = (1.04 - p3 * 0.04).toFixed(4);
          s3Ref.current.style.transform = `scale3d(${sc}, ${sc}, 1)`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Scene 1: Snowy Pine Trailhead */}
      <div
        ref={s1Ref}
        className="absolute inset-0 h-full w-full will-change-transform"
        style={{ transformOrigin: "50% 62%", opacity: 1 }}
      >
        <img
          src={asset("/hero-backdrop-day.jpg")}
          alt=""
          className="scene-day absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        <img
          src={asset("/hero-backdrop-night.jpg")}
          alt=""
          className="scene-night absolute inset-0 h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* Scene 2: Snowy Winter Village */}
      <div
        ref={s2Ref}
        className="absolute inset-0 h-full w-full will-change-transform"
        style={{ transformOrigin: "50% 64%", opacity: 0 }}
      >
        <img
          src={asset("/village-mid-day.jpg")}
          alt=""
          className="scene-day absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        <img
          src={asset("/village-mid-night.jpg")}
          alt=""
          className="scene-night absolute inset-0 h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* Scene 3: Cozy Glowing Winter Cabin & Firewood Clearing */}
      <div
        ref={s3Ref}
        className="absolute inset-0 h-full w-full will-change-transform"
        style={{ transformOrigin: "50% 62%", opacity: 0 }}
      >
        <img
          src={asset("/cabin-footer-day.jpg")}
          alt=""
          className="scene-day absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        <img
          src={asset("/cabin-footer-night.jpg")}
          alt=""
          className="scene-night absolute inset-0 h-full w-full object-cover object-center select-none"
        />
      </div>
    </div>
  );
}
