"use client";

import { useEffect, useRef, useState } from "react";

/** Fades and slides its children in when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Counts up from 0 to the number inside `value` (e.g. "12K+") when visible. */
export function Counter({ value, className = "" }: { value: string; className?: string }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const numeric = !!match;
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !numeric) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1600, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, numeric]);

  return (
    <span ref={ref} className={className}>
      {numeric ? n : ""}
      {suffix}
    </span>
  );
}

/** Live countdown to a deadline a fixed number of days from first render. */
export function Countdown({ days = 5 }: { days?: number }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.now() + days * 864e5 - 3.4e6; // a little under N days, so it looks "in progress"
    const id = setInterval(() => setLeft(Math.max(0, end - Date.now())), 1000);
    setLeft(end - Date.now());
    return () => clearInterval(id);
  }, [days]);

  const parts = left === null
    ? [["--", "Days"], ["--", "Hours"], ["--", "Mins"], ["--", "Secs"]]
    : [
        [Math.floor(left / 864e5), "Days"],
        [Math.floor((left / 36e5) % 24), "Hours"],
        [Math.floor((left / 6e4) % 60), "Mins"],
        [Math.floor((left / 1e3) % 60), "Secs"],
      ];

  return (
    <div className="flex gap-3">
      {parts.map(([v, label]) => (
        <div key={label} className="w-16 rounded-xl bg-white/10 py-3 text-center ring-1 ring-white/20 backdrop-blur sm:w-20">
          <p className="text-2xl font-bold tabular-nums sm:text-3xl">{typeof v === "number" ? String(v).padStart(2, "0") : v}</p>
          <p className="text-[11px] uppercase tracking-wider text-white/70">{label}</p>
        </div>
      ))}
    </div>
  );
}
