"use client";

import { useEffect, useRef } from "react";

const DURATION = 1100;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts the number inside a stat ("−40%", "15+", "<6s") up from zero the first time
 * it scrolls into view. The server renders the final value, so there's nothing to
 * flash for crawlers, no-JS visitors, reduced-motion visitors, or stats already on screen.
 * Values with more than one number ("3s → 1s") are left as they are.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/\d+(?:\.\d+)?/g);
    if (!el || !match || match.length !== 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // already visible on load

    const target = Number(match[0]);
    const [before, after] = value.split(match[0]);
    const render = (n: number) => {
      el.textContent = `${before}${Math.round(n)}${after}`;
    };
    render(0);

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          render(target * easeOutCubic(t));
          if (t < 1) frame = requestAnimationFrame(tick);
          else el.textContent = value;
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
