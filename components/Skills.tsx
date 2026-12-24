"use client";

import { useState } from "react";
import { groups, skills, type Group } from "@/data/skills";
import { SnowCapOverlay } from "./SnowCapOverlay";

const CHAPTER_NOTES: Record<Group, string> = {
  "Data & Cloud": "Pipelines, orchestration, warehousing, and cloud CI.",
  AI: "LLM agents, retrieval systems, and deep learning.",
  Databases: "Relational modeling, query tuning, and analytics engines.",
  BI: "Executive reporting, semantic models, and CRM data.",
  "Code & Tools": "Python engineering, APIs, and workflow automation.",
};

export function Skills() {
  const [chapterIdx, setChapterIdx] = useState(0);

  const chapters = groups.map((name) => ({
    name,
    note: CHAPTER_NOTES[name],
    tools: skills.filter((s) => s.group === name),
  }));

  const current = chapters[chapterIdx];

  return (
    <section id="skills" className="scroll-mt-16 pt-24 pb-24 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="road-text-halo flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-d3 text-4xl sm:text-5xl">My Toolkit</h2>
          <p className="font-mono text-xs sm:text-sm font-semibold s-muted">Click any chapter on the left to turn the page</p>
        </div>

        {/* Open Two-Page Winter Storybook Topped with Organic Powdery Snow */}
        <div className="relative mt-10 mx-auto max-w-3xl">
          <div className="storybook-card relative rounded-3xl grid grid-cols-1 md:grid-cols-2 min-h-[340px]">
            <SnowCapOverlay height={18} />

            {/* Subtle Center Book Spine Crease (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-y-4 left-1/2 -translate-x-1/2 w-6 z-10"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(28,44,62,0.08) 46%, rgba(28,44,62,0.14) 50%, rgba(28,44,62,0.07) 54%, transparent)",
              }}
            />

            {/* Delicate Silk Bookmark Ribbon at Top-Right of Spine */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-0 left-1/2 translate-x-2 w-2.5 h-10 z-20 rounded-b-sm opacity-85"
              style={{ background: "var(--snow-accent)" }}
            />

            {/* LEFT PAGE: Table of Contents */}
            <div className="p-6 sm:p-8 md:pr-10 border-b md:border-b-0 md:border-r s-border flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest s-muted">Table of Contents</p>
                <div className="mt-4 divide-y s-border">
                  {chapters.map((ch, i) => {
                    const active = i === chapterIdx;
                    return (
                      <button
                        key={ch.name}
                        type="button"
                        onClick={() => setChapterIdx(i)}
                        className={`w-full py-3 flex items-center justify-between gap-3 text-left cursor-pointer transition-all ${
                          active ? "translate-x-1" : "opacity-80 hover:opacity-100"
                        }`}
                      >
                        <span className={`font-card text-lg sm:text-xl ${active ? "s-accent" : ""}`}>{ch.name}</span>
                        <span className={`font-mono text-xs sm:text-sm font-medium ${active ? "s-accent" : "s-muted"}`}>
                          {ch.tools.length} {active ? "→" : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-5 font-mono text-xs s-muted">
                {skills.length} tools across {chapters.length} chapters
              </p>
            </div>

            {/* RIGHT PAGE: 3D Turning Page Showing Selected Chapter Tools */}
            <div className="p-6 sm:p-8 md:pl-10 flex flex-col justify-between" style={{ perspective: "1400px" }}>
              <div key={current.name} className="book-page-turn flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-card text-2xl sm:text-3xl leading-snug">{current.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed s-muted">{current.note}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {current.tools.map((tool) => (
                      <span
                        key={tool.name}
                        className="rounded-lg border s-border px-3.5 py-1.5 text-xs sm:text-sm font-medium"
                        style={{ background: "var(--scene-bg)" }}
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t s-border flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-mono s-muted">
                    Page {chapterIdx + 1} of {chapters.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChapterIdx((prev) => (prev + 1) % chapters.length)}
                    className="arrow-link arrow-link-accent"
                  >
                    Next chapter <span className="arr arr-r">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
