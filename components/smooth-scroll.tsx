"use client";

import * as React from "react";
import Lenis from "lenis";
import { useIntroDone } from "@/lib/intro";

let instance: Lenis | null = null;
/** The active Lenis instance (null for reduced-motion users or before mount). */
export const getLenis = () => instance;

/** Lenis inertia scrolling. Locked while the preloader plays. Skipped for reduced-motion users. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = React.useRef<Lenis | null>(null);
  const introDone = useIntroDone();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    instance = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // in-page anchor links go through Lenis so they glide
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -20, duration: 1.6 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
      instance = null;
    };
  }, []);

  React.useEffect(() => {
    const seen = (() => {
      try {
        return !!sessionStorage.getItem("introSeen");
      } catch {
        return true;
      }
    })();
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (introDone || seen) lenis.start();
    else lenis.stop();
  }, [introDone]);

  return <>{children}</>;
}
