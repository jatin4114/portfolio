"use client";

import * as React from "react";
import { useMotionOk } from "./use-motion-ok";

const IMAGES = Array.from({ length: 9 }, (_, i) => `/trail/${i + 1}.jpg`);
const STEP = 90; // px the pointer travels between photos

/** Project screenshots that drop behind the pointer as it moves across the parent block. */
export function PhotoTrail() {
  const ref = React.useRef<HTMLDivElement>(null);
  const ok = useMotionOk();

  React.useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!ok || !layer || !host) return;
    const imgs = Array.from(layer.children) as HTMLImageElement[];
    let next = 0;
    let z = 1;
    let last: { x: number; y: number } | null = null;

    const move = (e: PointerEvent) => {
      const r = layer.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (!last) {
        last = { x, y };
        return;
      }
      const dx = x - last.x;
      const dy = y - last.y;
      if (Math.hypot(dx, dy) < STEP) return;
      last = { x, y };

      const img = imgs[next++ % imgs.length];
      img.style.zIndex = String(z++);
      const tilt = (z % 5) * 3 - 6;
      img.getAnimations().forEach((a) => a.cancel());
      img.animate(
        [
          { opacity: 0, transform: `translate(${x - dx}px, ${y - dy}px) translate(-50%,-50%) scale(0.5) rotate(${tilt}deg)` },
          { opacity: 1, transform: `translate(${x}px, ${y}px) translate(-50%,-50%) scale(1) rotate(${tilt}deg)`, offset: 0.2 },
          { opacity: 1, transform: `translate(${x}px, ${y}px) translate(-50%,-50%) scale(1) rotate(${tilt}deg)`, offset: 0.65 },
          { opacity: 0, transform: `translate(${x}px, ${y + 60}px) translate(-50%,-50%) scale(0.85) rotate(${tilt}deg)` },
        ],
        { duration: 1500, easing: "cubic-bezier(0.16,1,0.3,1)", fill: "forwards" }
      );
    };
    const leave = () => {
      last = null;
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [ok]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-10">
      {IMAGES.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          decoding="async"
          className="absolute left-0 top-0 w-40 rounded-xl border border-white/40 opacity-0 shadow-2xl brightness-125 sm:w-64"
        />
      ))}
    </div>
  );
}
