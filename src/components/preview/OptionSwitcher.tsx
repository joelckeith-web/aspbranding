"use client";

import { useState } from "react";

export type Segment = { key: string; name: string; options: Record<string, string> };

/** Floating review panel: pick an option per segment; choice lives in the URL. */
export function OptionSwitcher({
  segments,
  choice,
}: {
  segments: Segment[];
  choice: Record<string, string>;
}) {
  const [open, setOpen] = useState(true);
  const href = (key: string, v: string) => {
    const p = new URLSearchParams(choice);
    p.set(key, v);
    return `?${p.toString()}`;
  };
  // "All first" / "All second" pick the same column in every segment.
  const allHref = (n: 0 | 1) =>
    `?${new URLSearchParams(Object.fromEntries(segments.map((s) => [s.key, Object.keys(s.options)[n]]))).toString()}`;

  return (
    <aside className="fixed bottom-4 right-4 z-50 text-sm text-white font-sans">
      {open ? (
        <div className="w-[300px] max-h-[75vh] overflow-auto rounded-2xl bg-[#0b0f1c]/95 backdrop-blur border border-white/15 shadow-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <strong className="text-xs tracking-[0.18em] uppercase text-[#4cc9f0]">Design options</strong>
            <button type="button" onClick={() => setOpen(false)} className="text-white/60 hover:text-white" aria-label="Hide options">
              Hide
            </button>
          </div>
          <div className="flex gap-2 mb-4">
            <a href={allHref(0)} className="flex-1 text-center rounded-lg border border-white/15 py-1.5 hover:bg-white/10">All first</a>
            <a href={allHref(1)} className="flex-1 text-center rounded-lg border border-white/15 py-1.5 hover:bg-white/10">All second</a>
          </div>
          <ul className="space-y-3">
            {segments.map((s) => (
              <li key={s.key}>
                <div className="text-white/50 text-[11px] uppercase tracking-wider mb-1">{s.name}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {Object.entries(s.options).map(([v, label]) => (
                    <a
                      key={v}
                      href={href(s.key, v)}
                      aria-current={choice[s.key] === v ? "true" : undefined}
                      className={`rounded-lg px-2 py-1.5 leading-tight border transition-colors ${
                        choice[s.key] === v
                          ? "bg-white text-[#002366] border-white font-semibold"
                          : "border-white/15 text-white/75 hover:bg-white/10"
                      }`}
                    >
                      {v.toUpperCase()} · {label}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <a href="/" className="block mt-4 text-center text-white/50 hover:text-white underline underline-offset-4">
            Compare with the live homepage
          </a>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="rounded-full bg-white text-[#002366] font-bold px-4 py-2 shadow-xl">
          Design options
        </button>
      )}
    </aside>
  );
}
