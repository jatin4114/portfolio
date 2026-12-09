"use client";

import * as React from "react";
import { motion, useMotionTemplate, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

const WAVE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 20' preserveAspectRatio='none'%3E%3Cpath d='M0 10 C 20 0 40 0 60 10 S 100 20 120 10 V20 H0Z' fill='black'/%3E%3C/svg%3E\")";

/** One wavy liquid surface, tinted with the accent colour through a CSS mask. */
function Surface({ className, opacity }: { className: string; opacity: number }) {
  return (
    <span
      className={`absolute inset-x-0 -top-5 h-5 bg-accent ${className}`}
      style={{
        opacity,
        maskImage: WAVE,
        WebkitMaskImage: WAVE,
        maskSize: "120px 20px",
        WebkitMaskSize: "120px 20px",
        maskRepeat: "repeat-x",
        WebkitMaskRepeat: "repeat-x",
      }}
    />
  );
}

/**
 * A card that fills with liquid as it scrolls up the screen, with a thin stream
 * pouring in from the top while it fills.
 */
export function PourCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.55"] });
  const level = useSpring(scrollYProgress, { stiffness: 70, damping: 18 });
  const height = useTransform(level, (v: number) => `${Math.max(0, Math.min(1, v)) * 100}%`);
  const stream: MotionValue<number> = useTransform(level, [0, 0.06, 0.86, 0.98], [0, 1, 1, 0]);
  const streamBottom = useMotionTemplate`${height}`;

  return (
    <div ref={ref} className={`relative isolate overflow-hidden ${className ?? ""}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.span
          className="pour-stream absolute right-[12%] top-0 w-1.5 rounded-full bg-accent"
          style={{ bottom: streamBottom, opacity: stream }}
        />
        <motion.div className="absolute inset-x-0 bottom-0" style={{ height }}>
          <Surface className="pour-wave-slow" opacity={0.1} />
          <Surface className="pour-wave" opacity={0.14} />
          <span className="absolute inset-0 bg-accent opacity-[0.14]" />
        </motion.div>
      </div>
      {children}
    </div>
  );
}
