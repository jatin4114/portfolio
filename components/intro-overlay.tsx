"use client";

import * as React from "react";
import { GlassShatter } from "@/components/effects/glass-shatter";
import { markIntroDone } from "@/lib/intro";

const greetings = [
  "Hello",
  "नमस्ते",
  "Hola",
  "Bonjour",
  "こんにちは",
  "Ciao",
  "안녕하세요",
  "Hallo",
  "你好",
  "Olá",
];

const DURATION = 2600; // ms for the counter

export function IntroOverlay() {
  const [count, setCount] = React.useState(0);
  const [exiting, setExiting] = React.useState(false);
  const [gone, setGone] = React.useState(false);

  React.useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("introSeen");
    } catch {}
    if (seen) {
      markIntroDone();
      setGone(true);
      return;
    }

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-in-out so the counter lingers on the greetings, then rushes
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        try {
          sessionStorage.setItem("introSeen", "1");
        } catch {}
        setExiting(true);
        // let the glass start falling before the hero animates in behind it
        window.setTimeout(markIntroDone, 550);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  const word = greetings[Math.min(greetings.length - 1, Math.floor((count / 100) * greetings.length))];

  const frame = (
    <div className="absolute inset-0 flex flex-col justify-between bg-[#07070a] p-6 text-[#f1f0ea] sm:p-10">
      <div className="flex items-center justify-between label text-[#8d8c95]">
        <span>Jatin Panghal</span>
        <span>Portfolio — 2026</span>
      </div>

      <div className="font-display text-[clamp(3rem,11vw,9rem)] font-semibold leading-none">
        <span className="inline-flex items-center gap-4">
          <span className="inline-block h-3 w-3 rounded-full bg-[#c8ff2e] sm:h-5 sm:w-5" />
          {word}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <span className="label text-[#8d8c95]">Loading experience</span>
        <span className="font-display text-[clamp(4rem,14vw,11rem)] font-bold leading-[0.8] tabular-nums">
          {String(count).padStart(3, "0")}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
        <div
          className="h-full bg-[#c8ff2e]"
          style={{ width: `${count}%` }}
        />
      </div>
    </div>
  );

  if (exiting) return <GlassShatter onDone={() => setGone(true)}>{frame}</GlassShatter>;

  return (
    <div className="intro-overlay fixed inset-0 z-[300]" aria-hidden>
      {frame}
    </div>
  );
}
