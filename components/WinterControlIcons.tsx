"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { isWinterMusicPlaying, subscribeWinterMusic, toggleWinterMusic } from "@/lib/winterMusic";

export function VinylMusicToggle({ compact = false }: { compact?: boolean }) {
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    setMusicOn(isWinterMusicPlaying());
    return subscribeWinterMusic(setMusicOn);
  }, []);

  const size = compact ? 32 : 38;
  const tip = musicOn ? "Pause waltz" : "Play waltz";

  return (
    <button
      type="button"
      onClick={() => toggleWinterMusic()}
      aria-label={musicOn ? "Pause winter waltz music" : "Play winter waltz music"}
      aria-pressed={musicOn}
      data-tip={tip}
      className={`winter-icon-btn ${musicOn ? "is-playing" : ""} cursor-pointer`}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        {musicOn && (
          <g>
            <path
              d="M32 10.5V5.2L36 4.2V9.2"
              stroke="var(--snow-accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="snowman-note-a"
            />
            <circle cx="30.8" cy="10.7" r="1.35" fill="var(--snow-accent)" className="snowman-note-a" />
            <circle cx="34.8" cy="9.4" r="1.35" fill="var(--snow-accent)" className="snowman-note-a" />
            <path
              d="M6.8 11.5V7.4L9.8 6.6"
              stroke="var(--snow-accent)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="snowman-note-b"
            />
            <circle cx="5.7" cy="11.7" r="1.15" fill="var(--snow-accent)" className="snowman-note-b" />
          </g>
        )}

        <rect
          x="4.5"
          y="9.5"
          width="31"
          height="24.5"
          rx="5.5"
          fill="var(--snow-surface-solid)"
          stroke="var(--snow-ink)"
          strokeOpacity="0.42"
          strokeWidth="1.4"
        />

        <g className={musicOn ? "vinyl-disc-spin" : ""}>
          <circle cx="17.2" cy="21.8" r="9.6" fill="#182234" stroke="#334155" strokeWidth="1" />
          <path d="M11.6 18.2 A6.8 6.8 0 0 1 20.6 15.6" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
          <path d="M22.8 25.4 A6.8 6.8 0 0 1 13.8 27.9" stroke="#94a3b8" strokeOpacity="0.38" strokeWidth="1" strokeLinecap="round" />
          <circle cx="17.2" cy="21.8" r="3.6" fill="var(--snow-accent)" />
          <circle cx="17.2" cy="21.8" r="1.1" fill="#ffffff" />
        </g>

        <g className={`vinyl-arm ${musicOn ? "vinyl-arm-on" : ""}`}>
          <circle cx="31" cy="14.2" r="2.2" fill="var(--snow-muted)" />
          <path d="M31 14.2 L29.2 25 L26.2 27.4" stroke="var(--snow-ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="24.6" y="26.4" width="2.8" height="1.9" rx="0.6" transform="rotate(-38 26 27.3)" fill="var(--snow-accent)" />
        </g>

        <circle cx="31.2" cy="30.2" r="1.2" fill={musicOn ? "var(--snow-accent)" : "var(--snow-muted)"} fillOpacity={musicOn ? 1 : 0.4} />
      </svg>
    </button>
  );
}

export function CampfireThemeToggle({ compact = false }: { compact?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const size = compact ? 32 : 38;
  const tip = isDark ? "Morning mode" : "Night mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to Morning Snow mode" : "Switch to Winter Night mode"}
      aria-pressed={isDark}
      data-tip={tip}
      className={`winter-icon-btn winter-icon-right ${isDark ? "fire-lit" : ""} cursor-pointer`}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        {isDark ? (
          <>
            {/* U1 Night Cue: Glowing Crescent Moon + Twinkling Stars over Blazing Campfire */}
            <path
              d="M32.8 10.6 A4.5 4.5 0 1 1 28.4 4.8 A3.5 3.5 0 0 0 32.8 10.6 Z"
              fill="#fde68a"
            />
            <circle cx="10" cy="8.5" r="1.15" fill="#fde68a" className="campfire-halo" />
            <circle cx="14" cy="5.5" r="0.85" fill="#bae6fd" className="campfire-halo" />
            <circle cx="20" cy="21" r="13.5" fill="rgba(255, 178, 72, 0.22)" className="campfire-halo" />
            <circle cx="16.5" cy="12" r="1.15" fill="#ffe27a" className="campfire-spark-a" />
            <circle cx="23.8" cy="11" r="1" fill="#ffb347" className="campfire-spark-b" />
            <path
              d="M20 9.5 C24.3 14.5 26.6 18.4 25.1 23.2 C24.1 26.3 15.9 26.3 14.9 23.2 C13.4 18.4 15.7 14.5 20 9.5 Z"
              fill="#ff7b29"
              className="campfire-flame"
            />
            <path
              d="M20 14.5 C22.3 17.6 23.3 20.3 22.3 23 C21.6 24.6 18.4 24.6 17.7 23 C16.7 20.3 17.7 17.6 20 14.5 Z"
              fill="#ffe27a"
              className="campfire-core"
            />
          </>
        ) : (
          <>
            {/* U1 Morning Cue: Warm Morning Sun Peeking Above Snow-Dusted Firewood Logs */}
            <g stroke="#d97706" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="20" cy="11.5" r="4.3" fill="#fbbf24" />
              <line x1="20" y1="3.8" x2="20" y2="5.4" />
              <line x1="20" y1="17.6" x2="20" y2="19.2" />
              <line x1="12.3" y1="11.5" x2="13.9" y2="11.5" />
              <line x1="26.1" y1="11.5" x2="27.7" y2="11.5" />
              <line x1="14.6" y1="6.1" x2="15.7" y2="7.2" />
              <line x1="24.3" y1="15.8" x2="25.4" y2="16.9" />
              <line x1="25.4" y1="6.1" x2="24.3" y2="7.2" />
              <line x1="15.7" y1="15.8" x2="14.6" y2="16.9" />
            </g>
          </>
        )}

        {/* Crossed firewood logs */}
        <path d="M9.5 32.5 L30.5 24.5" stroke="#7c4728" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M9.5 24.5 L30.5 32.5" stroke="#9a5b35" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="10.2" cy="24.8" r="1.4" fill="#d6a276" />
        <circle cx="29.8" cy="32.2" r="1.4" fill="#d6a276" />
        {!isDark && (
          <path d="M13.5 24.4 Q20 22.5 26.5 24.6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}
