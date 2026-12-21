"use client";

/*
  Motion primitives for the homepage.
  No animation library: one passive scroll listener per scene writes CSS
  variables (--p = 0..1 progress) straight onto the element, so React never
  re-renders on scroll. All movement is transform/opacity/clip-path in CSS.
*/

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Subscribe to scroll/resize with one rAF per frame. */
function useFrame(cb: () => void) {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      cbRef.current();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

/** Progress of an element passing through the viewport (enter bottom → leave top). */
export function ViewScene({
  className = "",
  as: Tag = "div",
  children,
}: {
  className?: string;
  as?: "div" | "section";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    el.style.setProperty("--p", clamp((vh - r.top) / (vh + r.height)).toFixed(4));
  });
  return (
    <Tag ref={ref} className={className} style={{ "--p": 0 } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Adds data-in="true" once the element enters the viewport (one-shot). */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "figure" | "p" | "h2" | "span";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      el.dataset.in = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "true";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const El = Tag as "div";
  return (
    <El
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`pv-reveal ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </El>
  );
}

/**
 * Counts a number up once on entry. Non-numeric stats render as-is.
 * The real figure is the initial state, so the server HTML (crawlers, AI
 * answer engines, no-JS readers) shows the true number, never "0".
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const m = value.match(/^([^\d]*)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(m ? parseInt(m[2], 10) : null);
  useEffect(() => {
    if (!m) return;
    const target = parseInt(m[2], 10);
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const k = clamp((t - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 4);
        setN(Math.round(target * eased));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      <span aria-hidden>{m ? `${m[1]}${n}${m[3]}` : value}</span>
    </span>
  );
}
