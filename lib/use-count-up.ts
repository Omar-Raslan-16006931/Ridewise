"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Rolls a number from its last value to the new one (ease-out, ~600ms).
 * The real value is always the end state, so nothing is ever hidden;
 * with reduced motion it jumps straight there.
 */
export function useCountUp(value: number, durationMs = 600, fromZero = true): number {
  const [shown, setShown] = useState(fromZero ? 0 : value);
  const fromRef = useRef(fromZero ? 0 : value);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = Number.isFinite(value) ? value : 0;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || from === to) {
      fromRef.current = to;
      setShown(to);
      return;
    }
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = from + (to - from) * eased;
      fromRef.current = next;
      setShown(next);
      if (p < 1) frameRef.current = requestAnimationFrame(step);
      else fromRef.current = to;
    };
    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [value, durationMs]);

  return shown;
}
