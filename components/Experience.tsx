"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "@/data/profile";
import { SnowCapOverlay } from "./SnowCapOverlay";

function getStartYear(period: string) {
  const m = period.match(/\d{4}/);
  return m ? m[0] : period;
}

function shortCompany(name: string) {
  if (name.includes("Interact")) return "Interact Health";
  if (name.includes("Parian")) return "Parian Logistics";
  if (name.includes("Volunteer")) return "Non-Profit";
  if (name.includes("Flight Centre")) return "Flight Centre";
  if (name.includes("Sitel")) return "Sitel Group";
  if (name.includes("Shanta")) return "Shanta Software";
  return name;
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const count = experience.length;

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

  const scrollToRole = (idx: number) => {
    const sec = sectionRef.current;
    if (!sec || count <= 1) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + ((idx + 0.5) / count) * scrollable, behavior: "smooth" });
  };

  return (
    <section id="experience" ref={sectionRef} className="relative" style={{ height: "420vh" }}>
      <div className="sticky top-0 min-h-screen flex flex-col justify-center pt-20 pb-12 sm:py-16">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <div className="road-text-halo flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-d3 text-4xl sm:text-5xl">Where I&apos;ve Been</h2>
            <p className="font-mono text-xs sm:text-sm font-semibold s-muted">
              {activeIdx + 1} / {count} · Scroll through timeline
            </p>
          </div>

          {/* Horizontal Timeline Strip */}
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-4 right-4 top-3.5 h-px opacity-30"
              style={{ background: "var(--snow-ink)" }}
            />
            <div className="road-text-halo relative z-10 grid grid-cols-6 gap-1 sm:flex sm:items-start sm:justify-between sm:gap-4">
              {experience.map((item, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={`${item.company}-${item.period}`}
                    type="button"
                    onClick={() => scrollToRole(i)}
                    className="group flex flex-col items-center gap-1.5 text-center cursor-pointer"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200 ${
                        active ? "scale-110 border-white shadow-md" : "s-border opacity-85 group-hover:opacity-100"
                      }`}
                      style={{
                        background: active ? "var(--snow-accent)" : "var(--snow-surface-solid)",
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: active ? "#ffffff" : "var(--snow-accent)" }}
                      />
                    </span>
                    <span className={`font-mono text-xs sm:text-sm font-bold ${active ? "s-accent" : "s-muted"}`}>
                      {getStartYear(item.period)}
                    </span>
                    <span className={`hidden sm:block text-xs ${active ? "font-semibold" : "font-medium s-muted"}`}>
                      {shortCompany(item.company)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Centered Horizontal Glide & Dissolve Stage */}
          <div className="relative mt-8 mx-auto w-full max-w-2xl h-[310px] sm:h-[268px]">
            <div className="relative h-full w-full">
              {experience.map((role, i) => {
                const stateCls =
                  i === activeIdx
                    ? "scroll-card-active"
                    : i < activeIdx
                      ? "exp-card-past"
                      : "exp-card-future";

                return (
                  <div key={`${role.company}-${role.period}`} className={`scroll-card-slot ${stateCls}`}>
                    <article className="storybook-card relative h-full w-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                      <SnowCapOverlay height={18} />
                      <div className="relative z-10 space-y-3">
                        <div>
                          <p className="font-mono text-xs sm:text-sm font-semibold s-accent">
                            {role.period} · {role.place}
                          </p>
                          <h3 className="mt-1 font-card text-2xl sm:text-[28px] leading-snug">{role.title}</h3>
                          <p className="text-sm sm:text-base font-semibold s-muted">{role.company}</p>
                        </div>
                        <p className="text-[15px] sm:text-base leading-relaxed s-muted">{role.story}</p>
                      </div>
                      <div className="relative z-10 border-t s-border pt-3.5 font-mono text-xs sm:text-[13px] font-medium s-muted">
                        {role.tools.join(" · ")}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
