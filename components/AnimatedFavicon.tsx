"use client";

import { useEffect } from "react";

// Animated snowflake tab icon + playful winter/data quips.
const QUIPS = [
  "Her pipelines don't freeze. Mostly.",
  "Cut batch runs by 25%. Kept the cocoa",
  "0 pipeline failures in the blizzard",
  "5 GenAI agents, 0 of them hibernate",
  "SELECT * FROM fresh_snow",
  "Turns data blizzards into tidy tables",
  "Removed 60% of the manual ops",
  "4+ years of clean SQL & BI",
];

const AWAY = [
  "Come back! The snow is piling up",
  "Don't leave your snowdrift unbrushed",
  "Psst... a flurry just hit Winnipeg",
  "I cleaned 3 NULLs while you were away",
];

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

function drawSnowflake(g: CanvasRenderingContext2D, angle: number, dark: boolean) {
  g.clearRect(0, 0, 64, 64);

  g.fillStyle = dark ? "#0b162a" : "#eaf3fb";
  g.beginPath();
  g.roundRect(0, 0, 64, 64, 16);
  g.fill();

  g.save();
  g.translate(32, 32);
  g.rotate(angle);
  g.strokeStyle = dark ? "#5eead4" : "#2f6d99";
  g.lineWidth = 3.2;
  g.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    g.rotate(Math.PI / 3);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -21);
    g.moveTo(0, -12);
    g.lineTo(-5.5, -17);
    g.moveTo(0, -12);
    g.lineTo(5.5, -17);
    g.stroke();
  }

  g.fillStyle = dark ? "#e0f7ff" : "#ffffff";
  g.beginPath();
  g.arc(0, 0, 4.5, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

export function AnimatedFavicon() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const g = canvas.getContext("2d");
    if (!g || typeof g.roundRect !== "function") return;

    const icons = () => Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'));
    const original = new Map<HTMLLinkElement, [string, string]>();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0;
    let homeTitle = document.title;
    let shown = "";
    let timer = 0;
    let quipTimer = 0;
    let quipBack = 0;

    const paint = () => {
      const dark = document.documentElement.classList.contains("dark");
      drawSnowflake(g, angle, dark);
      angle += 0.08;
      const url = canvas.toDataURL("image/png");
      for (const l of icons()) {
        if (!original.has(l)) original.set(l, [l.href, l.type]);
        l.type = "image/png";
        l.href = url;
      }
    };

    const start = () => {
      window.clearInterval(timer);
      paint();
      if (!still) timer = window.setInterval(paint, document.visibilityState === "hidden" ? 800 : 180);
    };

    const setTitle = (t: string) => {
      if (!shown) homeTitle = document.title;
      shown = t;
      document.title = t;
    };
    const restoreTitle = () => {
      if (shown && document.title === shown) document.title = homeTitle;
      shown = "";
    };

    let lastQuip = "";
    const scheduleQuip = (delay = 30000 + Math.random() * 15000) => {
      window.clearTimeout(quipTimer);
      quipTimer = window.setTimeout(() => {
        if (document.visibilityState === "visible") {
          let q = pick(QUIPS);
          while (q === lastQuip) q = pick(QUIPS);
          lastQuip = q;
          setTitle(q);
          quipBack = window.setTimeout(restoreTitle, 5000);
        }
        scheduleQuip();
      }, delay);
    };

    const onVisibility = () => {
      window.clearTimeout(quipBack);
      if (document.visibilityState === "hidden") setTitle(pick(AWAY));
      else restoreTitle();
      start();
    };

    const themeObs = new MutationObserver(paint);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    start();
    scheduleQuip(18000);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(quipTimer);
      window.clearTimeout(quipBack);
      themeObs.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      restoreTitle();
      original.forEach(([href, type], l) => {
        l.href = href;
        l.type = type;
      });
    };
  }, []);

  return null;
}
