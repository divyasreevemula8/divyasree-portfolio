"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/profile";
import { SnowCapOverlay } from "./SnowCapOverlay";

function shortLabel(name: string) {
  const n = name.toLowerCase();
  if (n.includes("dashboard")) return "LoonieList BI";
  if (n.includes("web app")) return "LoonieList Web";
  if (n.includes("universal health")) return "Universal Health";
  if (n.includes("kinwise")) return "Kinwise";
  if (n.includes("bandhu")) return "Bandhu";
  return name;
}

function projectCategory(name: string) {
  const n = name.toLowerCase();
  if (n.includes("dashboard")) return "Analytics Warehouse & BI";
  if (n.includes("web app")) return "Full-Stack Web App";
  if (n.includes("universal health")) return "Open Global Health Data";
  if (n.includes("kinwise")) return "Client-Side Health Tool";
  if (n.includes("bandhu")) return "Autonomous Voice & AI Agent";
  return "Featured Project";
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});

  const count = projects.length;

  useEffect(() => {
    let lastActive = -1;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
      const prog = Math.min(0.9999, Math.max(0, -r.top / scrollable));
      const active = Math.min(count - 1, Math.floor(prog * count));

      if (active !== lastActive) {
        lastActive = active;
        setActiveIdx(active);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  const scrollToProject = (idx: number) => {
    const sec = sectionRef.current;
    if (!sec || count <= 1) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + ((idx + 0.5) / count) * scrollable, behavior: "smooth" });
  };

  const toggleFlip = (idx: number) => {
    setFlippedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="projects" ref={sectionRef} className="relative" style={{ height: "360vh" }}>
      <div className="sticky top-0 min-h-screen flex flex-col justify-center pt-20 pb-12 sm:py-16">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <div className="road-text-halo flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-d3 text-4xl sm:text-5xl">Things I Built</h2>
            <p className="font-mono text-xs sm:text-sm font-semibold s-muted">
              {activeIdx + 1} / {count} · Scroll to explore
            </p>
          </div>

          {/* Crisp Non-Blurry Scroll-Driven Card Stage */}
          <div className="relative mt-9 mx-auto w-full max-w-[580px] h-[350px] sm:h-[320px]">
            <div className="relative h-full w-full">
              {projects.map((project, i) => {
                const flipped = !!flippedMap[i];
                const stateCls =
                  i === activeIdx
                    ? "scroll-card-active"
                    : i < activeIdx
                      ? "scroll-card-past"
                      : "scroll-card-future";

                return (
                  <div key={project.name} className={`scroll-card-slot ${stateCls}`}>
                    <div
                      role="button"
                      tabIndex={activeIdx === i ? 0 : -1}
                      aria-pressed={flipped}
                      onClick={() => toggleFlip(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleFlip(i);
                        }
                      }}
                      className={`flip-scene ${flipped ? "flipped" : ""} h-full w-full cursor-pointer select-none`}
                    >
                      <div className="flip-inner">
                        {/* Clean Editorial Front Face */}
                        <div className="flip-face flip-front storybook-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                          <SnowCapOverlay height={18} />
                          <div className="relative z-10 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 font-mono text-xs font-semibold">
                              <span className="uppercase tracking-wider s-accent">{projectCategory(project.name)}</span>
                              <span className="s-muted">
                                {i + 1} / {count}
                              </span>
                            </div>
                            <h3 className="font-card text-2xl sm:text-[28px] leading-snug">{project.name}</h3>
                            <p className="text-[15px] sm:text-base leading-relaxed s-muted">{project.blurb}</p>
                          </div>

                          <div className="relative z-10 pt-4 border-t s-border space-y-2.5">
                            <p className="font-mono text-xs sm:text-[13px] font-medium s-muted">{project.stack.join(" · ")}</p>
                            <div
                              className="flex items-center justify-between gap-3 text-sm"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="flex items-center gap-4">
                                {project.links?.map((link) => (
                                  <a
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="arrow-link arrow-link-accent"
                                  >
                                    {link.label} <span className="arr arr-ne">↗</span>
                                  </a>
                                ))}
                                {project.href && !project.links && (
                                  <a
                                    href={project.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="arrow-link arrow-link-accent"
                                  >
                                    View <span className="arr arr-ne">↗</span>
                                  </a>
                                )}
                                {!project.links && !project.href && project.note && (
                                  <span className="text-xs italic s-muted">{project.note}</span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => setFlippedMap((prev) => ({ ...prev, [i]: true }))}
                                className="arrow-link text-sm shrink-0"
                              >
                                Details <span className="arr arr-r">→</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Back Face: Architecture Highlights */}
                        <div className="flip-face flip-back storybook-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-card text-xl sm:text-2xl leading-snug">{project.name}</h3>
                              <span className="font-mono text-xs font-semibold uppercase tracking-wider s-accent shrink-0">
                                Highlights
                              </span>
                            </div>
                            <ul className="space-y-2 border-l-2 s-border pl-3.5 text-sm sm:text-[15px] leading-relaxed">
                              {project.details.slice(0, 3).map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          </div>

                          <div
                            className="pt-3 border-t s-border flex items-center justify-between gap-3 text-sm"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center gap-4">
                              {project.links?.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="arrow-link arrow-link-accent"
                                >
                                  {link.label} <span className="arr arr-ne">↗</span>
                                </a>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => setFlippedMap((prev) => ({ ...prev, [i]: false }))}
                              className="arrow-link text-sm shrink-0"
                            >
                              Back ←
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quiet Auto-Tracking Progress Strip */}
          <div className="road-text-halo mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 text-xs sm:text-sm font-semibold max-w-sm sm:max-w-none mx-auto">
            {projects.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => scrollToProject(i)}
                className={`arrow-link ${i === activeIdx ? "arrow-link-accent" : "opacity-85"}`}
              >
                {shortLabel(item.name)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
