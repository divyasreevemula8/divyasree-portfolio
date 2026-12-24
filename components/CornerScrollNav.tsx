"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CampfireThemeToggle, VinylMusicToggle } from "./WinterControlIcons";

const SECTIONS = [
  { label: "Things I Built", href: "#projects" },
  { label: "Where I've Been", href: "#experience" },
  { label: "What People Say", href: "#testimonials" },
  { label: "My Toolkit", href: "#skills" },
  { label: "Let's Talk", href: "#contact" },
];

export function CornerScrollNav() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(SECTIONS[0]);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const hero = document.getElementById("top");
      const show = hero ? hero.getBoundingClientRect().bottom < 90 : window.scrollY > 420;
      setVisible(show);
      if (!show) setMenuOpen(false);

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActive(SECTIONS[SECTIONS.length - 1]);
        return;
      }

      const threshold = window.innerHeight * 0.45;
      let current = SECTIONS[0];
      for (const item of SECTIONS) {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClickOutside);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  return (
    <>
      <div
        ref={wrapRef}
        className={`${visible ? "corner-shown" : "corner-hidden"} fixed top-3 left-3 sm:top-4 sm:left-4 z-40`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          className="corner-float flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            className="s-accent"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="3.3" y1="7" x2="20.7" y2="17" />
            <line x1="20.7" y1="7" x2="3.3" y2="17" />
          </svg>
          <span>{active.label}</span>
          <span className="text-xs opacity-75" aria-hidden="true">
            ▾
          </span>
        </button>

        {menuOpen && (
          <div className="mt-2 w-52 rounded-2xl corner-float p-2.5 text-sm space-y-1">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 font-medium hover:bg-black/5 dark:hover:bg-white/10"
            >
              ↑ Top
            </a>
            {SECTIONS.map((sec) => (
              <a
                key={sec.href}
                href={sec.href}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-3 py-2 font-medium hover:bg-black/5 dark:hover:bg-white/10 ${
                  active.href === sec.href ? "font-semibold s-accent" : ""
                }`}
              >
                {sec.label}
              </a>
            ))}
            <div className="border-t s-border my-1 pt-1">
              <Link
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2 font-semibold s-accent hover:bg-black/5 dark:hover:bg-white/10"
              >
                Resume ↗
              </Link>
            </div>
          </div>
        )}
      </div>

      <div
        className={`${visible ? "corner-shown" : "corner-hidden"} fixed top-3 right-3 sm:top-4 sm:right-4 z-40 flex items-center gap-1.5`}
      >
        <div className="corner-float rounded-xl p-1 flex items-center gap-1">
          <VinylMusicToggle compact />
          <CampfireThemeToggle compact />
        </div>
      </div>
    </>
  );
}
