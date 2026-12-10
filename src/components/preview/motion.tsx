"use client";

/*
  Motion primitives for the /preview/home design study.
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

/**
 * A pinned scene: the outer block is `length` viewports tall, the inner stage
 * sticks for the duration. Writes --p (0..1) and data-step (0..steps-1).
 */
export function PinnedScene({
  length = 2.5,
  steps,
  className = "",
  stageClassName = "",
  children,
}: {
  length?: number;
  steps?: number;
  className?: string;
  stageClassName?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const travel = r.height - window.innerHeight;
    const p = travel > 0 ? clamp(-r.top / travel) : 1;
    el.style.setProperty("--p", p.toFixed(4));
    if (steps) {
      const s = Math.min(steps - 1, Math.floor(p * steps));
      if (el.dataset.step !== String(s)) el.dataset.step = String(s);
    }
  });
  return (
    <div
      ref={ref}
      className={`pv-pin relative ${className}`}
      data-step="0"
      style={{ height: `${length * 100}dvh`, "--p": 0 } as CSSProperties}
    >
      <div className={`sticky top-0 h-[100dvh] overflow-hidden ${stageClassName}`}>
        {children}
      </div>
    </div>
  );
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

/** Horizontal rail driven by vertical scroll. Measures its own travel. */
export function HorizontalScene({
  className = "",
  children,
  head,
}: {
  className?: string;
  children: ReactNode;
  head?: ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [h, setH] = useState("300dvh");
  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t) return;
      const dx = Math.max(0, t.scrollWidth - window.innerWidth);
      outer.current?.style.setProperty("--dx", `${dx}px`);
      setH(`calc(100dvh + ${dx}px)`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  useFrame(() => {
    const el = outer.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const travel = r.height - window.innerHeight;
    el.style.setProperty("--p", (travel > 0 ? clamp(-r.top / travel) : 0).toFixed(4));
  });
  return (
    <div ref={outer} className={`relative ${className}`} style={{ height: h, "--p": 0 } as CSSProperties}>
      <div className="sticky top-0 h-[100dvh] overflow-hidden flex flex-col justify-center">
        {head}
        <div
          ref={track}
          className="flex w-max gap-6 lg:gap-10 px-[6vw] will-change-transform"
          style={{ transform: "translate3d(calc(var(--p) * var(--dx, 0px) * -1), 0, 0)" }}
        >
          {children}
        </div>
      </div>
    </div>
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

/** Counts a number up once on entry. Non-numeric stats render as-is. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const m = value.match(/^([^\d]*)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(m ? 0 : null);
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

/**
 * Scroll-scrubbed reading: each word brightens as the pinned scene advances.
 * Word i lights when --p passes i/total.
 */
export function WordScrub({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="pv-word"
          style={{ "--i": i / words.length } as CSSProperties}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/** Cursor-follow spotlight: writes --mx/--my on pointer move. */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`pv-spotlight ${className}`}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
