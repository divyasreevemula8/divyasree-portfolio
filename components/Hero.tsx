"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { CampfireThemeToggle, VinylMusicToggle } from "./WinterControlIcons";

const HANGING_TAGS = [
  { label: "Things I Built", href: "#projects", mt: "sm:mt-2", delay: "0s" },
  { label: "Where I've Been", href: "#experience", mt: "sm:mt-4", delay: "0.5s" },
  { label: "What People Say", href: "#testimonials", mt: "sm:mt-5", delay: "1s" },
  { label: "My Toolkit", href: "#skills", mt: "sm:mt-4", delay: "1.4s" },
  { label: "Let's Talk", href: "#contact", mt: "sm:mt-3", delay: "1.8s" },
];

type Dust = { x: number; y: number; vx: number; vy: number; r: number; life: number };

function getWinnipegTime() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Winnipeg",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(new Date())
    .replace(/\./g, "")
    .toUpperCase();
}

export function Hero() {
  const [nameRevealed, setNameRevealed] = useState(false);
  const [localTime, setLocalTime] = useState<string>("");
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const syncClock = () => setLocalTime(getWinnipegTime());
    syncClock();
    const clockTimer = window.setInterval(syncClock, 15000);

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setNameRevealed(true);
      return () => window.clearInterval(clockTimer);
    }

    let cancelled = false;
    let raf = 0;
    const timers: number[] = [];

    const startRevealOnce = () => {
      if (cancelled) return;
      setNameRevealed(true);

      const cvs = fxCanvasRef.current;
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      if (!ctx) return;

      const rect = cvs.getBoundingClientRect();
      const w = Math.max(200, Math.floor(rect.width));
      const h = Math.max(64, Math.floor(rect.height));
      cvs.width = w;
      cvs.height = h;

      const particles: Dust[] = [];
      for (let i = 0; i < 36; i++) {
        const delay = (i / 36) * 1050;
        const px = 20 + (i / 36) * (w - 40);
        const tid = window.setTimeout(() => {
          for (let k = 0; k < 2; k++) {
            particles.push({
              x: px + (Math.random() - 0.5) * 8,
              y: h * 0.5 + (Math.random() - 0.5) * 24,
              vx: (Math.random() - 0.3) * 1.2,
              vy: -(Math.random() * 1.4 + 0.35),
              r: 1.1 + Math.random() * 1.9,
              life: 1,
            });
          }
        }, delay);
        timers.push(tid);
      }

      const startTs = performance.now();
      const loop = () => {
        if (cancelled) return;
        const dark = document.documentElement.classList.contains("dark");
        ctx.clearRect(0, 0, w, h);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.022;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.fillStyle = dark ? `rgba(230,245,255,${p.life})` : `rgba(255,255,255,${p.life})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (particles.length > 0 || performance.now() - startTs < 2400) {
          raf = requestAnimationFrame(loop);
        }
      };
      raf = requestAnimationFrame(loop);
    };

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((res) => window.setTimeout(res, 450))]).then(() => {
      requestAnimationFrame(startRevealOnce);
    });

    return () => {
      cancelled = true;
      window.clearInterval(clockTimer);
      cancelAnimationFrame(raf);
      for (const tid of timers) window.clearTimeout(tid);
    };
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden flex flex-col justify-between">
      {/* Option N1: Draped Fairy-Light Hanging Tags + Live Winnipeg Time + Winter Controls */}
      <nav aria-label="Primary navigation" className="relative z-30 mx-auto w-full max-w-6xl px-4 sm:px-8 pt-2">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 54"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 inset-x-0 w-full h-14"
        >
          <path d="M0 4 Q300 46 600 18 T1200 6" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.4" />
          <g fill="#ffd470">
            <circle cx="80" cy="17" r="3.8" className="fairy-bulb" style={{ animationDelay: "0s" }} />
            <circle cx="215" cy="29" r="4.2" className="fairy-bulb" style={{ animationDelay: "0.4s" }} />
            <circle cx="365" cy="31" r="3.8" className="fairy-bulb" style={{ animationDelay: "0.9s" }} />
            <circle cx="515" cy="23" r="4.2" className="fairy-bulb" style={{ animationDelay: "1.3s" }} />
            <circle cx="685" cy="16" r="3.8" className="fairy-bulb" style={{ animationDelay: "0.2s" }} />
            <circle cx="835" cy="24" r="4.2" className="fairy-bulb" style={{ animationDelay: "0.7s" }} />
            <circle cx="985" cy="23" r="3.8" className="fairy-bulb" style={{ animationDelay: "1.1s" }} />
            <circle cx="1115" cy="13" r="4.2" className="fairy-bulb" style={{ animationDelay: "1.6s" }} />
          </g>
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-2.5 pt-2">
          {/* Draped Fairy-Light Hanging Tags */}
          <div className="flex flex-wrap items-start justify-center gap-2 sm:gap-3 mx-auto">
            {HANGING_TAGS.map((tag) => (
              <a
                key={tag.href}
                href={tag.href}
                className={`hang-tag mt-1 ${tag.mt} flex flex-col items-center`}
                style={{ animationDelay: tag.delay }}
              >
                <span className="hidden sm:block h-3 w-px bg-current opacity-35" />
                <span className="hang-tag-pill">{tag.label}</span>
              </a>
            ))}
            <Link
              href="/resume"
              className="hang-tag mt-1 sm:mt-2 flex flex-col items-center"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="hidden sm:block h-3 w-px bg-current opacity-35" />
              <span className="hang-tag-resume">Resume ↗</span>
            </Link>
          </div>

          <div className="self-end sm:self-auto -mt-8 sm:mt-1.5 flex items-center gap-2 shrink-0">
            <VinylMusicToggle />
            <CampfireThemeToggle />
          </div>
        </div>
      </nav>

      {/* Balanced Two-Column Hero: Editorial Intro Left | Crisp Static Cutout Portrait Right */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-4 pb-8 md:pb-10 flex flex-col-reverse md:flex-row items-center justify-between gap-6 lg:gap-10">
        {/* Left Editorial Column: Role Eyebrow + Single-Line Name + Intro + CTA */}
        <div className="hero-intro-col flex-1 text-center md:text-left space-y-4">
          <p className="inline-flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1 font-mono text-xs sm:text-sm font-semibold tracking-wider s-accent">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="3.3" y1="7" x2="20.7" y2="17" />
                <line x1="20.7" y1="7" x2="3.3" y2="17" />
              </svg>
              <span>WINNIPEG, MB{localTime ? ` · ${localTime}` : ""}</span>
            </span>
            <span aria-hidden="true" className="hidden xl:inline">·</span>
            <span className="whitespace-nowrap">DATA ENGINEER &amp; ANALYST</span>
          </p>

          <div className="relative inline-block max-w-full">
            <h1
              className={`font-name pr-2 text-4xl sm:text-5xl lg:text-[62px] leading-tight md:whitespace-nowrap ${
                nameRevealed ? "anim-snow-write" : "name-pending"
              }`}
            >
              {profile.name}
            </h1>
            <canvas
              ref={fxCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-4 w-[calc(100%+48px)] h-[calc(100%+32px)]"
            />
          </div>

          <p className="text-[15px] sm:text-[17px] font-semibold leading-relaxed max-w-md mx-auto md:mx-0">
            Engineering end-to-end data systems, from raw cloud ingestion to thoughtful visual reporting.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm sm:text-base">
            <a href="#projects" className="arrow-link arrow-link-accent">
              See what I built <span className="arr arr-d">↓</span>
            </a>
          </div>
        </div>

        {/* Right Focal Point: Crisp, Still, Cleanly Cut-Out Winter Portrait */}
        <div className="flex justify-center shrink-0 translate-y-2 md:translate-y-4">
          <div
            className="relative w-72 sm:w-[340px] md:w-[350px] lg:w-[420px] xl:w-[450px] shrink-0 select-none"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, black 88%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, black 88%, transparent 100%)",
            }}
          >
            <img
              src={asset("/divyasree-storybook.png")}
              alt={`${profile.name} illustrated winter portrait`}
              className="block h-auto w-full object-contain drop-shadow-[0_16px_26px_rgba(20,36,58,0.28)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
