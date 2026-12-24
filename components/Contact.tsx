"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function Contact() {
  const [showFallback, setShowFallback] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="relative min-h-[420px] flex flex-col items-center justify-center px-5 pt-16 pb-28">
        <div className="road-text-halo relative z-10 max-w-xl text-center space-y-5 -translate-y-6">
          <h2 className="font-d3 text-4xl sm:text-5xl">Let&apos;s Talk</h2>

          {/* Plain Theme-Matched Minimal Icons (Email, LinkedIn) */}
          <div className="pt-1 flex items-center justify-center gap-8">
            <a
              href={`mailto:${profile.email}`}
              onClick={() => setShowFallback(true)}
              aria-label="Email Divyasree"
              title="Email Divyasree"
              className="social-icon-link"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2.5" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="social-icon-link"
            >
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>

          {/* Smart Quiet Fallback: Appears Only After Clicking Email */}
          {showFallback && (
            <div className="pt-1 text-sm font-medium s-muted">
              <span>Didn&apos;t open?</span>
              <button type="button" onClick={copyEmail} className="arrow-link arrow-link-accent ml-2 text-sm">
                {copied ? (
                  "Copied"
                ) : (
                  <>
                    Copy email <span className="arr arr-r">→</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
