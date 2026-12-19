"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects, type Project } from "@/data/profile";
import { Reveal, SectionLabel } from "./Reveal";
import { VanetScene } from "./VanetScene";
import { WaveStack } from "./WaveStack";
import { LoonieScene } from "./LoonieScene";
import { HealthScene } from "./HealthScene";

function Card({ p }: { p: Project }) {
  // Cursor-follow spotlight: pointer position is written to CSS vars and read by the gradient overlay.
  // The same pointer position also drives a subtle 3D tilt (max ~4deg), eased by springs.
  const tx = useMotionValue(0.5);
  const ty = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(ty, [0, 1], [4, -4]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(tx, [0, 1], [-4, 4]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    tx.set((e.clientX - r.left) / r.width);
    ty.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    tx.set(0.5);
    ty.set(0.5);
  };

  // a card with several links stays an <article>, so its links are never nested inside another <a>
  const whole = p.href && !p.links;
  const Tag = whole ? motion.a : motion.article;
  const linkProps = whole ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Tag
      {...linkProps}
      data-cursor-label="view"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative block overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 p-6 shadow-sm transition-shadow hover:shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:hover:shadow-sea-950/60"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--x) var(--y), rgba(143,216,210,.28), transparent 70%)" }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-medium">{p.name}</h3>
          {whole && (
            <span className="text-stone-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:group-hover:text-accent-dark">↗</span>
          )}
        </div>
        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">{p.blurb}</p>
        <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-stone-500 marker:text-stone-400">
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        {p.scene === "vanet" && <VanetScene />}
        {p.scene === "loonie" && <LoonieScene />}
        {p.scene === "health" && <HealthScene />}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-stone-200 px-2.5 py-0.5 font-mono text-xs text-stone-600 dark:border-stone-700 dark:text-stone-400">
              {s}
            </li>
          ))}
        </ul>
        {p.links && (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline-offset-4 hover:underline dark:text-accent-dark"
              >
                {l.label} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        )}
        {p.note && (
          <p className="mt-4 border-l-2 border-stone-300 pl-3 text-xs italic text-stone-500 dark:border-stone-700">{p.note}</p>
        )}
      </div>
    </Tag>
  );
}

export function Projects() {
  return (
    <section id="projects" className="pt-20 sm:pt-24">
      <Reveal>
        <SectionLabel>Projects</SectionLabel>
      </Reveal>
      <WaveStack labels={projects.map((p) => p.name)} items={projects.map((p) => <Card key={p.name} p={p} />)} />
    </section>
  );
}
