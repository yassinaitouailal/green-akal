"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy?: () => void } | null = null;
    let cancelled = false;

    (async () => {
      try {
        const mod = await import("lenis");
        const Lenis = mod.default;
        if (cancelled) return;
        lenis = new Lenis({
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.2,
        }) as unknown as typeof lenis;
        const loop = (time: number) => {
          lenis?.raf(time);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      } catch {
        // graceful fallback — native CSS smooth-scroll is already enabled
      }
    })();

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      lenis?.destroy?.();
    };
  }, []);

  return null;
}
