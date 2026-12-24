import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="road-text-halo relative z-10 border-t s-border py-6 text-center text-xs sm:text-sm font-medium s-muted">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 flex flex-col items-center gap-1.5">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
          <span>Built with warm</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span>coffee</span>
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="inline-block s-accent -mt-0.5"
            >
              <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
              <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
              <path d="M6 2v3" />
              <path d="M10 2v3" />
              <path d="M14 2v3" />
            </svg>
          </span>
          <span>and way too much Winnipeg</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span>winter</span>
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="inline-block s-accent -mt-0.5"
            >
              <path d="m12 3-5 6h3l-4 6h4l-3 4h10l-3-4h4l-4-6h3Z" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
          </span>
        </p>
        <p className="text-xs opacity-85">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
