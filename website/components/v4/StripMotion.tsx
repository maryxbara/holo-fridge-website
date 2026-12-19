"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-linked motion for the five app screens (2 Dec 2026, "like in LEGRAM").
 * As the strip comes up the screen the phones rise out of a soft fan into one calm line;
 * while it passes, neighbours drift a few pixels against each other (quiet parallax).
 * Sets --e (arrival 0→1) and --t (passage −1→1) on the strip; the math lives in v4.css.
 * Reduced motion: the line is simply there.
 */
export default function StripMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--e", "1");
      el.style.setProperty("--t", "0");
      return;
    }
    let raf = 0;
    // On phones the browser bars change innerHeight while scrolling; measuring it each frame
    // made the screens jump. Keep one height and refresh it only when the width changes.
    let vh = window.innerHeight || 1;
    let vw = window.innerWidth;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // arrival: 0 when the strip's top touches the bottom of the screen, 1 when its middle reaches 58% of the screen
      const start = vh;
      const end = vh * 0.58 - r.height / 2;
      const e = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      const mid = r.top + r.height / 2;
      const t = Math.min(1, Math.max(-1, (vh / 2 - mid) / vh));
      el.style.setProperty("--e", e.toFixed(3));
      el.style.setProperty("--t", t.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onResize = () => {
      if (window.innerWidth !== vw) { vw = window.innerWidth; vh = window.innerHeight || 1; }
      on();
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="v4-strip v4-strip-motion mx-auto mt-16 max-w-[1200px]">
      {children}
    </div>
  );
}
