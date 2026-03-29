"use client";

import { useEffect, useState } from "react";

export function AnimatedExpBar({
  percent,
  nextLevel,
}: {
  percent: number;
  nextLevel: number;
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setWidth(percent));
    });
    return () => cancelAnimationFrame(id);
  }, [percent]);

  return (
    <div
      className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--surface)] ring-1 ring-[var(--border)]/80"
      role="progressbar"
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progress to level ${nextLevel}`}
    >
      <div
        className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[var(--accent-dim)] via-[var(--accent)] to-amber-200 transition-[width] duration-1100 ease-out"
        style={{ width: `${width}%` }}
      >
        <div
          className="exp-bar-shine pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-80"
          aria-hidden
        />
      </div>
    </div>
  );
}
