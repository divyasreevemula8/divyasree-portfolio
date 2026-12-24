"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { star as cfg } from "@/lib/cursorConfig";

// Theme-matched cursor companion:
//  Morning Snow (light) -> delicate 6-point glacier snowflake crystal that spins as you glide
//  Winter Night (dark)  -> softly glowing aurora frost star

export function StarCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hot, setHot] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, cfg.follow);
  const sy = useSpring(y, cfg.follow);
  const roll = useTransform(sx, (v) => v * cfg.roll);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !calm.matches);
    sync();
    fine.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      x.set(e.clientX + cfg.offset);
      y.set(e.clientY + cfg.offset);
      setVisible(true);
      const t = e.target as Element | null;
      setHot(!!t?.closest?.("a, button, [role=button], [data-cursor]"));
      setLabel(t?.closest?.("[data-cursor-label]")?.getAttribute("data-cursor-label") ?? null);
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = hot || label ? cfg.hoverSize : cfg.size;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[99] flex flex-col items-center"
    >
      <motion.div style={{ rotate: roll }}>
        <motion.div
          animate={{ width: size, height: size, scale: down ? 0.78 : 1, rotate: hot || label ? 60 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          {/* Morning Snow: crisp 6-point glacier snowflake */}
          <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_1px_3px_rgba(30,65,105,0.28)] dark:hidden">
            <g stroke="#2f6d99" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={hot || label ? 0.92 : 0.78}>
              <line x1="12" y1="2.5" x2="12" y2="21.5" />
              <line x1="3.8" y1="7.2" x2="20.2" y2="16.8" />
              <line x1="20.2" y1="7.2" x2="3.8" y2="16.8" />
              <path d="M9.6 5.2 L12 7.5 L14.4 5.2" />
              <path d="M9.6 18.8 L12 16.5 L14.4 18.8" />
              <path d="M5.6 10.6 L8.6 9.8 L7.4 6.8" />
              <path d="M18.4 13.4 L15.4 14.2 L16.6 17.2" />
              <path d="M16.6 6.8 L15.4 9.8 L18.4 10.6" />
              <path d="M7.4 17.2 L8.6 14.2 L5.6 13.4" />
            </g>
            <circle cx="12" cy="12" r="2.2" fill="#ffffff" stroke="#2f6d99" strokeWidth="1.1" />
          </svg>

          {/* Winter Night: glowing aurora frost star */}
          <motion.svg
            viewBox="0 0 24 24"
            className="hidden h-full w-full drop-shadow-[0_0_8px_rgba(94,234,212,0.85)] dark:block"
            animate={{ opacity: [1, 0.72, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <g stroke="#7dd3fc" strokeWidth="1.4" strokeLinecap="round" fill="none">
              <line x1="12" y1="2.5" x2="12" y2="21.5" />
              <line x1="3.8" y1="7.2" x2="20.2" y2="16.8" />
              <line x1="20.2" y1="7.2" x2="3.8" y2="16.8" />
            </g>
            <path d="M12 4.5 Q12 12 19.5 12 Q12 12 12 19.5 Q12 12 4.5 12 Q12 12 12 4.5 Z" fill="#e0f7ff" />
          </motion.svg>
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, y: -4, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="mt-1 bg-[#1e2d3d] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-white dark:bg-[#5eead4] dark:text-[#091529]"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
