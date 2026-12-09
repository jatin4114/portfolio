"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionOk } from "./use-motion-ok";

/**
 * The end of the page: the sky turns from afternoon to night as you scroll
 * (sunset scroll), over water that ripples under the pointer (pond ripple).
 * Always dark-themed so the text stays readable on the sky.
 */
export function SunsetPond({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  const top = useTransform(scrollYProgress, [0, 0.45, 0.78, 1], ["#1d4f8f", "#3a2a6b", "#1c1440", "#04040c"]);
  const mid = useTransform(scrollYProgress, [0, 0.45, 0.78, 1], ["#4f86b8", "#b4496a", "#5a2455", "#0b0b1f"]);
  const low = useTransform(scrollYProgress, [0, 0.45, 0.78, 1], ["#d9a86c", "#f0763a", "#b33a2c", "#141433"]);
  const sky = useTransform([top, mid, low], ([a, b, c]) => `linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)`);
  const sunY = useTransform(scrollYProgress, [0, 0.95], ["12vh", "104vh"]);
  const sunColor = useTransform(scrollYProgress, [0, 0.5, 0.9], ["#ffe9a8", "#ff9c4a", "#e0402a"]);
  const stars = useTransform(scrollYProgress, [0.72, 0.95], [0, 1]);

  return (
    <div ref={ref} className="dark sunset relative isolate overflow-clip text-foreground">
      <motion.div aria-hidden className="absolute inset-0 -z-20" style={{ background: sky }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div className="sunset-stars absolute inset-0" style={{ opacity: stars }} />
          <motion.div
            className="absolute right-[10%] top-0 h-44 w-44 rounded-full sm:h-64 sm:w-64"
            style={{ y: sunY, background: sunColor, boxShadow: "0 0 120px 40px rgba(255,140,60,0.35)", opacity: 0.85 }}
          />
          {/* shade so headings stay readable over the brightest part of the sky */}
          <div className="absolute inset-0 bg-black/35" />
        </div>
      </div>
      {children}
    </div>
  );
}

type Drop = { x: number; y: number; born: number; strength: number };

/** Water surface for the contact block: rings spread from the pointer, bigger ones on click. */
export function PondRipple({ children }: { children: React.ReactNode }) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const ok = useMotionOk();

  React.useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ok || !host || !canvas || !ctx) return;

    let drops: Drop[] = [];
    let raf = 0;
    let visible = false;
    let lastMove = { x: 0, y: 0 };
    let lastAmbient = 0;

    const add = (x: number, y: number, strength: number) => {
      drops.push({ x, y, born: performance.now(), strength });
      if (drops.length > 60) drops = drops.slice(-60);
    };

    const draw = (now: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      if (now - lastAmbient > 1400) {
        lastAmbient = now;
        add(Math.random() * w, h * (0.25 + Math.random() * 0.7), 0.4);
      }
      drops = drops.filter((d) => now - d.born < 2600);
      for (const d of drops) {
        const age = (now - d.born) / 2600;
        for (let ring = 0; ring < 3; ring++) {
          const a = age - ring * 0.09;
          if (a <= 0) continue;
          const radius = a * 260 * (0.6 + d.strength);
          const alpha = (1 - age) * d.strength * (0.55 - ring * 0.14);
          // squashed vertically so the rings lie on the water
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, radius, radius * 0.42, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,236,214,${Math.max(0, alpha)})`;
          ctx.lineWidth = 2.2 - ring * 0.6;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(d.x, d.y + 3, radius, radius * 0.42, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(8,6,24,${Math.max(0, alpha * 0.8)})`;
          ctx.stroke();
        }
      }
      if (visible) raf = requestAnimationFrame(draw);
    };

    const at = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const move = (e: PointerEvent) => {
      const p = at(e);
      if (Math.hypot(p.x - lastMove.x, p.y - lastMove.y) < 45) return;
      lastMove = p;
      add(p.x, p.y, 0.55);
    };
    const down = (e: PointerEvent) => {
      const p = at(e);
      add(p.x, p.y, 1.4);
    };

    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    obs.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", down);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", down);
    };
  }, [ok]);

  return (
    <div ref={hostRef} className="relative isolate">
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      {children}
    </div>
  );
}
