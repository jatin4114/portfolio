"use client";

import * as React from "react";

type Point = [number, number];

const COLS = 7;
const ROWS = 5;

/** Jittered triangle mesh covering the screen, in percentages. Deterministic, so it never "re-rolls". */
function buildShards() {
  const rand = (n: number) => {
    const s = Math.sin(n * 127.1) * 43758.5453;
    return s - Math.floor(s);
  };
  const pts: Point[][] = [];
  for (let r = 0; r <= ROWS; r++) {
    pts[r] = [];
    for (let c = 0; c <= COLS; c++) {
      const edgeX = c === 0 || c === COLS;
      const edgeY = r === 0 || r === ROWS;
      const jx = edgeX ? 0 : (rand(r * 31 + c) - 0.5) * (70 / COLS);
      const jy = edgeY ? 0 : (rand(r * 57 + c * 3) - 0.5) * (70 / ROWS);
      pts[r][c] = [(c / COLS) * 100 + jx, (r / ROWS) * 100 + jy];
    }
  }

  const impact: Point = [50, 52];
  const shards: { clip: string; dx: number; dy: number; rot: number; delay: number; flip: number }[] = [];
  const add = (a: Point, b: Point, c: Point, seed: number) => {
    const cx = (a[0] + b[0] + c[0]) / 3;
    const cy = (a[1] + b[1] + c[1]) / 3;
    const vx = cx - impact[0];
    const vy = cy - impact[1];
    const dist = Math.hypot(vx, vy);
    shards.push({
      clip: `polygon(${[a, b, c].map(([x, y]) => `${x}% ${y}%`).join(",")})`,
      dx: vx * (0.5 + rand(seed) * 0.6),
      dy: vy * 0.4 + 70 + rand(seed + 1) * 50,
      rot: (rand(seed + 2) - 0.5) * 150,
      flip: (rand(seed + 3) - 0.5) * 220,
      delay: dist * 4.5,
    });
  };
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tl = pts[r][c];
      const tr = pts[r][c + 1];
      const bl = pts[r + 1][c];
      const br = pts[r + 1][c + 1];
      const seed = r * 100 + c * 7;
      if ((r + c) % 2) {
        add(tl, tr, br, seed);
        add(tl, br, bl, seed + 11);
      } else {
        add(tl, tr, bl, seed);
        add(tr, br, bl, seed + 11);
      }
    }
  }
  return shards;
}

const SHARDS = buildShards();
const CRACKS = Array.from({ length: 11 }, (_, i) => {
  const a = (i / 11) * Math.PI * 2 + (i % 3) * 0.17;
  const mid = [50 + Math.cos(a + 0.12) * 22, 52 + Math.sin(a + 0.12) * 26];
  const end = [50 + Math.cos(a) * 80, 52 + Math.sin(a) * 90];
  return `M50 52 L${mid[0].toFixed(1)} ${mid[1].toFixed(1)} L${end[0].toFixed(1)} ${end[1].toFixed(1)}`;
});

export const SHATTER_MS = 1900;

/**
 * The preloader's last frame, cut into triangles that crack and then fall away.
 * `children` is that frame; each shard is a full copy of it, clipped.
 */
export function GlassShatter({ children, onDone }: { children: React.ReactNode; onDone: () => void }) {
  const [broken, setBroken] = React.useState(false);
  const done = React.useRef(onDone);
  React.useEffect(() => {
    done.current = onDone;
  });

  React.useEffect(() => {
    const a = window.setTimeout(() => setBroken(true), 380);
    const b = window.setTimeout(() => done.current(), SHATTER_MS);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  return (
    <div aria-hidden className="intro-overlay pointer-events-none fixed inset-0 z-[300]" style={{ perspective: 1200 }}>
      {SHARDS.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            clipPath: s.clip,
            transformOrigin: "50% 52%",
            transform: broken
              ? `translate3d(${s.dx}vw, ${s.dy}vh, 0) rotate(${s.rot}deg) rotateX(${s.flip}deg)`
              : "none",
            opacity: broken ? 0 : 1,
            transition: `transform 1.05s cubic-bezier(0.5,0,0.9,0.45) ${s.delay}ms, opacity 0.3s linear ${s.delay + 760}ms`,
          }}
        >
          {children}
          {/* each shard catches the light a little differently */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${(i * 47) % 360}deg, rgba(255,255,255,0.14), transparent 55%)`,
              opacity: broken ? 1 : 0,
            }}
          />
        </div>
      ))}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ opacity: broken ? 0 : 1, transition: "opacity 0.18s" }}
      >
        {CRACKS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth={1.4}
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="shatter-crack"
          />
        ))}
      </svg>
    </div>
  );
}
