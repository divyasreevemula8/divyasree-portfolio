"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Mini version of the LoonieList Grocery Prices Power BI headline page: KPI tiles drop in,
// the Canada basket-cost line draws itself from 2017 to today, and the dearest / cheapest
// province bars grow. Real StatCan figures (Oct 2026 prices, Nov 2026 CPI). Loops while on screen;
// still frame for reduced motion.

const MONO = "ui-monospace, monospace";
const SEA = "#2d6a85";
const CORAL = "#b08d63";
const LOOP = 7;

const kpis = [
  { label: "24-item basket", value: "$143.97" },
  { label: "vs a year ago", value: "+3.3%" },
  { label: "vs 5 years ago", value: "+26.8%" },
  { label: "food CPI, Nov", value: "+1.5%" },
];

// Canada basket cost, Jan and Jul of each year 2017–2026, then Oct 2026 (mart_basket_monthly)
const basket = [99.27, 104.15, 102.53, 104.69, 108.24, 109.01, 109.62, 113.29, 112.31, 115.2, 119.66, 132.91, 133.82, 138.54, 133.95, 134.63, 136.62, 143.77, 143.45, 148.76, 143.97];
const X0 = 28, X1 = 250, Y0 = 103, Y1 = 73, LO = 95, HI = 152;
const px = (i: number) => X0 + (i / (basket.length - 1)) * (X1 - X0);
const py = (v: number) => Y0 - ((v - LO) / (HI - LO)) * (Y0 - Y1);
const line = basket.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");
const area = `${line} L${X1} ${Y0} L${X0} ${Y0} Z`;

const provinces = [
  { name: "NL", value: 157.68, color: CORAL },
  { name: "Canada", value: 143.97, color: SEA },
  { name: "QC", value: 141.45, color: "#5f9fbd" },
];
const barW = (v: number) => ((v - 120) / (160 - 120)) * 64;

export function LoonieScene() {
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
      aria-label="Animation: a mini Power BI dashboard. The 24-item Canada grocery basket costs $143.97, up 3.3% in a year and 26.8% in five years; Newfoundland and Labrador is dearest, Quebec cheapest"
    >
      <text x="8" y="12" fontSize="8" fontFamily={MONO} className="fill-stone-500">
        StatCan → BigQuery → dbt → Power BI
      </text>

      {/* KPI tiles */}
      {kpis.map((k, i) => {
        const x = 8 + i * 97;
        return (
          <motion.g
            key={k.label}
            initial={calm ? false : { opacity: 0, y: 6 }}
            animate={seen || calm ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
          >
            <rect x={x} y="19" width="90" height="30" rx="5" className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" />
            <text x={x + 7} y="29" fontSize="6.5" fontFamily={MONO} className="fill-stone-500">{k.label}</text>
            <text x={x + 7} y="43" fontSize="12" fontWeight="600" className="fill-stone-700 dark:fill-stone-200">{k.value}</text>
          </motion.g>
        );
      })}

      {/* basket cost over time */}
      <rect x="8" y="55" width="252" height="60" rx="5" className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" />
      {[100, 125, 150].map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={py(v)} y2={py(v)} strokeWidth=".5" className="stroke-stone-200 dark:stroke-stone-800" />
          <text x={X0 - 3} y={py(v) + 2} fontSize="5.5" textAnchor="end" fontFamily={MONO} className="fill-stone-400">${v}</text>
        </g>
      ))}
      <text x={X0} y={Y0 + 3} fontSize="5" fontFamily={MONO} className="fill-stone-400" dominantBaseline="hanging">2017</text>
      <text x={X1} y={Y0 + 3} fontSize="5" textAnchor="end" fontFamily={MONO} className="fill-stone-400" dominantBaseline="hanging">2026</text>
      <motion.path
        d={area}
        fill={SEA}
        initial={false}
        animate={live ? { opacity: [0, 0, 0.12, 0.12, 0] } : { opacity: 0.12 }}
        transition={live ? { ...loop, times: [0, 0.3, 0.45, 0.9, 1] } : undefined}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={SEA}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={false}
        animate={live ? { pathLength: [0, 1, 1, 1], opacity: [1, 1, 1, 0] } : { pathLength: 1, opacity: 1 }}
        transition={live ? { ...loop, times: [0, 0.45, 0.92, 1] } : undefined}
      />
      <motion.circle
        cx={px(basket.length - 1)}
        cy={py(basket[basket.length - 1])}
        r="2.4"
        fill={SEA}
        initial={false}
        animate={live ? { scale: [0, 0, 1, 1, 0] } : { scale: 1 }}
        transition={live ? { ...loop, times: [0, 0.44, 0.5, 0.92, 1] } : undefined}
      />
      <text x="14" y="63" fontSize="6" fontFamily={MONO} className="fill-stone-500" dominantBaseline="hanging">basket cost, Canada</text>

      {/* dearest / cheapest province */}
      <rect x="266" y="55" width="126" height="60" rx="5" className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" />
      <text x="272" y="63" fontSize="6" fontFamily={MONO} className="fill-stone-500" dominantBaseline="hanging">same basket, by province</text>
      {provinces.map((p, i) => {
        const y = 76 + i * 13;
        return (
          <g key={p.name}>
            <text x="300" y={y + 4.5} fontSize="6" textAnchor="end" fontFamily={MONO} className="fill-stone-600 dark:fill-stone-400">{p.name}</text>
            <motion.rect
              x="304"
              y={y}
              height="6"
              rx="2"
              fill={p.color}
              initial={false}
              animate={live ? { width: [0, 0, barW(p.value), barW(p.value), 0] } : { width: barW(p.value) }}
              transition={live ? { ...loop, times: [0, 0.2 + i * 0.05, 0.4 + i * 0.05, 0.92, 1] } : undefined}
            />
            <text x={306 + barW(p.value)} y={y + 4.8} fontSize="5.5" fontFamily={MONO} className="fill-stone-500">
              ${p.value.toFixed(0)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
