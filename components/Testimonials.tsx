"use client";

import { useEffect, useRef, useState } from "react";
import { recommendationsUrl, testimonials } from "@/data/profile";

function renderHighlightedQuote(quote: string, highlight?: string) {
  if (!highlight) return quote;
  const idx = quote.indexOf(highlight);
  if (idx === -1) return quote;
  return (
    <>
      {quote.slice(0, idx)}
      <span className="px-1 rounded-sm font-semibold" style={{ background: "var(--mark-bg)", color: "var(--snow-ink)" }}>
        {highlight}
      </span>
      {quote.slice(idx + highlight.length)}
    </>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const count = testimonials.length;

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

  const scrollToRec = (idx: number) => {
    const sec = sectionRef.current;
    if (!sec || count <= 1) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + ((idx + 0.5) / count) * scrollable, behavior: "smooth" });
  };

  return (
    <section id="testimonials" ref={sectionRef} className="relative" style={{ height: "240vh" }}>
      <div className="sticky top-0 min-h-screen flex flex-col justify-center pt-20 pb-12 sm:py-16">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <div className="road-text-halo flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-d3 text-4xl sm:text-5xl">What People Say</h2>
            <a href={recommendationsUrl} target="_blank" rel="noreferrer" className="arrow-link text-xs sm:text-sm font-semibold">
              Read all on LinkedIn <span className="arr arr-ne">↗</span>
            </a>
          </div>

          {/* Crisp Non-Blurry Quote Stage */}
          <div className="relative mt-9 mx-auto w-full max-w-[580px] h-[335px] sm:h-[275px]">
            <div className="relative h-full w-full">
              {testimonials.map((item, i) => {
                const stateCls =
                  i === activeIdx
                    ? "scroll-card-active"
                    : i < activeIdx
                      ? "scroll-card-past"
                      : "scroll-card-future";

                return (
                  <div key={item.name} className={`scroll-card-slot ${stateCls}`}>
                    <article className="storybook-card relative h-full w-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
                      <blockquote className="text-sm sm:text-[15px] leading-relaxed s-muted">
                        “{renderHighlightedQuote(item.quote, item.highlight)}”
                      </blockquote>
                      <div className="border-t s-border pt-3.5 mt-3 flex items-end justify-between gap-3">
                        <div>
                          <div className="font-card text-base sm:text-lg">{item.name}</div>
                          <div className="text-xs sm:text-sm s-muted">
                            {item.title} · {item.relation}
                          </div>
                        </div>
                        <span className="font-mono text-xs sm:text-sm s-muted shrink-0">{item.date}</span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Minimal Auto-Tracking Name Selector */}
          <div className="road-text-halo mt-6 flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm font-semibold">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => scrollToRec(i)}
                className={`arrow-link ${i === activeIdx ? "arrow-link-accent" : "opacity-85"}`}
              >
                {t.name.split(" ")[0]}
              </button>
            ))}
            <span className="font-mono text-xs sm:text-sm s-muted">
              {activeIdx + 1} / {count}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
