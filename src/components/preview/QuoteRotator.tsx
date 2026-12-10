"use client";

import { useEffect, useState } from "react";

const Stars = () => (
  <div className="flex gap-1" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((j) => (
      <svg key={j} className="w-4 h-4 text-[#FFB020]" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);
export { Stars };

/** One large quote at a time; auto-advances, pauses on hover/focus. */
export function QuoteRotator({ quotes }: { quotes: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % quotes.length), 7000);
    return () => window.clearInterval(t);
  }, [paused, quotes.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative min-h-[300px] md:min-h-[200px]" aria-live="polite">
        {quotes.map((q, n) => (
          <figure
            key={n}
            className="pv-quote absolute inset-0"
            style={{
              opacity: n === i ? 1 : 0,
              transform: n === i ? "none" : "translate3d(0, 24px, 0)",
              pointerEvents: n === i ? "auto" : "none",
            }}
            aria-hidden={n !== i}
          >
            <blockquote className="font-semibold text-2xl md:text-4xl leading-[1.2] tracking-tight max-w-4xl">
              &ldquo;{q}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-white/60 text-sm font-semibold">
              <Stars /> ASP client
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-6">
        <button
          type="button"
          aria-label="Previous quote"
          onClick={() => setI((n) => (n - 1 + quotes.length) % quotes.length)}
          className="pv-btn pv-btn-ghost !p-0 w-12 h-12 justify-center"
        >
          &larr;
        </button>
        <button
          type="button"
          aria-label="Next quote"
          onClick={() => setI((n) => (n + 1) % quotes.length)}
          className="pv-btn pv-btn-ghost !p-0 w-12 h-12 justify-center"
        >
          &rarr;
        </button>
        <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[#4cc9f0] transition-[width] duration-700"
            style={{ width: `${((i + 1) / quotes.length) * 100}%` }}
          />
        </div>
        <span className="tabular-nums text-white/50 text-sm">
          {String(i + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
