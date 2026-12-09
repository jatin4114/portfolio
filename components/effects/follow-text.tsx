"use client";

import * as React from "react";
import { useMotionOk } from "./use-motion-ok";

/**
 * A short sentence that trails the pointer, each letter chasing the one before it.
 * Lives inside a `relative` parent and only shows while the pointer is over it.
 */
export function FollowText({ text }: { text: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const ok = useMotionOk();
  const chars = React.useMemo(() => Array.from(text), [text]);

  React.useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!ok || !layer || !host || window.matchMedia("(pointer: coarse)").matches) return;

    const spans = Array.from(layer.children) as HTMLElement[];
    const pos = spans.map(() => ({ x: -200, y: -200 }));
    const target = { x: -200, y: -200 };
    let raf = 0;
    let started = false;

    const tick = () => {
      let lead = { x: target.x + 26, y: target.y + 24 };
      spans.forEach((s, i) => {
        const p = pos[i];
        const gap = i === 0 ? 0 : 11;
        p.x += (lead.x + gap - p.x) * 0.34;
        p.y += (lead.y - p.y) * 0.34;
        s.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        lead = p;
      });
      raf = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!started) {
        pos.forEach((p) => Object.assign(p, target));
        started = true;
        raf = requestAnimationFrame(tick);
      }
      layer.style.opacity = "1";
    };
    const leave = () => {
      layer.style.opacity = "0";
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [ok, chars]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden opacity-0 transition-opacity duration-300"
    >
      {chars.map((c, i) => (
        <span key={i} className="absolute left-0 top-0 font-mono text-sm font-semibold uppercase text-accent">
          {c === " " ? " " : c}
        </span>
      ))}
    </div>
  );
}
