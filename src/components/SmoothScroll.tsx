'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      autoRaf: true,
    });

    // Expose globally so modals/drawers can stop/start cleanly if needed
    (window as unknown as { __vipLenis?: Lenis }).__vipLenis = lenis;

    return () => {
      lenis.destroy();
      delete (window as unknown as { __vipLenis?: Lenis }).__vipLenis;
    };
  }, []);

  return null;
}
