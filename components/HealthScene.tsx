"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

// Mini version of the Universal Health dashboard: the three headline figures count up, then the
// UHC service coverage index (0–100) draws in for high-income countries, the world and low-income
// countries, 2000–2023, showing the gap that hasn't closed. Real WHO / World Bank figures.
// Counts once when it scrolls into view and the lines loop; still frame for reduced motion.

const MONO = "ui-monospace, monospace";
const SEA = "#2d6a85";
const CORAL = "#b08d63";
const LOOP = 7;

const heads = [
  { to: 4.6, label: "lack essential care" },
  { to: 2.1, label: "face financial hardship" },
  { to: 1.6, label: "pushed into poverty" },
];

// UHC_INDEX_REPORTED from gold_trend: 2000, 2005, 2010, 2015, 2020, 2023
const years = [2000, 2005, 2010, 2015, 2020, 2023];
const series = [
  { name: "High income", values: [78, 81, 82, 85, 86, 85], color: "#5f9fbd" },
  { name: "World", values: [54, 57, 63, 68, 70, 71], color: SEA },
  { name: "Low income", values: [35, 38, 40, 43, 46, 47], color: CORAL },
];
const X0 = 24, X1 = 318, Y0 = 109, Y1 = 71;
const px = (yr: number) => X0 + ((yr - 2000) / 23) * (X1 - X0);
const py = (v: number) => Y0 - (v / 100) * (Y0 - Y1);
const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${px(years[i]).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");

// A headline number that counts up from 0 the first time it is seen. Writes text directly.
function Count({ to, x, y, live }: { to: number; x: number; y: number; live: boolean }) {
  const ref = useRef<SVGTSpanElement>(null);
  useEffect(() => {
    if (!live || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = v.toFixed(1)) });
    return () => c.stop();
  }, [live, to]);
  return (
    <text x={x} y={y} fontSize="14" fontWeight="600" className="fill-stone-700 dark:fill-stone-200">
      <tspan ref={ref} className="tabular-nums">{to.toFixed(1)}</tspan>
      <tspan fontSize="8" dx="1.5" className="fill-stone-500">bn people</tspan>
    </text>
  );
}

export function HealthScene() {
  const ref = useRef<SVGSVGElement>(null);
  const on = useInView(ref, { margin: "-40px" });
  const seen = useInView(ref, { once: true, margin: "-40px" });
  const calm = useReducedMotion();
  const live = on && !calm;
  const loop = { duration: LOOP, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      ref={ref}
      viewBox="0 0 400 120"
      className="mt-5 w-full rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-950"
      aria-label="Animation: a mini health-access dashboard. 4.6 billion people lack essential health services, 2.1 billion face financial hardship and 1.6 billion are pushed into poverty by health costs; service coverage rose from 2000 to 2023 but low-income countries still trail far behind"
    >
      <text x="8" y="12" fontSize="8" fontFamily={MONO} className="fill-stone-500">
        WHO + World Bank → dbt / DuckDB → dashboard
      </text>

      {/* headline tiles */}
      {heads.map((h, i) => {
        const x = 8 + i * 129;
        return (
          <g key={h.label}>
            <rect x={x} y="19" width="122" height="32" rx="5" className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" />
            <Count to={h.to} x={x + 7} y={35} live={seen && !calm} />
            <text x={x + 7} y="45" fontSize="6.5" fontFamily={MONO} className="fill-stone-500">{h.label}</text>
          </g>
        );
      })}

      {/* service coverage index by income group */}
      <rect x="8" y="57" width="384" height="58" rx="5" className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" />
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={py(v)} y2={py(v)} strokeWidth=".5" className="stroke-stone-200 dark:stroke-stone-800" />
          <text x={X0 - 3} y={py(v) + 2} fontSize="5.5" textAnchor="end" fontFamily={MONO} className="fill-stone-400">{v}</text>
        </g>
      ))}
      <text x={X0 + 2} y="61" fontSize="6" fontFamily={MONO} className="fill-stone-500" dominantBaseline="hanging">
        service coverage index · 2000 → 2023
      </text>
      {series.map((s, i) => {
        const end = s.values[s.values.length - 1];
        return (
          <g key={s.name}>
            <motion.path
              d={path(s.values)}
              fill="none"
              stroke={s.color}
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={false}
              animate={live ? { pathLength: [0, 0, 1, 1, 1], opacity: [1, 1, 1, 1, 0] } : { pathLength: 1, opacity: 1 }}
              transition={live ? { ...loop, times: [0, 0.1 + i * 0.06, 0.5 + i * 0.06, 0.92, 1] } : undefined}
            />
            <motion.g
              initial={false}
              animate={live ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
              transition={live ? { ...loop, times: [0, 0.5 + i * 0.06, 0.56 + i * 0.06, 0.92, 1] } : undefined}
            >
              <circle cx={X1} cy={py(end)} r="2.2" fill={s.color} />
              <text x={X1 + 6} y={py(end) + 2} fontSize="6" fontFamily={MONO} className="fill-stone-600 dark:fill-stone-400">
                {s.name} <tspan fontWeight="700">{end}</tspan>
              </text>
            </motion.g>
          </g>
        );
      })}
    </svg>
  );
}
